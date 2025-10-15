/**
 * Chat related types for PrefSense AI
 */

export interface Message {
  id: number;
  chat_id: number;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface Chat {
  id: number;
  user_id: number;
  title: string;
  messages?: Message[];
}

export interface ChatState {
  chats: Chat[];
  currentChat: Chat | null;
  loading: boolean;
  sending: boolean;
  error: string | null;
}

export interface ChatContextType extends ChatState {
  getChats: () => Promise<void>;
  getChat: (chatId: number) => Promise<void>;
  createChat: (title?: string) => Promise<Chat>;
  updateChatTitle: (chatId: number, title: string) => Promise<void>;
  deleteChat: (chatId: number) => Promise<void>;
  sendMessage: (content: string) => Promise<void>;
  clearCurrentChat: () => void;
  clearError: () => void;
}
