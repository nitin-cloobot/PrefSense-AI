/**
 * Message list component for displaying chat messages
 */
import { useRef, useEffect } from 'react';
import { Message } from '../../types/chat';
import MessageBubble from './MessageBubble';
import '@styles/components/MessageList.css';
import LoadingSpinner from '@components/common/LoadingSpinner';

interface MessageListProps {
  messages: Message[];
  loading?: boolean;
}

const MessageList = ({ messages, loading = false }: MessageListProps) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);
  
  return (
    <div className="message-list">
      {messages.length === 0 ? (
        <div className="message-list-empty">
          <p>No messages yet. Start a conversation!</p>
        </div>
      ) : (
        <>
          {messages.map((message) => (
            <MessageBubble 
              key={message.id} 
              message={message} 
            />
          ))}
        </>
      )}
      
      {loading && (
        <div className="message-list-loading">
          <LoadingSpinner />
          <span>AI is thinking...</span>
        </div>
      )}
      
      <div ref={messagesEndRef} />
    </div>
  );
};

export default MessageList;
