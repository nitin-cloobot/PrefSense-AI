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
  const { clearCurrentChat } = useChat();
  
  // Clear current chat when chatId is missing
  useEffect(() => {
    if (!chatId) {
      clearCurrentChat();
    }
  }, [chatId, clearCurrentChat]);
  
  return (
    <div className="chat-page">
      <ChatInterface />
    </div>
  );
};

export default ChatPage;
