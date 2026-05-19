from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import get_settings
from app.database import create_indexes
from app.routers.auth_router import router as auth_router
from app.routers.ai_router import router as ai_router

settings = get_settings()

app = FastAPI(
    title="EasyE AI API",
    description="Backend API for EasyE AI English Learning Platform",
    version="1.0.0",
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_url, "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers
app.include_router(auth_router)
app.include_router(ai_router)


@app.on_event("startup")
async def startup():
    await create_indexes()


@app.get("/")
async def root():
    return {"message": "EasyE AI API is running", "version": "1.0.0"}


@app.get("/health")
async def health():
    return {"status": "healthy"}
