import { useRef, useState, type FormEvent } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useAuth, type Role } from '../../app/providers/AuthProvider'
import AuthLayout from './AuthLayout'
import { AuthField, PasswordField, Spinner } from './AuthFields'
import { IconAlert, IconArrowRight, IconMail } from './AuthIcons'

const rolePaths: Record<Role, string> = {
  super_admin: '/super-admin',
  admin: '/admin',
  teacher: '/teacher',
  student: '/student',
}

const demoAccounts = [
  { role: 'Super Admin', initials: 'SA', email: 'superadmin@achievos.com', password: 'Super@123' },
  { role: 'Admin', initials: 'AD', email: 'admin@achievos.com', password: 'Admin@123' },
  { role: 'Teacher', initials: 'TE', email: 'teacher@achievos.com', password: 'Teacher@123' },
  { role: 'Student', initials: 'ST', email: 'student@achievos.com', password: 'Student@123' },
]

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type Errors = { email?: string; password?: string }

export default function Login() {
  const { user, login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(true)
  const [errors, setErrors] = useState<Errors>({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const submitRef = useRef<HTMLButtonElement>(null)

  // Once signed in, send the user to their portal.
  if (user) {
    return <Navigate to={rolePaths[user.role]} replace />
  }

  const validate = (): Errors => {
    const next: Errors = {}
    if (!email.trim()) next.email = 'Enter your email address.'
    else if (!EMAIL_PATTERN.test(email.trim())) next.email = 'Enter a valid email address.'
    if (!password) next.password = 'Enter your password.'
    return next
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFormError('')
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    // Small delay so the loading state is visible; replace with the API call later.
    window.setTimeout(() => {
      const result = login(email, password)
      if (!result.success) {
        setFormError(result.message)
        setSubmitting(false)
      }
      // On success the AuthProvider updates `user` and the redirect above runs.
    }, 600)
  }

  const fillDemo = (account: (typeof demoAccounts)[number]) => {
    setEmail(account.email)
    setPassword(account.password)
    setErrors({})
    setFormError('')
    submitRef.current?.focus()
  }

  return (
    <AuthLayout>
      <p className="auth-eyebrow">Welcome back</p>
      <h1 className="auth-title">Sign in to Achievos</h1>
      <p className="auth-subtitle">Enter your credentials to access your portal.</p>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        {formError && (
          <div className="auth-alert" role="alert">
            <IconAlert width={18} height={18} />
            <span>
              <strong>Sign in failed</strong>
              {formError} Check your details and try again.
            </span>
          </div>
        )}

        <AuthField
          id="email"
          label="Email address"
          type="email"
          icon={<IconMail />}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }))
          }}
          placeholder="name@achievos.com"
          autoComplete="email"
          autoFocus
          error={errors.email}
        />

        <PasswordField
          id="password"
          label="Password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value)
            if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }))
          }}
          placeholder="Enter your password"
          autoComplete="current-password"
          error={errors.password}
          labelAction={<Link to="/forgot-password" className="auth-link">Forgot password?</Link>}
        />

        <div className="auth-row">
          <label className="auth-check">
            <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
            Keep me signed in
          </label>
        </div>

        <button ref={submitRef} type="submit" className="auth-button" disabled={submitting}>
          {submitting ? (
            <>
              <Spinner /> Signing in…
            </>
          ) : (
            <>
              Sign in <IconArrowRight width={18} height={18} />
            </>
          )}
        </button>
      </form>

      <p className="auth-switch">
        Don’t have an account? <Link to="/register" className="auth-link">Register now</Link>
      </p>

      <div className="auth-divider">Demo accounts</div>
      <div className="auth-demo" role="group" aria-label="Fill in a demo account">
        {demoAccounts.map((account) => (
          <button
            key={account.email}
            type="button"
            className={email === account.email ? 'is-selected' : undefined}
            onClick={() => fillDemo(account)}
            aria-pressed={email === account.email}
          >
            <span className="auth-demo__avatar">{account.initials}</span>
            <span className="auth-demo__text">
              <strong>{account.role}</strong>
              <span>{account.email}</span>
            </span>
          </button>
        ))}
      </div>
    </AuthLayout>
  )
}
