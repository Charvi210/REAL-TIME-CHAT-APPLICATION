import { Server } from 'socket.io'
import { verifyUserToken } from '../auth/token.js'
import logger from '../logger.js'

/**
 * Real-time channel: clients must send their JWT (same as REST).
 * - Handshake: auth: { token: "<jwt>" }  or  Authorization: Bearer <jwt>
 */
export function attachChatSocket(httpServer, config) {
  const io = new Server(httpServer, {
    cors: {
      origin: config.clientOrigin,
      methods: ['GET', 'POST'],
    },
  })

  io.use((socket, next) => {
    const raw =
      socket.handshake.auth?.token ||
      socket.handshake.headers?.authorization?.replace(/^Bearer\s+/i, '')
    if (!raw || typeof raw !== 'string') {
      return next(new Error('Unauthorized'))
    }
    try {
      const payload = verifyUserToken(raw)
      socket.data.userId = payload.sub
      socket.data.email = payload.email
      socket.data.name = payload.name
      return next()
    } catch {
      return next(new Error('Unauthorized'))
    }
  })

  io.on('connection', (socket) => {
    const label = socket.data.name || socket.data.email || socket.data.userId
    socket.join('general')
    logger.info({ userId: socket.data.userId, name: label }, 'socket connected')

    socket.emit('chat:joined', {
      room: 'general',
      message: 'Connected to PulseChat.',
    })

    socket.broadcast.to('general').emit('chat:presence', {
      type: 'join',
      userId: socket.data.userId,
      name: label,
    })

    socket.on('chat:message', (payload) => {
      const text = typeof payload?.text === 'string' ? payload.text.trim() : ''
      if (!text) return
      const safe = text.slice(0, 2000)
      io.to('general').emit('chat:message', {
        userId: socket.data.userId,
        name: label,
        text: safe,
        at: Date.now(),
      })
    })

    socket.on('disconnect', () => {
      logger.info({ userId: socket.data.userId, name: label }, 'socket disconnected')
      socket.broadcast.to('general').emit('chat:presence', {
        type: 'leave',
        userId: socket.data.userId,
        name: label,
      })
    })
  })

  return io
}
