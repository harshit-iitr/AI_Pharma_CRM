import React, { useState, useEffect } from 'react';

export default function ChatPanel({ activeProject }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  const getAuthHeaders = () => {
    const token = localStorage.getItem('access_token') || localStorage.getItem('auth_token');
    return {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {})
    };
  };

  useEffect(() => {
    if (activeProject) {
      fetch(`${import.meta.env.VITE_API_BASE_URL}/projects/${activeProject}/chat-messages`, {
        headers: getAuthHeaders()
      })
        .then(res => res.json())
        .then(data => setMessages(Array.isArray(data) ? data : []))
        .catch(err => {
          console.error(err);
          setMessages([]);
        });
    }
  }, [activeProject]);

  const sendMessage = () => {
    if (!input.trim()) return;
    
    // Optimistic UI update
    const newMessage = {
      id: Date.now(),
      sender_id: 1, // Current user Mock
      message: input,
      created_at: new Date().toISOString()
    };
    setMessages(prev => [...(Array.isArray(prev) ? prev : []), newMessage]);
    
    fetch(`${import.meta.env.VITE_API_BASE_URL}/chat-messages`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({
        project_name: activeProject,
        message: input,
        sender_id: 1
      })
    }).catch(err => console.error(err));
    
    setInput('');
  };

  return (
    <div className="ms-erp-chat-layout">
      <div className="ms-erp-chat-messages">
        {messages.length > 0 ? messages.map(msg => (
          <div key={msg.id} className={`ms-erp-chat-msg ${msg.sender_id === 1 ? 'sent' : 'received'}`}>
            <div className="ms-erp-chat-bubble">
              {msg.message}
            </div>
            <div className="ms-erp-chat-time">
              {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>
        )) : (
          <div className="text-center text-gray-500 mt-10">No messages yet. Start the conversation!</div>
        )}
      </div>
      <div className="ms-erp-chat-input-area">
        <input 
          type="text" 
          value={input} 
          onChange={e => setInput(e.target.value)}
          placeholder="Type a message..." 
          className="ms-erp-chat-input"
          onKeyPress={e => e.key === 'Enter' && sendMessage()}
        />
        <button onClick={sendMessage} className="ms-btn-fluent ms-btn-fluent-primary">Send</button>
      </div>
    </div>
  );
}
