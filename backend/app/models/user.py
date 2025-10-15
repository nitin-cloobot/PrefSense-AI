"""
User model for PrefSense AI.
"""
from sqlalchemy import Column, Integer, String, Text
from sqlalchemy.orm import relationship

from app.database import Base


class User(Base):
    """
    User model representing application users.
    
    Attributes:
        id: Primary key
        email: User's email address (unique)
        password_hash: Securely hashed password
        gemini_api_key: Encrypted/masked API key
        pref_summary: JSON/Text containing user preferences
    """
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    password_hash = Column(String)
    gemini_api_key = Column(String, nullable=True)
    pref_summary = Column(Text, default="{}")

    # Relationships
    chats = relationship("Chat", back_populates="user", cascade="all, delete-orphan")
