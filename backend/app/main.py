
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.auth import router as auth_router
from app.api.items import router as items_router

app = FastAPI(
    title="Smart Campus AI",
    description="University Intelligent Lost and Found API",
    version="1.0.0",
)

app.include_router(auth_router, prefix="/api/v1")
app.include_router(items_router, prefix="/api/v1")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:8081",
        "http://127.0.0.1:8081",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {
        "message": "Welcome to Smart Campus AI",
        "status": "running",
    }

@app.get("/api/v1/health")
async def health_check():
    return {
        "status": "healthy",
        "application": "Smart Campus AI",
        "version": "1.0.0",
    }
