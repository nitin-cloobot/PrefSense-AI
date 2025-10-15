"""
Chat API routes for PrefSense AI.
"""
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from pydantic import BaseModel

from app.database import get_db
from app.models.chat import Chat
from app.models.message import Message
from app.models.user import User
from app.utils.security import get_current_user
from app.services.gemini_service import GeminiService

router = APIRouter()


class ChatCreate(BaseModel):
    """
    Request model for creating a chat.
    """
    title: str = "New Chat"


class ChatUpdate(BaseModel):
    """
    Request model for updating a chat.
    """
    title: str


class ChatResponse(BaseModel):
    """
    Response model for a chat.
    """
    id: int
    user_id: int
    title: str


class MessageResponse(BaseModel):
    """
    Response model for a message.
    """
    id: int
    chat_id: int
    role: str
    content: str
    timestamp: str


class ChatWithMessages(ChatResponse):
    """
    Response model for a chat with messages.
    """
    messages: List[MessageResponse] = []


@router.get("/", response_model=List[ChatResponse])
async def get_chats(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Get all chats for the current user.
    """
    chats = db.query(Chat).filter(Chat.user_id == current_user.id).all()
    return chats


@router.post("/", response_model=ChatResponse, status_code=status.HTTP_201_CREATED)
async def create_chat(
    chat_create: ChatCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Create a new chat.
    """
    chat = Chat(user_id=current_user.id, title=chat_create.title)
    db.add(chat)
    db.commit()
    db.refresh(chat)
    return chat


@router.get("/{chat_id}", response_model=ChatWithMessages)
async def get_chat(
    chat_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Get a specific chat with messages.
    """
    chat = db.query(Chat).filter(Chat.id == chat_id, Chat.user_id == current_user.id).first()
    if not chat:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Chat not found"
        )
    
    # Get messages for the chat
    messages = db.query(Message).filter(Message.chat_id == chat_id).all()
    
    # Convert to response model
    chat_response = ChatWithMessages(
        id=chat.id,
        user_id=chat.user_id,
        title=chat.title,
        messages=[
            MessageResponse(
                id=message.id,
                chat_id=message.chat_id,
                role=message.role,
                content=message.content,
                timestamp=message.timestamp.isoformat()
            )
            for message in messages
        ]
    )
    
    return chat_response


@router.put("/{chat_id}", response_model=ChatResponse)
async def update_chat(
    chat_id: int,
    chat_update: ChatUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Update a chat.
    """
    chat = db.query(Chat).filter(Chat.id == chat_id, Chat.user_id == current_user.id).first()
    if not chat:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Chat not found"
        )
    
    chat.title = chat_update.title
    db.commit()
    db.refresh(chat)
    
    return chat


@router.delete("/{chat_id}")
async def delete_chat(
    chat_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Delete a chat.
    """
    chat = db.query(Chat).filter(Chat.id == chat_id, Chat.user_id == current_user.id).first()
    if not chat:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Chat not found"
        )
    
    db.delete(chat)
    db.commit()
    
    return {"message": "Chat deleted successfully"}


@router.post("/{chat_id}/generate", response_model=MessageResponse)
async def generate_ai_response(
    chat_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Generate an AI response for the chat.
    """
    # Check if chat exists and belongs to user
    chat = db.query(Chat).filter(Chat.id == chat_id, Chat.user_id == current_user.id).first()
    if not chat:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Chat not found"
        )
    
    # Check if user has API key
    if not current_user.gemini_api_key:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Gemini API key not set"
        )
    
    # Get messages for the chat
    messages = db.query(Message).filter(Message.chat_id == chat_id).order_by(Message.timestamp).all()
    
    # Check if there's at least one user message
    if not messages or not any(message.role == "user" for message in messages):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="No user messages in chat"
        )
    
    # Initialize Gemini service
    try:
        gemini_service = GeminiService(current_user.gemini_api_key)
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid API key: {str(e)}"
        )
    
    try:
        # Generate response
        ai_response = await gemini_service.generate_response(current_user, messages, db)
        
        # Save response to database
        message = Message(
            chat_id=chat_id,
            role="assistant",
            content=ai_response
        )
        db.add(message)
        db.commit()
        db.refresh(message)
        
        # Update user preferences in background
        await gemini_service.update_user_preferences(current_user, messages + [message], db)
        
        return MessageResponse(
            id=message.id,
            chat_id=message.chat_id,
            role=message.role,
            content=message.content,
            timestamp=message.timestamp.isoformat()
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error generating AI response: {str(e)}"
        )
