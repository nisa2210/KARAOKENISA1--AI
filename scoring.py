import librosa
import numpy as np
from scipy.spatial.distance import euclidean
from fastdtw import fastdtw
import logging
from typing import Dict

logger = logging.getLogger(__name__)

class ScoringService:
    def __init__(self):
        self.sample_rate = 44100
        logger.info("ScoringService initialized")
    
    async def calculate_score(
        self,
        reference_path: str,
        user_path: str
    ) -> Dict:
        """
        Calculate karaoke performance score
        
        Args:
            reference_path: Path to reference/original audio
            user_path: Path to user performance audio
            
        Returns:
            dict: Scoring metrics
        """
        try:
            logger.info("Calculating score...")
            
            # Load audio files
            ref_audio, _ = librosa.load(reference_path, sr=self.sample_rate)
            user_audio, _ = librosa.load(user_path, sr=self.sample_rate)
            
            # Extract features
            ref_pitch = self._extract_pitch(ref_audio)
            user_pitch = self._extract_pitch(user_audio)
            
            # Calculate pitch accuracy
            pitch_score = self._calculate_pitch_accuracy(ref_pitch, user_pitch)
            
            # Calculate rhythm/timing score
            rhythm_score = self._calculate_rhythm_score(ref_audio, user_audio)
            
            # Calculate overall score
            overall_score = (pitch_score * 0.7 + rhythm_score * 0.3)
            
            # Assign performance level
            performance_level = self._get_performance_level(overall_score)
            
            return {
                "overall_score": round(overall_score, 2),
                "pitch_accuracy": round(pitch_score, 2),
                "rhythm_score": round(rhythm_score, 2),
                "performance_level": performance_level,
                "stars": self._calculate_stars(overall_score)
            }
        
        except Exception as e:
            logger.error(f"Scoring failed: {str(e)}")
            raise
    
    def _extract_pitch(self, audio: np.ndarray) -> np.ndarray:
        """Extract pitch contour from audio"""
        pitches, magnitudes = librosa.piptrack(
            y=audio,
            sr=self.sample_rate,
            hop_length=512
        )
        
        pitch_contour = []
        for t in range(pitches.shape[1]):
            index = magnitudes[:, t].argmax()
            pitch = pitches[index, t]
            pitch_contour.append(pitch)
        
        return np.array(pitch_contour)
    
    def _calculate_pitch_accuracy(
        self,
        ref_pitch: np.ndarray,
        user_pitch: np.ndarray
    ) -> float:
        """Calculate pitch accuracy using DTW"""
        # Align sequences using Dynamic Time Warping
        distance, _ = fastdtw(
            ref_pitch.reshape(-1, 1),
            user_pitch.reshape(-1, 1),
            dist=euclidean
        )
        
        # Normalize distance to 0-100 score
        # Lower distance = higher score
        max_distance = np.sqrt(len(ref_pitch)) * 1000  # Approximate max
        score = max(0, 100 - (distance / max_distance) * 100)
        
        return score
    
    def _calculate_rhythm_score(
        self,
        ref_audio: np.ndarray,
        user_audio: np.ndarray
    ) -> float:
        """Calculate rhythm/timing score"""
        # Extract onset strength
        ref_onset = librosa.onset.onset_strength(y=ref_audio, sr=self.sample_rate)
        user_onset = librosa.onset.onset_strength(y=user_audio, sr=self.sample_rate)
        
        # Align and compare
        min_len = min(len(ref_onset), len(user_onset))
        ref_onset = ref_onset[:min_len]
        user_onset = user_onset[:min_len]
        
        # Calculate correlation
        correlation = np.corrcoef(ref_onset, user_onset)[0, 1]
        
        # Convert to 0-100 score
        score = (correlation + 1) * 50  # -1 to 1 -> 0 to 100
        
        return max(0, min(100, score))
    
    def _get_performance_level(self, score: float) -> str:
        """Get performance level from score"""
        if score >= 90:
            return "Excellent"
        elif score >= 75:
            return "Great"
        elif score >= 60:
            return "Good"
        elif score >= 40:
            return "Fair"
        else:
            return "Keep Practicing"
    
    def _calculate_stars(self, score: float) -> int:
        """Calculate star rating (1-5)"""
        if score >= 90:
            return 5
        elif score >= 75:
            return 4
        elif score >= 60:
            return 3
        elif score >= 40:
            return 2
        else:
            return 1
