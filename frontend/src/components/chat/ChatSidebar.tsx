/**
 * Chat sidebar component for displaying and managing chats
 */
import { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useChat } from '@context/ChatContext';
import Button from '@components/common/Button';
import '@styles/components/ChatSidebar.css';
import LoadingSpinner from '@components/common/LoadingSpinner';

const ChatSidebar = () => {
  const { 
    chats, 
    getChats, 
    createChat, 
    loading,
    error
  } = useChat();
  const { chatId } = useParams<{ chatId: string }>();
  const navigate = useNavigate();
  
  // Fetch chats on mount
  useEffect(() => {
    getChats();
  }, [getChats]);
  
  // Handle new chat creation
  const handleNewChat = async () => {
    try {
      const newChat = await createChat();
      navigate(`/chat/${newChat.id}`);
    } catch (err) {
      console.error('Failed to create chat:', err);
    }
  };
  
  return (
    <div className="chat-sidebar">
      <div className="chat-sidebar-header">
        <h2>Chats</h2>
        <Button 
          variant="primary" 
          onClick={handleNewChat}
          disabled={loading}
        >
          New Chat
        </Button>
      </div>
      
      <div className="chat-sidebar-content">
        {loading && chats.length === 0 ? (
          <div className="chat-sidebar-loading">
            <LoadingSpinner size="small" />
            <span>Loading chats...</span>
          </div>
        ) : error ? (
          <div className="chat-sidebar-error">
            <p>{error}</p>
          </div>
        ) : chats.length === 0 ? (
          <div className="chat-sidebar-empty">
            <p>No chats yet. Create your first chat!</p>
          </div>
        ) : (
          <ul className="chat-list">
            {chats.map((chat) => (
              <li key={chat.id} className="chat-list-item">
                <Link 
                  to={`/chat/${chat.id}`}
                  className={`chat-list-link ${parseInt(chatId || '0', 10) === chat.id ? 'active' : ''}`}
                >
                  {chat.title}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default ChatSidebar;
