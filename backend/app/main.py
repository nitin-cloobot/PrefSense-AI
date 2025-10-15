"""
Main application entry point for PrefSense AI.
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import APP_NAME, APP_VERSION, API_PREFIX, API_V1_STR, CORS_ORIGINS
from app.database import Base, engine

# Ensure models are imported before creating tables so metadata is populated
from app.models import user as _user_model  # noqa: F401
from app.models import chat as _chat_model  # noqa: F401
from app.models import message as _message_model  # noqa: F401

# Create database tables
Base.metadata.create_all(bind=engine)

# Initialize FastAPI app
app = FastAPI(
    title=APP_NAME,
    version=APP_VERSION,
    description="A locally-runnable, web-based AI chat application with personalized and stateful conversations.",
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Import and include API routers
from app.api.auth import router as auth_router
from app.api.users import router as users_router
from app.api.chats import router as chats_router
from app.api.messages import router as messages_router

# Include API routers
app.include_router(auth_router, prefix=f"{API_PREFIX}{API_V1_STR}/auth")
app.include_router(users_router, prefix=f"{API_PREFIX}{API_V1_STR}/users")
app.include_router(chats_router, prefix=f"{API_PREFIX}{API_V1_STR}/chats")
app.include_router(messages_router, prefix=f"{API_PREFIX}{API_V1_STR}/messages")

@app.get("/")
async def root():
    """
    Root endpoint that returns basic API information.
    """
    return {
        "app_name": APP_NAME,
        "version": APP_VERSION,
        "status": "operational",
        "message": "Welcome to PrefSense AI API"
    }
