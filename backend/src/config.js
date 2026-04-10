import 'dotenv/config'

function require_env(key, fallback) {
  const value = process.env[key]
  if (value && value.trim()) return value.trim()
  if (fallback !== undefined) return fallback
  throw new Error(`Missing required environment variable: ${key}`)
}

const isProd = process.env.NODE_ENV === 'production'

const jwtSecret = process.env.JWT_SECRET || 'dev-only-change-me'

// Hard block weak secret in production
if (isProd && jwtSecret === 'dev-only-change-me') {
  throw new Error('JWT_SECRET must be set to a strong secret in production.')
}

// Warn in dev if still using default
if (!isProd && jwtSecret === 'dev-only-change-me') {
  console.warn('[config] WARNING: Using default JWT_SECRET. Set a real value before deploying.')
}

const port = Number(process.env.PORT) || 3000
const clientOrigin = process.env.CLIENT_ORIGIN || 'http://localhost:5173'

// In production, CLIENT_ORIGIN must be explicitly set
if (isProd && clientOrigin === 'http://localhost:5173') {
  throw new Error('CLIENT_ORIGIN must be set to your frontend URL in production.')
}

export const config = {
  port,
  jwtSecret,
  clientOrigin,
  isProd,
  logLevel: process.env.LOG_LEVEL || (isProd ? 'info' : 'debug'),
}
