import jwt from 'jsonwebtoken'
import { config } from '../config.js'

const WEEK_SECONDS = 7 * 24 * 60 * 60

/** Create a JWT the React app can decode (sub, email, name). */
export function signUserToken(user) {
  return jwt.sign(
    {
      sub: user.id,
      email: user.email,
      name: user.name,
    },
    config.jwtSecret,
    { expiresIn: WEEK_SECONDS },
  )
}

export function verifyUserToken(token) {
  return jwt.verify(token, config.jwtSecret)
}
