import React, { useState, useEffect, useRef } from 'react';
import './ChatPanel.css';

function ChatPanel({ messages, onSendMessage }) {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  const handlePromptClick = (prompt) => {
    setInput(prompt);
    onSendMessage(prompt);
  };

  const examplePrompts = [
    "Show sea temperature near Australia",
    "Compare salinity and pressure at 500m depth",
  ];

  return (
    <aside className="chat-panel">
      <div className="message-list">
        {messages.map((msg, index) => (
          <div key={index} className={`message ${msg.sender}`}>
            {msg.text}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="example-prompts">
        {messages.length <= 1 && examplePrompts.map(prompt => (
          <button key={prompt} onClick={() => handlePromptClick(prompt)}>
            {prompt}
          </button>
        ))}
      </div>

      <form className="query-input" onSubmit={handleSubmit}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a question in plain language..."
        />
        <button type="submit">➤</button>
      </form>
    </aside>
  );
}

export default ChatPanel;