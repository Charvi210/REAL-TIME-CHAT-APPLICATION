import { useState, useEffect, useRef } from 'react'
import { useAuth } from '../hooks/useAuth'
import { useSocket } from '../hooks/useSocket'
import Navbar from '../components/Navbar'
import './AppHome.css'

export default function AppHome() {
  const { user, token } = useAuth()
  const { connected, messages, presence, sendMessage } = useSocket(token)
  const [input, setInput] = useState('')
  const bottomRef = useRef(null)

  // auto-scroll to latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  function handleSend(e) {
    e.preventDefault()
    const text = input.trim()
    if (!text) return
    sendMessage(text)
    setInput('')
  }

  return (
    <div className="page chat-page">
      <Navbar />
      <div className="chat-layout">
        {/* Sidebar */}
        <aside className="chat-sidebar">
          <div className="chat-sidebar__header">
            <span className="chat-room-name"># general</span>
            <span className={`chat-status ${connected ? 'online' : 'offline'}`}>
              {connected ? 'live' : 'connecting…'}
            </span>
          </div>
          <div className="chat-sidebar__section">Online</div>
          <ul className="chat-presence">
            <li className="chat-presence__item me">{user?.name || user?.email} (you)</li>
            {presence.map((name) => (
              <li key={name} className="chat-presence__item">{name}</li>
            ))}
          </ul>
        </aside>

        {/* Main chat */}
        <main className="chat-main">
          <div className="chat-messages">
            {messages.map((msg, i) =>
              msg.type === 'system' ? (
                <div key={i} className="chat-msg chat-msg--system">{msg.text}</div>
              ) : (
                <div
                  key={i}
                  className={`chat-msg ${msg.userId === user?.id ? 'chat-msg--mine' : ''}`}
                >
                  <span className="chat-msg__name">
                    {msg.userId === user?.id ? 'You' : msg.name}
                  </span>
                  <span className="chat-msg__bubble">{msg.text}</span>
                  <span className="chat-msg__time">
                    {new Date(msg.at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              ),
            )}
            <div ref={bottomRef} />
          </div>

          <form className="chat-input-bar" onSubmit={handleSend}>
            <input
              className="chat-input"
              type="text"
              placeholder={connected ? 'Message #general…' : 'Connecting…'}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={!connected}
              maxLength={2000}
              autoFocus
            />
            <button className="chat-send-btn" type="submit" disabled={!connected || !input.trim()}>
              Send
            </button>
          </form>
        </main>
      </div>
    </div>
  )
}
