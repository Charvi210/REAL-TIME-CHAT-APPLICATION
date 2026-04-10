import { useCallback, useMemo, useState, useEffect } from 'react'
import { jwtDecode } from 'jwt-decode'
import { AuthContext } from './auth-context'
import * as authApi from '../services/authApi'

/** Reads id, email, and name from the JWT. Returns null if the token is missing or expired. */
function userFromToken(token) {
  if (!token) return null
  try {
    const payload = jwtDecode(token)
    const expiresAtSec = payload.exp
    const nowSec = Date.now() / 1000
    if (expiresAtSec != null && nowSec >= expiresAtSec) {
      return null
    }
    return {
      id: payload.sub,
      email: payload.email,
      name: payload.name || payload.email?.split('@')[0],
    }
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => authApi.getStoredToken())
  const [user, setUser] = useState(() => userFromToken(authApi.getStoredToken()))

  useEffect(() => {
    setUser(userFromToken(token))
  }, [token])

  const login = useCallback(async ({ email, password }) => {
    const result = await authApi.login({ email, password })
    setToken(result.token)
    setUser(result.user ?? userFromToken(result.token))
    return result
  }, [])

  const register = useCallback(async ({ email, password, name }) => {
    const result = await authApi.register({ email, password, name })
    setToken(result.token)
    setUser(result.user ?? userFromToken(result.token))
    return result
  }, [])

  const logout = useCallback(() => {
    authApi.logout()
    setToken(null)
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({
      token,
      user,
      isAuthenticated: Boolean(token && user),
      login,
      register,
      logout,
    }),
    [token, user, login, register, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
