import { useEffect, useRef, useState } from 'react'
import { io } from 'socket.io-client'

const SOCKET_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

export function useSocket(token) {
  const socketRef = useRef(null)
  const [connected, setConnected] = useState(false)
  const [messages, setMessages] = useState([])
  const [presence, setPresence] = useState([]) // online users

  useEffect(() => {
    if (!token) return

    const socket = io(SOCKET_URL, {
      auth: { token },
      reconnectionAttempts: 5,
    })
    socketRef.current = socket

    socket.on('connect', () => setConnected(true))
    socket.on('disconnect', () => setConnected(false))

    socket.on('chat:joined', ({ message }) => {
      setMessages((prev) => [...prev, { type: 'system', text: message, at: Date.now() }])
    })

    socket.on('chat:message', (msg) => {
      setMessages((prev) => [...prev, { type: 'message', ...msg }])
    })

    socket.on('chat:presence', ({ type, name }) => {
      const text = type === 'join' ? `${name} joined` : `${name} left`
      setMessages((prev) => [...prev, { type: 'system', text, at: Date.now() }])
      setPresence((prev) =>
        type === 'join' ? [...prev, name] : prev.filter((n) => n !== name),
      )
    })

    return () => {
      socket.disconnect()
      socketRef.current = null
      setConnected(false)
      setMessages([])
      setPresence([])
    }
  }, [token])

  function sendMessage(text) {
    socketRef.current?.emit('chat:message', { text })
  }

  return { connected, messages, presence, sendMessage }
}
