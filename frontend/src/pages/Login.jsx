import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import Navbar from '../components/Navbar'
import './AuthPages.css'

export default function Login() {
  const { login, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const redirectTo = location.state?.from || '/app'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [isSending, setIsSending] = useState(false)

  useEffect(() => {
    if (isAuthenticated) {
      navigate(redirectTo, { replace: true })
    }
  }, [isAuthenticated, navigate, redirectTo])

  if (isAuthenticated) {
    return null
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setErrorMessage('')
    setIsSending(true)
    try {
      await login({ email, password })
      navigate(redirectTo, { replace: true })
    } catch (error) {
      setErrorMessage(error.message || 'Could not sign you in. Try again.')
    } finally {
      setIsSending(false)
    }
  }

  return (
    <div className="page auth-page">
      <Navbar />
      <main className="auth-page__main">
        <div className="auth-card">
          <h1 className="auth-card__title">Sign in</h1>
          <p className="auth-card__hint">
            Demo mode: you can sign in without a server. When you add a backend, set{' '}
            <code>VITE_API_URL</code> in <code>.env</code>.
          </p>

          <form className="auth-form" onSubmit={handleSubmit}>
            {errorMessage ? (
              <div className="auth-form__error" role="alert">
                {errorMessage}
              </div>
            ) : null}

            <label className="auth-form__field">
              <span>Email</span>
              <input
                type="email"
                name="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </label>

            <label className="auth-form__field">
              <span>Password</span>
              <input
                type="password"
                name="password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </label>

            <button type="submit" className="btn btn--primary btn--block" disabled={isSending}>
              {isSending ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          <p className="auth-card__footer">
            New here? <Link to="/signup">Create an account</Link>
          </p>
        </div>
      </main>
    </div>
  )
}
