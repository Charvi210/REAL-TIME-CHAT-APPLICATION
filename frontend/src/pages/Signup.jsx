import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import Navbar from '../components/Navbar'
import './AuthPages.css'

export default function Signup() {
  const { register, logout, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  const [displayName, setDisplayName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [isSending, setIsSending] = useState(false)

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/app', { replace: true })
    }
  }, [isAuthenticated, navigate])

  if (isAuthenticated) {
    return null
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setErrorMessage('')
    setIsSending(true)
    try {
      await register({ email, password, name: displayName })
      // Log out immediately after registration
      logout()
      navigate('/login', { replace: true })
    } catch (error) {
      setErrorMessage(error.message || 'Could not create your account. Try again.')
    } finally {
      setIsSending(false)
    }
  }

  return (
    <div className="page auth-page">
      <Navbar />
      <main className="auth-page__main">
        <div className="auth-card">
          <h1 className="auth-card__title">Create account</h1>
          <p className="auth-card__hint">Pick a password with at least 6 characters.</p>

          <form className="auth-form" onSubmit={handleSubmit}>
            {errorMessage ? (
              <div className="auth-form__error" role="alert">
                {errorMessage}
              </div>
            ) : null}

            <label className="auth-form__field">
              <span>Display name</span>
              <input
                type="text"
                name="name"
                autoComplete="name"
                value={displayName}
                onChange={(event) => setDisplayName(event.target.value)}
                placeholder="Optional"
              />
            </label>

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
                autoComplete="new-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                minLength={6}
              />
            </label>

            <button type="submit" className="btn btn--primary btn--block" disabled={isSending}>
              {isSending ? 'Creating account…' : 'Sign up'}
            </button>
          </form>

          <p className="auth-card__footer">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </main>
    </div>
  )
}
