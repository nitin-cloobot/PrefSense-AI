"""
Gemini API integration service for PrefSense AI.
"""
import json
from typing import List, Optional
import google.generativeai as genai
from sqlalchemy.orm import Session

from app.models.message import Message
from app.models.user import User
from app.config import GEMINI_MODEL, MAX_CONTEXT_MESSAGES


class GeminiService:
    """
    Service for interacting with the Gemini API.
    """
    
    def __init__(self, api_key: str):
        """
        Initialize the Gemini service with an API key.
        
        Args:
            api_key: The Gemini API key
        """
        if not api_key or api_key.strip() == "":
            raise ValueError("Gemini API key is required")
        
        self.api_key = api_key
        genai.configure(api_key=api_key)
        self.model = genai.GenerativeModel(GEMINI_MODEL)
        
    async def generate_response(
        self, 
        user: User, 
        messages: List[Message],
        db: Session
    ) -> str:
        """
        Generate an AI response using the Gemini API.
        
        Args:
            user: The user making the request
            messages: List of messages in the chat
            db: Database session
            
        Returns:
            str: The AI response text
        """
        # Build the system prompt with user preferences
        system_prompt = self._build_system_prompt(user)
        
        # Get the last N messages for context
        context_messages = messages[-MAX_CONTEXT_MESSAGES:] if len(messages) > MAX_CONTEXT_MESSAGES else messages
        
        # Check if we have messages
        if not context_messages:
            raise Exception("No messages found in chat")
        
        # Convert messages to Gemini format
        gemini_messages = self._convert_messages_to_gemini_format(context_messages)
        
        # Debug: Print the messages being sent (remove in production)
        # print(f"Gemini messages: {gemini_messages}")
        # print(f"System prompt: {system_prompt}")
        
        # Generate response
        try:
            # Create a new model instance
            model_with_system = genai.GenerativeModel(GEMINI_MODEL)
            
            # If we have only one message, use generate_content with system prompt
            if len(gemini_messages) == 1:
                # Include system prompt in the content
                full_content = f"{system_prompt}\n\nUser: {gemini_messages[0]['parts'][0]['text']}"
                response = model_with_system.generate_content(full_content)
            else:
                # For multiple messages, include system prompt in the first message
                modified_messages = gemini_messages.copy()
                if modified_messages and modified_messages[0]["role"] == "user":
                    modified_messages[0]["parts"][0]["text"] = f"{system_prompt}\n\nUser: {modified_messages[0]['parts'][0]['text']}"
                
                chat = model_with_system.start_chat(history=modified_messages[:-1])
                response = chat.send_message(
                    content=modified_messages[-1]["parts"][0]["text"]
                )
            
            return response.text
        except Exception as e:
            # Log the error for debugging
            print(f"Gemini API error: {str(e)}")
            print(f"Error type: {type(e)}")
            raise Exception(f"Failed to generate AI response: {str(e)}")
        
    def _build_system_prompt(self, user: User) -> str:
        """
        Build the system prompt with user preferences.
        
        Args:
            user: The user making the request
            
        Returns:
            str: The system prompt
        """
        # Base system prompt
        system_prompt = """You are PrefSense AI, a personalized AI assistant that remembers user preferences
and adapts to their conversation style. Your responses should be helpful, accurate, and tailored
to the user's preferences. Format your responses using Markdown for better readability."""
        
        # Add user preferences if available
        if user.pref_summary and user.pref_summary != "{}":
            try:
                preferences = json.loads(user.pref_summary)
                if preferences:
                    system_prompt += "\n\nUser Preferences:\n"
                    for category, prefs in preferences.items():
                        system_prompt += f"\n{category}:\n"
                        for key, value in prefs.items():
                            system_prompt += f"- {key}: {value}\n"
            except json.JSONDecodeError:
                # If preferences are not valid JSON, use as is
                system_prompt += f"\n\nUser Preferences:\n{user.pref_summary}"
                
        return system_prompt
        
    def _convert_messages_to_gemini_format(self, messages: List[Message]) -> List[dict]:
        """
        Convert messages to Gemini API format.
        
        Args:
            messages: List of messages
            
        Returns:
            List[dict]: Messages in Gemini format
        """
        gemini_messages = []
        
        for message in messages:
            role = "user" if message.role == "user" else "model"
            gemini_messages.append({
                "role": role,
                "parts": [{"text": message.content}]
            })
            
        return gemini_messages
        
    def _extract_preferences(self, messages: List[Message]) -> dict:
        """
        Extract user preferences from message history.
        This is a placeholder for the preference learning mechanism.
        
        Args:
            messages: List of messages
            
        Returns:
            dict: Extracted preferences
        """
        # This would be implemented in a future version with more sophisticated preference learning
        preferences = {}
        
        # Simple example: look for explicit preferences
        for message in messages:
            if message.role == "user":
                # Look for "I like X" or "I prefer X" patterns
                content = message.content.lower()
                if "i like " in content:
                    # Very simplistic extraction - would be much more sophisticated in reality
                    preference = content.split("i like ")[1].split(".")[0].strip()
                    if "preferences" not in preferences:
                        preferences["preferences"] = {}
                    preferences["preferences"][preference] = True
                    
                if "i don't like " in content or "i do not like " in content:
                    # Extract negative preferences
                    if "i don't like " in content:
                        preference = content.split("i don't like ")[1].split(".")[0].strip()
                    else:
                        preference = content.split("i do not like ")[1].split(".")[0].strip()
                        
                    if "preferences" not in preferences:
                        preferences["preferences"] = {}
                    preferences["preferences"][preference] = False
        
        return preferences
        
    async def update_user_preferences(
        self, 
        user: User, 
        messages: List[Message],
        db: Session
    ) -> None:
        """
        Update user preferences based on message history.
        
        Args:
            user: The user to update
            messages: List of messages
            db: Database session
        """
        # Extract preferences from messages
        new_preferences = self._extract_preferences(messages)
        
        if not new_preferences:
            return
            
        # Load existing preferences
        try:
            existing_preferences = json.loads(user.pref_summary) if user.pref_summary and user.pref_summary != "{}" else {}
        except json.JSONDecodeError:
            existing_preferences = {}
            
        # Merge preferences
        for category, prefs in new_preferences.items():
            if category not in existing_preferences:
                existing_preferences[category] = {}
                
            for key, value in prefs.items():
                existing_preferences[category][key] = value
                
        # Save updated preferences
        user.pref_summary = json.dumps(existing_preferences)
        db.commit()
