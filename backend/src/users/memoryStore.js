import { randomUUID } from 'crypto'
import bcrypt from 'bcryptjs'

/** Simple in-memory user store (good for development). Replace with a database later. */
const usersByEmail = new Map()

export async function createUser({ email, password, name }) {
  const key = email.trim().toLowerCase()
  if (usersByEmail.has(key)) {
    return { ok: false, error: 'An account with this email already exists.' }
  }
  const passwordHash = await bcrypt.hash(password, 10)
  const user = {
    id: randomUUID(),
    email: key,
    name: (name && name.trim()) || key.split('@')[0],
    passwordHash,
  }
  usersByEmail.set(key, user)
  return { ok: true, user: publicUser(user) }
}

export async function verifyUser({ email, password }) {
  const key = email.trim().toLowerCase()
  const user = usersByEmail.get(key)
  if (!user) {
    return { ok: false, error: 'Invalid email or password.' }
  }
  const match = await bcrypt.compare(password, user.passwordHash)
  if (!match) {
    return { ok: false, error: 'Invalid email or password.' }
  }
  return { ok: true, user: publicUser(user) }
}

function publicUser(user) {
  return { id: user.id, email: user.email, name: user.name }
}
