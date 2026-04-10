import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import './Navbar.css'

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <header className="navbar">
      <Link to="/" className="navbar__brand">
        PulseChat
      </Link>
      <nav className="navbar__actions">
        {isAuthenticated ? (
          <>
            <span className="navbar__user" title={user?.email}>
              {user?.name || user?.email}
            </span>
            <Link to="/app" className="navbar__link">
              Chat
            </Link>
            <button type="button" className="navbar__btn ghost" onClick={handleLogout}>
              Log out
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="navbar__link">
              Sign in
            </Link>
            <Link to="/signup" className="navbar__btn">
              Get started
            </Link>
          </>
        )}
      </nav>
    </header>
  )
}
