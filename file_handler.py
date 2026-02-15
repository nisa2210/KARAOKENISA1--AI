import os
import uuid
from pathlib import Path
from fastapi import UploadFile
import aiofiles
import logging

logger = logging.getLogger(__name__)

class FileHandler:
    def __init__(self):
        self.upload_dir = Path(os.getenv('UPLOAD_PATH', './uploads'))
        self.output_dir = Path(os.getenv('OUTPUT_PATH', './outputs'))
        
        # Create directories
        self.upload_dir.mkdir(parents=True, exist_ok=True)
        self.output_dir.mkdir(parents=True, exist_ok=True)
        
        logger.info(f"Upload directory: {self.upload_dir}")
        logger.info(f"Output directory: {self.output_dir}")
    
    async def save_upload(
        self,
        file: UploadFile,
        prefix: str = ""
    ) -> str:
        """
        Save uploaded file
        
        Args:
            file: Uploaded file
            prefix: Optional prefix for filename
            
        Returns:
            str: Path to saved file
        """
        try:
            # Generate unique filename
            file_id = str(uuid.uuid4())
            extension = Path(file.filename).suffix
            filename = f"{prefix}{file_id}{extension}"
            file_path = self.upload_dir / filename
            
            # Save file
            async with aiofiles.open(file_path, 'wb') as f:
                content = await file.read()
                await f.write(content)
            
            logger.info(f"File saved: {file_path}")
            return str(file_path)
        
        except Exception as e:
            logger.error(f"File save failed: {str(e)}")
            raise
    
    def get_file_path(self, file_id: str) -> str:
        """Get file path from ID"""
        # Check upload directory
        for file_path in self.upload_dir.glob(f"*{file_id}*"):
            return str(file_path)
        
        # Check output directory
        for file_path in self.output_dir.glob(f"*{file_id}*"):
            return str(file_path)
        
        raise FileNotFoundError(f"File not found: {file_id}")
    
    def cleanup_old_files(self, max_age_hours: int = 24):
        """Clean up files older than specified hours"""
        import time
        
        current_time = time.time()
        max_age_seconds = max_age_hours * 3600
        
        for directory in [self.upload_dir, self.output_dir]:
            for file_path in directory.iterdir():
                if file_path.is_file():
                    file_age = current_time - file_path.stat().st_mtime
                    if file_age > max_age_seconds:
                        file_path.unlink()
                        logger.info(f"Deleted old file: {file_path}")
