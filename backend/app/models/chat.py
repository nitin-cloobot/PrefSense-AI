"""
Chat model for PrefSense AI.
"""
from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship

from app.database import Base


class Chat(Base):
    """
    Chat model representing a conversation session.
    
    Attributes:
        id: Primary key
        user_id: Foreign key to users table
        title: User-editable chat name
    """
    __tablename__ = "chats"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    title = Column(String)

    # Relationships
    user = relationship("User", back_populates="chats")
    messages = relationship("Message", back_populates="chat", cascade="all, delete-orphan")
