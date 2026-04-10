import { Router } from 'express'
import { createUser, verifyUser } from '../users/userStore.js'
import { signUserToken } from '../auth/token.js'

export const authRouter = Router()

authRouter.post('/register', async (req, res, next) => {
  try {
    const email = req.body?.email
    const password = req.body?.password
    const name = req.body?.name

    if (!email || typeof email !== 'string' || !email.trim()) {
      return res.status(400).json({ message: 'Email is required.' })
    }
    if (!password || typeof password !== 'string' || password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters.' })
    }

    const result = await createUser({ email, password, name })
    if (!result.ok) {
      return res.status(409).json({ message: result.error })
    }

    const token = signUserToken(result.user)
    return res.status(201).json({ token, user: result.user })
  } catch (err) {
    next(err)
  }
})

authRouter.post('/login', async (req, res, next) => {
  try {
    const email = req.body?.email
    const password = req.body?.password

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' })
    }

    const result = await verifyUser({ email, password })
    if (!result.ok) {
      return res.status(401).json({ message: result.error })
    }

    const token = signUserToken(result.user)
    return res.json({ token, user: result.user })
  } catch (err) {
    next(err)
  }
})
