import { useState, useRef, useEffect } from 'react'
import { motion } from 'motion/react'
import { Eye, EyeOff, LogIn } from 'lucide-react'

export default function LoginPage({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const videoRef = useRef(null)

  useEffect(() => {
    const vid = videoRef.current
    if (!vid) return

    const fadeIn = () => {
      vid.play()
      let start = null
      const step = (ts) => {
        if (!start) start = ts
        const prog = Math.min((ts - start) / 600, 1)
        vid.style.opacity = prog
        if (prog < 1) requestAnimationFrame(step)
      }
      requestAnimationFrame(step)
    }

    const handleEnded = () => {
      vid.style.opacity = 0
      setTimeout(() => {
        vid.currentTime = 0
        vid.play()
        let start = null
        const step = (ts) => {
          if (!start) start = ts
          const prog = Math.min((ts - start) / 600, 1)
          vid.style.opacity = prog
          if (prog < 1) requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
      }, 100)
    }

    vid.addEventListener('canplay', fadeIn, { once: true })
    vid.addEventListener('ended', handleEnded)
    return () => {
      vid.removeEventListener('canplay', fadeIn)
      vid.removeEventListener('ended', handleEnded)
    }
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!username.trim() || !password.trim()) {
      setError('Заполни все поля')
      return
    }
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.trim(), password }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.detail || 'Ошибка входа')
      } else {
        localStorage.setItem('token', data.token)
        localStorage.setItem('username', data.username)
        onLogin(data.username)
      }
    } catch {
      setError('Нет соединения с сервером')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-wrapper">
      <video
        ref={videoRef}
        className="bg-video"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260402_054547_9875cfc5-155a-4229-8ec8-b7ba7125cbf8.mp4"
        muted
        autoPlay
        playsInline
        preload="auto"
        style={{ opacity: 0 }}
      />
      <div className="bg-overlay" />

      <motion.div
        className="login-card liquid-glass"
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="login-brand">
          <svg width="38" height="38" viewBox="0 0 30 26" fill="none">
            <path d="M7.5 3C7.5 3 3 6.5 3 12C3 17.5 7.5 21 7.5 21C7.5 21 5.5 23 3 24.5C5.5 24.5 9 23.5 11 22C12.3 22.6 13.6 23 15 23C21.6 23 27 18.1 27 12C27 5.9 21.6 1 15 1C12.4 1 10 1.8 7.5 3Z" fill="#1185fe"/>
            <path d="M10 11C10 11 12.5 14 15 12C17.5 10 20 13 20 13" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="login-brand-name">Bluesky Messenger</span>
        </div>

        <p className="login-subtitle">Войди в аккаунт</p>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="login-field">
            <label className="login-label">Логин</label>
            <input
              className="login-input"
              type="text"
              placeholder="username"
              value={username}
              onChange={e => setUsername(e.target.value)}
              autoComplete="username"
            />
          </div>

          <div className="login-field">
            <label className="login-label">Пароль</label>
            <div className="login-pass-wrap">
              <input
                className="login-input"
                type={showPass ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
                autoComplete="current-password"
              />
              <button
                type="button"
                className="login-eye"
                onClick={() => setShowPass(v => !v)}
                tabIndex={-1}
              >
                {showPass
                  ? <EyeOff size={15} color="rgba(255,255,255,0.4)" />
                  : <Eye size={15} color="rgba(255,255,255,0.4)" />
                }
              </button>
            </div>
          </div>

          {error && (
            <motion.p
              className="login-error"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              {error}
            </motion.p>
          )}

          <motion.button
            className="login-btn"
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.15 }}
          >
            {loading
              ? <span className="login-spinner" />
              : <><LogIn size={15} /> Войти</>
            }
          </motion.button>
        </form>

        <p className="login-hint">
          Демо: <span>admin / admin123</span>
        </p>
      </motion.div>
    </div>
  )
}
