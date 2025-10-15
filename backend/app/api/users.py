"""
User API routes for PrefSense AI.
"""
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from pydantic import BaseModel

from app.database import get_db
from app.models.user import User
from app.utils.security import get_current_user

router = APIRouter()


class ApiKeyRequest(BaseModel):
    """
    Request model for updating Gemini API key.
    """
    gemini_api_key: str


class UserUpdate(BaseModel):
    """
    Request model for updating user data.
    """
    email: str = None
    pref_summary: str = None


@router.get("/{user_id}")
async def get_user(
    user_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Get user data.
    """
    # Only allow users to access their own data
    if current_user.id != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to access this user's data"
        )
    
    return {
        "id": current_user.id,
        "email": current_user.email,
        "gemini_api_key": current_user.gemini_api_key is not None,
        "pref_summary": current_user.pref_summary
    }


@router.put("/{user_id}")
async def update_user(
    user_id: int,
    user_update: UserUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Update user data.
    """
    # Only allow users to update their own data
    if current_user.id != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to update this user's data"
        )
    
    # Update fields
    if user_update.email is not None:
        current_user.email = user_update.email
    
    if user_update.pref_summary is not None:
        current_user.pref_summary = user_update.pref_summary
    
    db.commit()
    db.refresh(current_user)
    
    return {
        "id": current_user.id,
        "email": current_user.email,
        "gemini_api_key": current_user.gemini_api_key is not None,
        "pref_summary": current_user.pref_summary
    }


@router.put("/{user_id}/api-key")
async def update_api_key(
    user_id: int,
    api_key_request: ApiKeyRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Update Gemini API key.
    """
    # Only allow users to update their own API key
    if current_user.id != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to update this user's API key"
        )
    
    # Update API key
    current_user.gemini_api_key = api_key_request.gemini_api_key
    
    db.commit()
    
    return {"message": "API key updated successfully"}
