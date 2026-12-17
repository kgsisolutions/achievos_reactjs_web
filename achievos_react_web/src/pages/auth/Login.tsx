import { useState, type FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth, type Role } from '../../app/providers/AuthProvider'

const rolePaths: Record<Role, string> = {
  super_admin: '/super-admin',
  admin: '/admin',
  teacher: '/teacher',
  student: '/student',
}

export default function Login() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  if (user) {
    return <Navigate to={rolePaths[user.role]} replace />
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')

    const result = login(email, password)
    if (!result.success) {
      setError(result.message)
      return
    }

    const storedUser = JSON.parse(localStorage.getItem('achievos-auth-user') ?? '{}')
    navigate(rolePaths[storedUser.role as Role], { replace: true })
  }

  return (
    <main className="login-page">
      <section className="login-brand" aria-label="Achievos">
        <div className="brand-mark">A</div>
        <div>
          <span className="brand-name">Achievos</span>
          <span className="brand-subtitle">Education Management</span>
        </div>
      </section>

      <section className="login-card" aria-labelledby="login-title">
        <div>
          <p className="eyebrow">Welcome back</p>
          <h1 id="login-title">Sign in to your account</h1>
          <p className="login-copy">Enter your credentials to continue.</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {error && <div className="login-error" role="alert">{error}</div>}

          <label htmlFor="email">Email address</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="name@achievos.com"
            autoComplete="email"
            required
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter your password"
            autoComplete="current-password"
            required
          />

          <button type="submit" className="login-button">Sign in</button>
        </form>

        <details className="demo-accounts">
          <summary>View demo accounts</summary>
          <div>
            <p><strong>Super Admin:</strong> superadmin@achievos.com / Super@123</p>
            <p><strong>Admin:</strong> admin@achievos.com / Admin@123</p>
            <p><strong>Teacher:</strong> teacher@achievos.com / Teacher@123</p>
            <p><strong>Student:</strong> student@achievos.com / Student@123</p>
          </div>
        </details>
      </section>
    </main>
  )
}