"use client";

import React, { useState } from 'react';

const ChatInput = ({ onSendMessage, isLoading }) => {
  const [input, setInput] = useState('');

  const submit = () => {
    const value = input.trim();
    if (!value || isLoading) return;
    onSendMessage(value);
    setInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    submit();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  return (
    <form className="chatbot-input" onSubmit={handleSubmit}>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Ask about case law ..."
        aria-label="Message"
        disabled={isLoading}
      />
      <button type="submit" aria-label="Send" disabled={isLoading || !input.trim()}>
        Send
      </button>
    </form>
  );
};

export default ChatInput;
