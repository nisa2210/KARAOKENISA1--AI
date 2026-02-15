import librosa
import numpy as np
import aubio
import logging
from typing import List, Dict

logger = logging.getLogger(__name__)

class PitchAnalyzer:
    def __init__(self):
        self.sample_rate = 44100
        self.hop_length = 512
        logger.info("PitchAnalyzer initialized")
    
    async def analyze(self, audio_path: str) -> Dict:
        """
        Analyze pitch from audio file
        
        Args:
            audio_path: Path to audio file
            
        Returns:
            dict: Pitch analysis data
        """
        try:
            logger.info(f"Analyzing pitch for: {audio_path}")
            
            # Load audio
            y, sr = librosa.load(audio_path, sr=self.sample_rate)
            
            # Extract pitch using aubio
            pitches, confidences = self._extract_pitch_aubio(y, sr)
            
            # Calculate statistics
            stats = self._calculate_stats(pitches, confidences)
            
            # Extract melody contour
            melody = self._extract_melody(y, sr)
            
            return {
                "pitches": pitches.tolist(),
                "confidences": confidences.tolist(),
                "statistics": stats,
                "melody": melody.tolist(),
                "sample_rate": sr,
                "duration": len(y) / sr
            }
        
        except Exception as e:
            logger.error(f"Pitch analysis failed: {str(e)}")
            raise
    
    def _extract_pitch_aubio(self, y: np.ndarray, sr: int) -> tuple:
        """Extract pitch using aubio"""
        win_s = 4096  # fft size
        hop_s = self.hop_length  # hop size
        
        pitch_o = aubio.pitch("default", win_s, hop_s, sr)
        pitch_o.set_unit("Hz")
        pitch_o.set_silence(-40)
        
        pitches = []
        confidences = []
        
        # Process audio in chunks
        for i in range(0, len(y) - hop_s, hop_s):
            chunk = y[i:i + win_s]
            if len(chunk) < win_s:
                chunk = np.pad(chunk, (0, win_s - len(chunk)))
            
            pitch = pitch_o(chunk.astype(np.float32))[0]
            confidence = pitch_o.get_confidence()
            
            pitches.append(pitch)
            confidences.append(confidence)
        
        return np.array(pitches), np.array(confidences)
    
    def _extract_melody(self, y: np.ndarray, sr: int) -> np.ndarray:
        """Extract melody line from audio"""
        # Use harmonic-percussive separation
        y_harmonic, _ = librosa.effects.hpss(y)
        
        # Extract pitches from harmonic component
        pitches, magnitudes = librosa.piptrack(
            y=y_harmonic,
            sr=sr,
            hop_length=self.hop_length
        )
        
        # Get the most prominent pitch at each time frame
        melody = []
        for t in range(pitches.shape[1]):
            index = magnitudes[:, t].argmax()
            pitch = pitches[index, t]
            melody.append(pitch if pitch > 0 else 0)
        
        return np.array(melody)
    
    def _calculate_stats(self, pitches: np.ndarray, confidences: np.ndarray) -> Dict:
        """Calculate pitch statistics"""
        # Filter by confidence threshold
        valid_pitches = pitches[confidences > 0.5]
        
        if len(valid_pitches) == 0:
            return {
                "mean_pitch": 0,
                "median_pitch": 0,
                "min_pitch": 0,
                "max_pitch": 0,
                "std_pitch": 0,
                "pitch_range": 0
            }
        
        return {
            "mean_pitch": float(np.mean(valid_pitches)),
            "median_pitch": float(np.median(valid_pitches)),
            "min_pitch": float(np.min(valid_pitches)),
            "max_pitch": float(np.max(valid_pitches)),
            "std_pitch": float(np.std(valid_pitches)),
            "pitch_range": float(np.max(valid_pitches) - np.min(valid_pitches))
        }
