import React, { useEffect, useRef } from 'react';
import MessageItem from './MessageItem';
import ChatInput from './ChatInput';

const ChatWindow = ({
  messages,
  onSendMessage,
  onClose,
  isLoading,
  isExpanded,
  onToggleExpand,
}) => {
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  return (
    <div className={`chatbot-window ${isExpanded ? 'expanded' : ''}`}>
      <div className="chatbot-header">
        <div>
          <h3>Chatboat</h3>
        </div>
        <div className="chatbot-controls">
          <button
            className={`expand-button ${isExpanded ? 'expanded' : ''}`}
            onClick={onToggleExpand}
            aria-label={isExpanded ? 'Minimize chat' : 'Expand chat'}
            type="button"
          >
            {isExpanded ? '–' : '□'}
          </button>
          <button className="close-button" onClick={onClose} type="button" aria-label="Close chat">
            ×
          </button>
        </div>
      </div>

      <div className="chatbot-messages">
        {messages.map((message) => (
          <MessageItem key={message.id} message={message} />
        ))}

        {isLoading && (
          <div className="message-item bot">
            <div className="message-content loading">
              <span className="dot"></span>
              <span className="dot"></span>
              <span className="dot"></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <ChatInput onSendMessage={onSendMessage} isLoading={isLoading} />
    </div>
  );
};

export default ChatWindow;
