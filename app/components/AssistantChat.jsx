"use client";

import React, { useState, useRef, useEffect } from 'react';
import './AssistantChat.css';

import { ELECTION_QAS, getElectionResponse } from '../utils/electionQA';

export default function AssistantChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { type: 'bot', text: "Hello! I'm your Election Assistant. How can I help you today?" }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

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
    <div className={`chat-container ${isOpen ? 'open' : ''}`}>
      {/* Chat Bubble Toggle */}
      <button 
        className="chat-toggle btn-primary pulse-effect"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle election assistant"
      >
        {isOpen ? '✕' : '💬'}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="chat-window glass-panel animate-fade-in">
          <div className="chat-header">
            <h3>Election Assistant</h3>
            <span className="online-indicator"></span>
          </div>
          
          <div className="chat-messages">
            {messages.map((msg, idx) => (
              <div key={idx} className={`message-wrapper ${msg.type}`}>
                <div className="message">
                  {msg.text}
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="message-wrapper bot">
                <div className="message typing-indicator">
                  <span></span><span></span><span></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="chat-suggestions">
            <p className="suggestions-title">Suggested Questions:</p>
            <div className="suggestions-list">
              {ELECTION_QAS.slice(0, 4).map((qa, idx) => (
                <button 
                  key={idx} 
                  className="suggestion-btn btn-outline"
                  onClick={() => handleSuggestionClick(qa.q)}
                >
                  {qa.q}
                </button>
              ))}
            </div>
          </div>

          <div className="chat-input-area">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend(inputValue)}
              placeholder="Type your question..."
              className="chat-input"
            />
            <button 
              className="send-btn" 
              onClick={() => handleSend(inputValue)}
              disabled={!inputValue.trim()}
            >
              ➤
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
