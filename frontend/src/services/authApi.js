/**
 * Sign-up and sign-in for PulseChat.
 *
 * - If you set VITE_API_URL in .env, requests go to your real API:
 *     POST /auth/register   { email, password, name? }
 *     POST /auth/login      { email, password }
 *   The response must include a JSON field `token` (your JWT).
 *
 * - If VITE_API_URL is not set, we use a short demo flow on your machine only.
 *   It still saves a token so the rest of the app behaves the same.
 */

const STORAGE_KEY = 'chat_token'

const ONE_WEEK_SECONDS = 7 * 24 * 60 * 60

/** API root from env, without a trailing slash, or empty string if not configured. */
function apiOrigin() {
  const raw = import.meta.env.VITE_API_URL
  if (typeof raw !== 'string' || !raw.trim()) return ''
  return raw.replace(/\/$/, '')
}

function toBase64Url(value) {
  const json = typeof value === 'string' ? value : JSON.stringify(value)
  return btoa(unescape(encodeURIComponent(json)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '')
}

/**
 * Builds a token string that looks like a JWT so the app can read name and email.
 * Only for local demo — a real server should sign tokens.
 */
export function createDemoToken({ userId, email, name }) {
  const header = toBase64Url({ alg: 'HS256', typ: 'JWT' })
  const nowSec = Math.floor(Date.now() / 1000)
  const payload = toBase64Url({
    sub: String(userId),
    email,
    name: name || email.split('@')[0],
    iat: nowSec,
    exp: nowSec + ONE_WEEK_SECONDS,
  })
  return `${header}.${payload}.demo`
}

let demoUserCount = 0

function pause(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

async function demoRegister({ email, password, name }) {
  await pause(350)
  const trimmedEmail = email?.trim()
  if (!trimmedEmail || !password || password.length < 6) {
    throw new Error('Please enter an email and a password with at least 6 characters.')
  }
  demoUserCount += 1
  const user = {
    id: `user_${demoUserCount}`,
    email: trimmedEmail.toLowerCase(),
    name: name?.trim() || trimmedEmail.split('@')[0],
  }
  const token = createDemoToken({
    userId: user.id,
    email: user.email,
    name: user.name,
  })
  return { token, user }
}

async function demoLogin({ email, password }) {
  await pause(350)
  const trimmedEmail = email?.trim()
  if (!trimmedEmail || !password) {
    throw new Error('Please enter your email and password.')
  }
  const user = {
    id: 'demo_user',
    email: trimmedEmail.toLowerCase(),
    name: trimmedEmail.split('@')[0],
  }
  const token = createDemoToken({
    userId: user.id,
    email: user.email,
    name: user.name,
  })
  return { token, user }
}

async function postAuth(path, body) {
  const origin = apiOrigin()
  const response = await fetch(`${origin}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    const message = data.message || data.error || `Something went wrong (${response.status})`
    throw new Error(message)
  }
  if (!data.token) {
    throw new Error('The server did not return a token.')
  }
  return data
}

export function getStoredToken() {
  return localStorage.getItem(STORAGE_KEY)
}

export function setStoredToken(token) {
  if (token) {
    localStorage.setItem(STORAGE_KEY, token)
  } else {
    localStorage.removeItem(STORAGE_KEY)
  }
}

export async function register({ email, password, name }) {
  if (!apiOrigin()) {
    const result = await demoRegister({ email, password, name })
    setStoredToken(result.token)
    return result
  }

  const data = await postAuth('/auth/register', { email, password, name })
  setStoredToken(data.token)
  return { token: data.token, user: data.user }
}

export async function login({ email, password }) {
  if (!apiOrigin()) {
    const result = await demoLogin({ email, password })
    setStoredToken(result.token)
    return result
  }

  const data = await postAuth('/auth/login', { email, password })
  setStoredToken(data.token)
  return { token: data.token, user: data.user }
}

export function logout() {
  setStoredToken(null)
}
