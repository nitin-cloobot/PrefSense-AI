/**
 * Main chat interface component
 */
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useChat } from '@context/ChatContext';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import '@styles/components/ChatInterface.css';
import LoadingSpinner from '@components/common/LoadingSpinner';

const ChatInterface = () => {
  const { chatId } = useParams<{ chatId: string }>();
  const { 
    currentChat, 
    getChat, 
    loading, 
    error, 
    sendMessage,
    sending
  } = useChat();
  
  // Fetch chat data when chatId changes (single source of fetch to avoid duplicate with ChatPage)
  useEffect(() => {
    if (chatId) {
      getChat(parseInt(chatId, 10));
    }
  }, [chatId]);
  
  // Handle message submission
  const handleSendMessage = async (message: string) => {
    if (message.trim() === '') return;
    await sendMessage(message);
  };
  
  // If no chat is selected, show welcome screen
  if (!chatId) {
    return (
      <div className="chat-interface">
        <div className="chat-welcome">
          <h1>Welcome to PrefSense AI</h1>
          <p>Select a chat from the sidebar or create a new one to get started.</p>
        </div>
      </div>
    );
  }
  
  // If loading, show loading spinner
  if (loading && !currentChat) {
    return (
      <div className="chat-interface">
        <div className="chat-loading">
          <LoadingSpinner size="large" />
          <p>Loading chat...</p>
        </div>
      </div>
    );
  }
  
  // If error, show error message
  if (error) {
    return (
      <div className="chat-interface">
        <div className="chat-error">
          <h2>Error</h2>
          <p>{error}</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="chat-interface">
      <div className="chat-header">
        <h2>{currentChat?.title || 'Chat'}</h2>
      </div>
      
      <MessageList 
        messages={currentChat?.messages || []} 
        loading={sending}
      />
      
      <MessageInput 
        onSendMessage={handleSendMessage} 
        disabled={sending}
      />
    </div>
  );
};

export default ChatInterface;
