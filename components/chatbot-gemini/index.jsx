"use client";

import React, { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import useGeminiAPI from './hooks/useGeminiAPI';
import ChatIcon from './components/ChatIcon';
import './styles/chatbot.css';

const ChatWindow = lazy(() => import('./components/ChatWindow'));

const WELCOME_MESSAGE = {
  id: 'welcome-message',
  text:
    'Namaste. I am your iTaxEasy E-Library AI Assistant. Ask me about case law search...',
  sender: 'bot',
};

const CHAT_CONTEXT = `Trusted product scope: iTaxEasy E-Library supports legal research, case law discovery, GST guidance, ITR guidance, invoice related help, compliance support, and document assistance. Give practical user-friendly answers. Do not invent unavailable database records.`;

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const chatRef = useRef(null);
  const { sendMessageToGemini, loading } = useGeminiAPI();

  const historyForApi = useMemo(() => {
    return messages
      .filter((message) => message.id !== 'welcome-message')
      .map((message) => ({
        sender: message.sender,
        text: message.text,
      }));
  }, [messages]);

  const toggleChat = () => {
    setIsOpen((prev) => {
      if (prev) {
        setIsExpanded(false);
      }
      return !prev;
    });
  };

  const toggleExpand = () => {
    setIsExpanded((prev) => !prev);
  };

  const handleSendMessage = async (message) => {
    const trimmed = message.trim();
    if (!trimmed) return;

    const userMessage = {
      id: `user-${Date.now()}`,
      text: trimmed,
      sender: 'user',
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);

    try {
      const reply = await sendMessageToGemini(
        trimmed,
        updatedMessages
          .filter((item) => item.id !== 'welcome-message')
          .map((item) => ({ sender: item.sender, text: item.text })),
        CHAT_CONTEXT
      );

      const botMessage = {
        id: `bot-${Date.now()}`,
        text: reply,
        sender: 'bot',
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      const botMessage = {
        id: `bot-error-${Date.now()}`,
        text: 'Sorry, live chat is not available right now. Please check the Gemini API key and /api/chat route.',
        sender: 'bot',
      };
      setMessages((prev) => [...prev, botMessage]);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (chatRef.current && !chatRef.current.contains(event.target)) {
        setIsOpen(false);
        setIsExpanded(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={`chatbot-container ${isExpanded ? 'expanded' : ''}`} ref={chatRef}>
      {isOpen && (
        <Suspense fallback={null}>
          <ChatWindow
            messages={messages}
            onSendMessage={handleSendMessage}
            onClose={toggleChat}
            isLoading={loading}
            isExpanded={isExpanded}
            onToggleExpand={toggleExpand}
          />
        </Suspense>
      )}
      {!isExpanded && <ChatIcon onClick={toggleChat} isOpen={isOpen} />}
    </div>
  );
};

export default Chatbot;
