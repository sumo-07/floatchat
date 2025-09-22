import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import ChatPanel from './components/ChatPanel';
import VizWorkspace from './components/VizWorkspace';
import { mockApiResponse } from './mockApi'; // We'll create this file next

function App() {
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: "Welcome to FloatChat! Ask me anything about ARGO ocean data.",
    },
  ]);
  const [vizData, setVizData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = (text) => {
    // Add user message to chat
    setMessages(prev => [...prev, { sender: 'user', text }]);
    setIsLoading(true);
    setVizData(null); // Clear previous visualizations

    // --- MOCK BACKEND CALL ---
    // In a real app, you would make a fetch() call to your FastAPI backend here.
    console.log('Sending to backend:', text);
    setTimeout(() => {
      const response = mockApiResponse(text); // Get mock data
      setMessages(prev => [...prev, { sender: 'ai', text: response.summary }]);
      setVizData(response.visualizations);
      setIsLoading(false);
    }, 2000); // Simulate network delay
  };

  return (
    <div className="App">
      <Header />
      <main className="main-content">
        <ChatPanel
          messages={messages}
          onSendMessage={handleSendMessage}
        />
        <VizWorkspace data={vizData} isLoading={isLoading} />
      </main>
    </div>
  );
}

export default App;