import http from 'http'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { rateLimit } from 'express-rate-limit'
import pinoHttp from 'pino-http'
import logger from './logger.js'
import { config } from './config.js'
import { authRouter } from './routes/auth.js'
import { attachChatSocket } from './socket/chat.js'

const app = express()

// Security headers
app.use(helmet())
app.use(pinoHttp({ logger }))

app.use(
  cors({
    origin: config.clientOrigin,
    credentials: true,
  }),
)
app.use(express.json())

// Rate limit: 20 auth requests per 15 min per IP
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: { message: 'Too many requests, please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
})

app.get('/health', (_req, res) => {
  res.json({ ok: true, service: 'pulsechat-api' })
})

app.use('/auth', authLimiter, authRouter)

// Global error handler
app.use((err, _req, res, _next) => {
  logger.error(err)
  res.status(500).json({ message: 'Internal server error.' })
})

const httpServer = http.createServer(app)
attachChatSocket(httpServer, config)

httpServer.listen(config.port, () => {
  logger.info(`API + Socket.IO  http://localhost:${config.port}`)
  logger.info(`REST: POST /auth/register  POST /auth/login  GET /health`)
})
