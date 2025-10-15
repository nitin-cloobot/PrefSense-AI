"""
Configuration settings for the PrefSense AI application.
"""
import os
from pathlib import Path
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

# Base directory
BASE_DIR = Path(__file__).resolve().parent.parent

# Application settings
APP_NAME = "PrefSense AI"
APP_VERSION = "0.1.0"
DEBUG = os.getenv("DEBUG", "False").lower() == "true"

# API settings
API_PREFIX = "/api"
API_V1_STR = "/v1"

# Security settings
SECRET_KEY = os.getenv("SECRET_KEY", "my-secret-key-for-development")
ACCESS_TOKEN_EXPIRE_MINUTES = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "1440"))  # 24 hours
ALGORITHM = "HS256"

# Database settings
SQLITE_DB_FILE = os.getenv("SQLITE_DB_FILE", "prefsense.db")
DATABASE_URL = f"sqlite:///{BASE_DIR / SQLITE_DB_FILE}"

# Gemini API settings
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "")
GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-1.5-pro")

# CORS settings
CORS_ORIGINS = [
    "http://localhost:3000",
    "http://localhost:3001",
    "http://localhost:8000",
    "http://localhost:5173",
    "http://127.0.0.1:3000",
    "http://127.0.0.1:3001",
    "http://127.0.0.1:8000",
    "http://127.0.0.1:5173",
]

# Context window settings
MAX_CONTEXT_MESSAGES = 10
