import { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import './App.css';

const socket = io('http://localhost:3001');

function App() {
  const [username, setUsername] = useState('');
  const [isJoined, setIsJoined] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    socket.on('receive_message', (data) => {
      setMessages((prev) => [...prev, data]);
    });

    return () => {
      socket.off('receive_message');
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (e) => {
    e.preventDefault();
    if (message.trim() !== '') {
      socket.emit('send_message', { user: username, text: message });
      setMessage('');
    }
  };

  return (
    <div className="chat-container">
      {!isJoined ? (
        <div className="join-card">
          <h2>💬 Join Live Chat</h2>
          <input 
            type="text" 
            placeholder="Enter your nickname..." 
            value={username} 
            onChange={(e) => setUsername(e.target.value)}
          />
          <button 
            className="join-btn"
            onClick={() => username.trim() && setIsJoined(true)}
          >
            Start Chatting
          </button>
        </div>
      ) : (
        <div className="chat-card">
          <div className="chat-header">
            <h2>Live Room</h2>
            <span>● Online ({username})</span>
          </div>

          <div className="messages-box">
            {messages.map((msg, index) => {
              const isMe = msg.user === username;
              return (
                <div 
                  key={index} 
                  className={`message-bubble ${isMe ? 'outgoing' : 'incoming'}`}
                >
                  <div className="msg-user">{isMe ? 'You' : msg.user}</div>
                  <div>{msg.text}</div>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={sendMessage} className="chat-input">
            <input 
              type="text" 
              placeholder="Type a message..." 
              value={message} 
              onChange={(e) => setMessage(e.target.value)}
            />
            <button type="submit" className="send-btn">Send</button>
          </form>
        </div>
      )}
    </div>
  );
}

export default App;