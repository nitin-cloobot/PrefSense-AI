"""
Message model for PrefSense AI.
"""
from datetime import datetime

from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey
from sqlalchemy.orm import relationship

from app.database import Base


class Message(Base):
    """
    Message model representing a single message in a chat.
    
    Attributes:
        id: Primary key
        chat_id: Foreign key to chats table
        role: Either 'user' or 'assistant'
        content: The message content (markdown)
        timestamp: Message send time
    """
    __tablename__ = "messages"

    id = Column(Integer, primary_key=True, index=True)
    chat_id = Column(Integer, ForeignKey("chats.id"))
    role = Column(String)  # 'user' or 'assistant'
    content = Column(Text)
    timestamp = Column(DateTime, default=datetime.utcnow)

    # Relationships
    chat = relationship("Chat", back_populates="messages")
