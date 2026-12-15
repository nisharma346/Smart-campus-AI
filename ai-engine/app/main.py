
from fastapi import FastAPI

from app.api.matching import router as matching_router

app = FastAPI(
    title="Smart Campus AI Engine",
    description="Multilingual AI Lost and Found Matching Service",
    version="1.0.0",
)

app.include_router(matching_router, prefix="/api/v1")


@app.get("/")
def root():
    return {
        "message": "Smart Campus AI Engine is running",
        "status": "healthy",
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "AI Matching Engine",
    }
