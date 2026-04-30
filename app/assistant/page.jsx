'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import '../globals.css';

import { ELECTION_QAS, getElectionResponse } from '../utils/electionQA';

export default function AssistantPage() {
  const [user, setUser] = useState(null);
  const [messages, setMessages] = useState([
    { type: 'bot', text: "Hello! I'm your Election Assistant. How can I help you today?" }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        // Invalid JSON
      }
    }
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (text) => {
    if (!text.trim()) return;

    // Add user message
    setMessages(prev => [...prev, { type: 'user', text }]);
    setInputValue('');
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      const response = getElectionResponse(text);
      setMessages(prev => [...prev, { type: 'bot', text: response }]);
      setIsTyping(false);
    }, 1000);
  };

  const handleSuggestionClick = (question) => {
    handleSend(question);
  };

  return (
    <main className="assistant-page-container">
      {/* Header */}
      <div className="assistant-header">
        <div className="header-left">
          <Link href="/" className="back-link">
            ← Back to Home
          </Link>
          {user && <span className="user-name-small">{user.name}</span>}
        </div>
      </div>

      {/* Full Screen Assistant Chat */}
      <div className="assistant-content">
        <div className="assistant-wrapper">
          <h1 className="assistant-title">Election Assistant</h1>
          <p className="assistant-subtitle">Ask me any questions about voting, registration, or the election process</p>

          <div className="assistant-chat-full">
            <div className="chat-window-full glass-panel">
              <div className="chat-messages-full">
                {messages.map((msg, idx) => (
                  <div key={idx} className={`message-wrapper-full ${msg.type}`}>
                    <div className="message-full">
                      {msg.text}
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="message-wrapper-full bot">
                    <div className="message-full typing-indicator">
                      <span></span><span></span><span></span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              <div className="chat-suggestions-full">
                <p className="suggestions-title">Suggested Questions:</p>
                <div className="suggestions-list-full">
                  {ELECTION_QAS.slice(0, 4).map((qa, idx) => (
                    <button
                      key={idx}
                      className="suggestion-btn-full btn-outline"
                      onClick={() => handleSuggestionClick(qa.q)}
                    >
                      {qa.q}
                    </button>
                  ))}
                </div>
              </div>

              <div className="chat-input-area-full">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend(inputValue)}
                  placeholder="Type your question..."
                  className="chat-input-full"
                />
                <button
                  className="send-btn-full"
                  onClick={() => handleSend(inputValue)}
                  disabled={!inputValue.trim()}
                >
                  ➤
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
