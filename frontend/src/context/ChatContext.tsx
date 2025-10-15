/**
 * Chat context provider for PrefSense AI
 */
import { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { ChatContextType, Chat, Message } from '../types/chat';
import { get, post, put, del } from '../services/api';

// Create context with default values
const ChatContext = createContext<ChatContextType>({
  chats: [],
  currentChat: null,
  loading: false,
  sending: false,
  error: null,
  getChats: async () => {},
  getChat: async () => {},
  createChat: async () => ({ id: 0, user_id: 0, title: '' }),
  updateChatTitle: async () => {},
  deleteChat: async () => {},
  sendMessage: async () => {},
  clearCurrentChat: () => {},
  clearError: () => {},
});

// Provider component
export const ChatProvider = ({ children }: { children: ReactNode }) => {
  const [chats, setChats] = useState<Chat[]>([]);
  const [currentChat, setCurrentChat] = useState<Chat | null>(null);
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Get all chats
  const getChats = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await get<Chat[]>('/chats');
      setChats(response);
    } catch (err: any) {
      const errorMessage = err.response?.data?.detail || 'Failed to fetch chats';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  // Get a specific chat with messages
  const getChat = useCallback(async (chatId: number) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await get<Chat>(`/chats/${chatId}`);
      setCurrentChat(response);
    } catch (err: any) {
      const errorMessage = err.response?.data?.detail || 'Failed to fetch chat';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  // Create a new chat
  const createChat = async (title?: string): Promise<Chat> => {
    try {
      setLoading(true);
      setError(null);
      
      const defaultTitle = 'New Chat';
      const response = await post<Chat>('/chats', { title: title || defaultTitle });
      
      // Update chats list
      setChats(prev => [...prev, response]);
      setCurrentChat(response);
      
      return response;
    } catch (err: any) {
      const errorMessage = err.response?.data?.detail || 'Failed to create chat';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Update chat title
  const updateChatTitle = async (chatId: number, title: string) => {
    try {
      setLoading(true);
      setError(null);
      
      await put<Chat>(`/chats/${chatId}`, { title });
      
      // Update chats list
      setChats(prev => prev.map(chat => 
        chat.id === chatId ? { ...chat, title } : chat
      ));
      
      // Update current chat if it's the one being edited
      if (currentChat && currentChat.id === chatId) {
        setCurrentChat(prev => prev ? { ...prev, title } : null);
      }
    } catch (err: any) {
      const errorMessage = err.response?.data?.detail || 'Failed to update chat title';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Delete a chat
  const deleteChat = async (chatId: number) => {
    try {
      setLoading(true);
      setError(null);
      
      await del<void>(`/chats/${chatId}`);
      
      // Update chats list
      setChats(prev => prev.filter(chat => chat.id !== chatId));
      
      // Clear current chat if it's the one being deleted
      if (currentChat && currentChat.id === chatId) {
        setCurrentChat(null);
      }
    } catch (err: any) {
      const errorMessage = err.response?.data?.detail || 'Failed to delete chat';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Send a message in the current chat
  const sendMessage = async (content: string) => {
    try {
      setSending(true);
      setError(null);
      
      if (!currentChat) {
        throw new Error('No active chat');
      }
      
      // Send user message
      const userMessageResponse = await post<Message>('/messages', {
        chat_id: currentChat.id,
        content,
        role: 'user',
      });
      
      // Update current chat with new user message
      const userMessage = userMessageResponse;
      setCurrentChat(prev => {
        if (!prev) return null;
        
        const updatedMessages = [...(prev.messages || []), userMessage];
        return { ...prev, messages: updatedMessages };
      });
      
      // Get AI response
      const aiMessageResponse = await post<Message>(`/chats/${currentChat.id}/generate`);
      
      // Update current chat with AI response
      const aiMessage = aiMessageResponse;
      setCurrentChat(prev => {
        if (!prev) return null;
        
        const updatedMessages = [...(prev.messages || []), aiMessage];
        return { ...prev, messages: updatedMessages };
      });
    } catch (err: any) {
      const errorMessage = err.response?.data?.detail || 'Failed to send message';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setSending(false);
    }
  };

  // Clear current chat
  const clearCurrentChat = () => {
    setCurrentChat(null);
  };

  // Clear error
  const clearError = () => {
    setError(null);
  };

  // Context value
  const value: ChatContextType = {
    chats,
    currentChat,
    loading,
    sending,
    error,
    getChats,
    getChat,
    createChat,
    updateChatTitle,
    deleteChat,
    sendMessage,
    clearCurrentChat,
    clearError,
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
};

// Custom hook to use chat context
export const useChat = () => useContext(ChatContext);
