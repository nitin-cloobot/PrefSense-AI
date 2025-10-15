/**
 * Chat page component
 */
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useChat } from '@context/ChatContext';
import ChatInterface from '@components/chat/ChatInterface';
import '@styles/components/ChatPage.css';

const ChatPage = () => {
  const { chatId } = useParams<{ chatId: string }>();
  const { getChat, clearCurrentChat } = useChat();
  
  // Fetch chat data when chatId changes
  useEffect(() => {
    if (chatId) {
      getChat(parseInt(chatId, 10));
    } else {
      clearCurrentChat();
    }
  }, [chatId, getChat, clearCurrentChat]);
  
  return (
    <div className="chat-page">
      <ChatInterface />
    </div>
  );
};

export default ChatPage;
