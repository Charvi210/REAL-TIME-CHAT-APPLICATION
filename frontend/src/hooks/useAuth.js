import { useContext } from 'react'
import { AuthContext } from '../context/auth-context'

/**
 * Returns the current user, auth helpers, and whether someone is logged in.
 * Must be used under <AuthProvider> (see main.jsx).
 */
export function useAuth() {
  const value = useContext(AuthContext)
  if (!value) {
    throw new Error('useAuth must be used inside AuthProvider.')
  }
  return value
}
