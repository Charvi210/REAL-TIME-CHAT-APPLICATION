import { randomUUID } from 'crypto'
import bcrypt from 'bcryptjs'
import db from '../db/database.js'

const insertUser = db.prepare(`
  INSERT INTO users (id, email, name, password_hash)
  VALUES (@id, @email, @name, @passwordHash)
`)

const findByEmail = db.prepare(`
  SELECT * FROM users WHERE email = ?
`)

export async function createUser({ email, password, name }) {
  const key = email.trim().toLowerCase()

  const existing = findByEmail.get(key)
  if (existing) {
    return { ok: false, error: 'An account with this email already exists.' }
  }

  const passwordHash = await bcrypt.hash(password, 10)
  const user = {
    id: randomUUID(),
    email: key,
    name: (name && name.trim()) || key.split('@')[0],
    passwordHash,
  }

  insertUser.run(user)
  return { ok: true, user: publicUser(user) }
}

export async function verifyUser({ email, password }) {
  const key = email.trim().toLowerCase()
  const user = findByEmail.get(key)

  if (!user) {
    return { ok: false, error: 'Invalid email or password.' }
  }

  const match = await bcrypt.compare(password, user.password_hash)
  if (!match) {
    return { ok: false, error: 'Invalid email or password.' }
  }

  return { ok: true, user: publicUser(user) }
}

function publicUser(user) {
  return { id: user.id, email: user.email, name: user.name }
}
