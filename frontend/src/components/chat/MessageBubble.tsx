/**
 * Message bubble component for displaying individual messages
 */
import ReactMarkdown from 'react-markdown';
import { Message } from '../../types/chat';
import '@styles/components/MessageBubble.css';

interface MessageBubbleProps {
  message: Message;
}

const MessageBubble = ({ message }: MessageBubbleProps) => {
  const isUser = message.role === 'user';
  const formattedTime = new Date(message.timestamp).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit'
  });
  
  const bubbleClasses = [
    'message-bubble',
    isUser ? 'message-user' : 'message-assistant'
  ].join(' ');
  
  return (
    <div className={`message-container ${isUser ? 'message-container-user' : ''}`}>
      <div className={bubbleClasses}>
        {isUser ? (
          <div className="message-content">{message.content}</div>
        ) : (
          <div className="message-content markdown-content">
            <ReactMarkdown>{message.content}</ReactMarkdown>
          </div>
        )}
        <div className="message-timestamp">{formattedTime}</div>
      </div>
    </div>
  );
};

export default MessageBubble;
