import os
import logging
from pathlib import Path
from spleeter.separator import Separator
from spleeter.audio.adapter import AudioAdapter

logger = logging.getLogger(__name__)

class AudioSeparator:
    def __init__(self):
        self.separator = Separator('spleeter:2stems')
        self.audio_adapter = AudioAdapter.default()
        self.output_dir = Path(os.getenv('OUTPUT_PATH', './outputs'))
        self.output_dir.mkdir(parents=True, exist_ok=True)
        logger.info("AudioSeparator initialized")
    
    async def separate(self, audio_path: str) -> dict:
        """
        Separate audio into vocals and accompaniment
        
        Args:
            audio_path: Path to input audio file
            
        Returns:
            dict: Paths to separated audio files
        """
        try:
            logger.info(f"Starting separation for: {audio_path}")
            
            # Load audio
            waveform, sample_rate = self.audio_adapter.load(
                audio_path,
                sample_rate=44100
            )
            
            # Perform separation
            prediction = self.separator.separate(waveform)
            
            # Save separated tracks
            base_name = Path(audio_path).stem
            output_paths = {}
            
            for instrument, data in prediction.items():
                output_file = self.output_dir / f"{base_name}_{instrument}.wav"
                self.audio_adapter.save(
                    str(output_file),
                    data,
                    sample_rate,
                    'wav'
                )
                output_paths[instrument] = str(output_file)
                logger.info(f"Saved {instrument} track to {output_file}")
            
            return output_paths
        
        except Exception as e:
            logger.error(f"Separation failed: {str(e)}")
            raise
