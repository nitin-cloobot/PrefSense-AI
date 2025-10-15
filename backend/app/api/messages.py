"""
Message API routes for PrefSense AI.
"""
from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from pydantic import BaseModel

from app.database import get_db
from app.models.message import Message
from app.models.chat import Chat
from app.models.user import User
from app.utils.security import get_current_user

router = APIRouter()


class MessageCreate(BaseModel):
    """
    Request model for creating a message.
    """
    chat_id: int
    content: str
    role: str = "user"


class MessageResponse(BaseModel):
    """
    Response model for a message.
    """
    id: int
    chat_id: int
    role: str
    content: str
    timestamp: str


@router.post("/", response_model=MessageResponse, status_code=status.HTTP_201_CREATED)
async def create_message(
    message_create: MessageCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Create a new message.
    """
    # Check if chat exists and belongs to user
    chat = db.query(Chat).filter(Chat.id == message_create.chat_id, Chat.user_id == current_user.id).first()
    if not chat:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Chat not found"
        )
    
    # Validate role
    if message_create.role not in ["user", "assistant"]:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid role. Must be 'user' or 'assistant'."
        )
    
    # Create message
    message = Message(
        chat_id=message_create.chat_id,
        content=message_create.content,
        role=message_create.role
    )
    
    db.add(message)
    db.commit()
    db.refresh(message)
    
    return MessageResponse(
        id=message.id,
        chat_id=message.chat_id,
        role=message.role,
        content=message.content,
        timestamp=message.timestamp.isoformat()
    )


@router.get("/chat/{chat_id}", response_model=List[MessageResponse])
async def get_messages_by_chat(
    chat_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Get all messages for a specific chat.
    """
    # Check if chat exists and belongs to user
    chat = db.query(Chat).filter(Chat.id == chat_id, Chat.user_id == current_user.id).first()
    if not chat:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Chat not found"
        )
    
    # Get messages
    messages = db.query(Message).filter(Message.chat_id == chat_id).order_by(Message.timestamp).all()
    
    return [
        MessageResponse(
            id=message.id,
            chat_id=message.chat_id,
            role=message.role,
            content=message.content,
            timestamp=message.timestamp.isoformat()
        )
        for message in messages
    ]
