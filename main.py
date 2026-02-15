from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
import uvicorn
import os
from pathlib import Path
import logging

from app.services.audio_separator import AudioSeparator
from app.services.pitch_analyzer import PitchAnalyzer
from app.services.scoring import ScoringService
from app.utils.file_handler import FileHandler

# Logging configuration
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Initialize FastAPI
app = FastAPI(
    title="Karaoke AI Service",
    description="AI-powered audio processing for karaoke application",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify exact origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize services
audio_separator = AudioSeparator()
pitch_analyzer = PitchAnalyzer()
scoring_service = ScoringService()
file_handler = FileHandler()

@app.get("/")
async def root():
    return {
        "service": "Karaoke AI Service",
        "status": "running",
        "version": "1.0.0"
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

@app.post("/api/separate")
async def separate_audio(file: UploadFile = File(...)):
    """
    Separate audio into vocals and instrumental tracks using Spleeter
    """
    try:
        logger.info(f"Received file for separation: {file.filename}")
        
        # Save uploaded file
        input_path = await file_handler.save_upload(file)
        
        # Separate audio
        output_paths = await audio_separator.separate(input_path)
        
        return {
            "message": "Audio separated successfully",
            "vocals": output_paths["vocals"],
            "instrumental": output_paths["accompaniment"]
        }
    
    except Exception as e:
        logger.error(f"Separation error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/analyze-pitch")
async def analyze_pitch(file: UploadFile = File(...)):
    """
    Analyze pitch and extract melody from audio file
    """
    try:
        logger.info(f"Received file for pitch analysis: {file.filename}")
        
        # Save uploaded file
        input_path = await file_handler.save_upload(file)
        
        # Analyze pitch
        pitch_data = await pitch_analyzer.analyze(input_path)
        
        return {
            "message": "Pitch analyzed successfully",
            "data": pitch_data
        }
    
    except Exception as e:
        logger.error(f"Pitch analysis error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/score")
async def calculate_score(
    reference_file: UploadFile = File(...),
    user_file: UploadFile = File(...)
):
    """
    Compare user performance against reference and calculate score
    """
    try:
        logger.info("Calculating performance score")
        
        # Save files
        reference_path = await file_handler.save_upload(reference_file, prefix="ref_")
        user_path = await file_handler.save_upload(user_file, prefix="user_")
        
        # Calculate score
        score_data = await scoring_service.calculate_score(
            reference_path,
            user_path
        )
        
        return {
            "message": "Score calculated successfully",
            "score": score_data
        }
    
    except Exception as e:
        logger.error(f"Scoring error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/download/{file_id}")
async def download_file(file_id: str):
    """
    Download processed audio file
    """
    try:
        file_path = file_handler.get_file_path(file_id)
        
        if not os.path.exists(file_path):
            raise HTTPException(status_code=404, detail="File not found")
        
        return FileResponse(
            file_path,
            media_type="audio/wav",
            filename=os.path.basename(file_path)
        )
    
    except Exception as e:
        logger.error(f"Download error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True
    )
