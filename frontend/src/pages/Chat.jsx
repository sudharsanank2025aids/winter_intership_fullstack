import { useEffect, useState } from 'react';
import socket from '../socket.js';
import useAuth from '../context/useAuth.js';

const Chat = () => {
  const { user } = useAuth();
  const userId = user.id;
  const [receiverId, setReceiverId] = useState('');
  const [privateContent, setPrivateContent] = useState('');
  const [publicContent, setPublicContent] = useState('');
  const [messages, setMessages] = useState([]);
  const [publicMessages, setPublicMessages] = useState([]);
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState('');
  const [copyStatus, setCopyStatus] = useState('');

  useEffect(() => {
    const handleConnect = () => {
      setConnected(true);
      setError('');
    };
    const handleDisconnect = () => setConnected(false);
    const handleConnectError = () => {
      setConnected(false);
      setError('Unable to connect to chat. Please sign in again or check the server.');
    };
    const handleReceiveMessage = (message) => {
      setMessages((currentMessages) => [...currentMessages, message]);
    };
    const handleReceivePublicMessage = (message) => {
      setPublicMessages((currentMessages) => [...currentMessages, message]);
    };

    socket.on('connect', handleConnect);
    socket.on('disconnect', handleDisconnect);
    socket.on('connect_error', handleConnectError);
    socket.on('receive_message', handleReceiveMessage);
    socket.on('receive_public_message', handleReceivePublicMessage);
    socket.connect();

    return () => {
      socket.off('connect', handleConnect);
      socket.off('disconnect', handleDisconnect);
      socket.off('connect_error', handleConnectError);
      socket.off('receive_message', handleReceiveMessage);
      socket.off('receive_public_message', handleReceivePublicMessage);
      socket.disconnect();
    };
  }, [userId]);

  const sendPrivateMessage = (event) => {
    event.preventDefault();
    const content = privateContent.trim();
    const targetId = receiverId.trim();
    if (!content || !targetId || !connected) {
      return;
    }

    socket.emit('send_message', { receiverId: targetId, content }, (response) => {
      if (!response?.success) {
        setError(response?.message || 'The message could not be sent.');
        return;
      }

      setMessages((currentMessages) => [...currentMessages, response.message]);
      setPrivateContent('');
      setError('');
    });
  };

  const sendPublicMessage = (event) => {
    event.preventDefault();
    const content = publicContent.trim();
    if (!content || !connected) {
      return;
    }

    socket.emit('send_public_message', content, (response) => {
      if (!response?.success) {
        setError(response?.message || 'The message could not be sent.');
        return;
      }

      setPublicMessages((currentMessages) => [...currentMessages, response.message]);
      setPublicContent('');
      setError('');
    });
  };

  const copyUserId = async () => {
    try {
      await window.navigator.clipboard.writeText(userId);
      setCopyStatus('User ID copied.');
    } catch {
      setCopyStatus('Could not copy automatically. Select and copy the ID above.');
    }
  };

  return (
    <main className="chat-page">
      <header className="chat-heading">
        <p className="chat-eyebrow">Real-time communication</p>
        <h1>Socket Chat</h1>
        <p>Send a direct message or broadcast to everyone connected.</p>
      </header>

      <section className="chat-identity" aria-label="Your chat identity">
        <div>
          <span className={`connection-indicator${connected ? ' is-connected' : ''}`} />
          <span role="status">{connected ? 'Connected' : 'Connecting...'}</span>
        </div>
        <div className="chat-user-id">
          <span>Your account ID: <code>{userId}</code></span>
          <button type="button" className="chat-copy-button" onClick={copyUserId}>
            Copy ID
          </button>
        </div>
        <p className="chat-copy-status" role="status">{copyStatus}</p>
      </section>

      {error && <p className="chat-error" role="alert">{error}</p>}

      <section className="chat-card">
        <div className="chat-card-heading">
          <div>
            <p className="chat-eyebrow">Public room</p>
            <h2>Socket Message Demo</h2>
          </div>
          <span className="chat-caption">Broadcast to connected clients</span>
        </div>

        <div className="chat-message-list chat-message-list--public" aria-live="polite">
          {publicMessages.length === 0 ? (
            <p className="chat-empty-state">No public messages yet. Send one to start the conversation.</p>
          ) : (
            publicMessages.map((message) => (
              <article className="chat-message chat-message--public" key={message._id}>
                <p>{message.content}</p>
                <span>{message.senderId === userId ? 'You' : message.senderId}</span>
              </article>
            ))
          )}
        </div>

        <form className="chat-compose" onSubmit={sendPublicMessage}>
          <label className="visually-hidden" htmlFor="public-message">Public message</label>
          <input
            id="public-message"
            maxLength={2000}
            onChange={(event) => setPublicContent(event.target.value)}
            placeholder="Type a message for everyone..."
            value={publicContent}
          />
          <button type="submit" disabled={!connected || !publicContent.trim()}>
            Send message
          </button>
        </form>
      </section>

      <section className="chat-card">
        <div className="chat-card-heading">
          <div>
            <p className="chat-eyebrow">Private conversation</p>
            <h2>One-to-One Chat</h2>
          </div>
          <span className="chat-caption">Share your account ID with another connected user</span>
        </div>

        <label className="chat-field">
          <span>Receiver user ID</span>
          <input
            autoComplete="off"
            onChange={(event) => setReceiverId(event.target.value)}
            placeholder="Enter receiver user ID"
            value={receiverId}
          />
        </label>

        <div className="chat-message-list" aria-live="polite">
          {messages.length === 0 ? (
            <p className="chat-empty-state">Messages for this session will appear here.</p>
          ) : (
            messages.map((message) => (
              <article
                className={`chat-message${message.senderId === userId ? ' chat-message--sent' : ''}`}
                key={message._id}
              >
                <p>{message.content}</p>
                <span>{message.senderId === userId ? 'You' : message.senderId}</span>
              </article>
            ))
          )}
        </div>

        <form className="chat-compose" onSubmit={sendPrivateMessage}>
          <label className="visually-hidden" htmlFor="private-message">Private message</label>
          <input
            id="private-message"
            maxLength={2000}
            onChange={(event) => setPrivateContent(event.target.value)}
            placeholder="Type your message..."
            value={privateContent}
          />
          <button
            type="submit"
            disabled={!connected || !receiverId.trim() || !privateContent.trim()}
          >
            Send
          </button>
        </form>
      </section>

      <p className="chat-disclaimer">
        Direct messages are delivered to online users. Messages are temporary and not saved.
      </p>
    </main>
  );
};

export default Chat;
