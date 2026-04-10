import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import Navbar from '../components/Navbar'
import './Landing.css'

export default function Landing() {
  const { isAuthenticated } = useAuth()

  return (
    <div className="page landing">
      <Navbar />
      <main className="landing__main">
        <section className="landing__hero">
          <p className="landing__eyebrow">Real-time messaging</p>
          <h1 className="landing__title">Chat that keeps your team in sync</h1>
          <p className="landing__subtitle">
            PulseChat is built for quick back-and-forth: sign up, open the app, and when the server
            is ready you will get live updates over the wire.
          </p>
          <div className="landing__cta">
            {isAuthenticated ? (
              <Link to="/app" className="btn btn--primary">
                Open chat
              </Link>
            ) : (
              <>
                <Link to="/signup" className="btn btn--primary">
                  Create account
                </Link>
                <Link to="/login" className="btn btn--secondary">
                  Sign in
                </Link>
              </>
            )}
          </div>
        </section>

        <section className="landing__features">
          <article className="feature-card">
            <h2>Live updates</h2>
            <p>Designed for Socket.IO so new messages can show up as soon as they are sent.</p>
          </article>
          <article className="feature-card">
            <h2>Signed-in sessions</h2>
            <p>Uses a token in the browser so you stay logged in across tabs.</p>
          </article>
          <article className="feature-card">
            <h2>Quick start</h2>
            <p>Create an account in a few seconds and go straight to the chat area.</p>
          </article>
        </section>
      </main>
    </div>
  )
}
