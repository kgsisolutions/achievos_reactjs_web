import { useEffect, useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import AuthLayout from './AuthLayout'
import { AuthBackButton, PasswordField, Spinner } from './AuthFields'
import { IconArrowRight, IconCheck, IconLock, IconShield, IconX } from './AuthIcons'

const REDIRECT_SECONDS = 5

const rules = [
  { id: 'length', label: 'At least 8 characters', test: (v: string) => v.length >= 8 },
  { id: 'upper', label: 'One uppercase letter', test: (v: string) => /[A-Z]/.test(v) },
  { id: 'lower', label: 'One lowercase letter', test: (v: string) => /[a-z]/.test(v) },
  { id: 'number', label: 'One number', test: (v: string) => /\d/.test(v) },
  { id: 'symbol', label: 'One special character', test: (v: string) => /[^A-Za-z0-9]/.test(v) },
]

const levels = ['Too weak', 'Weak', 'Fair', 'Good', 'Strong']

function strengthOf(password: string) {
  if (!password) return 0
  const met = rules.filter((r) => r.test(password)).length
  // 5 rules → 4 bars: 1–2 rules weak, 3 fair, 4 good, 5 strong
  return Math.max(1, met - 1)
}

export default function ResetPassword() {
  const navigate = useNavigate()
  const location = useLocation()
  const [params] = useSearchParams()
  const token = params.get('token')
  const email = (location.state as { email?: string } | null)?.email

  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [touched, setTouched] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)
  const [seconds, setSeconds] = useState(REDIRECT_SECONDS)

  useEffect(() => {
    if (!done) return
    if (seconds <= 0) {
      navigate('/login', { replace: true })
      return
    }
    const timer = window.setTimeout(() => setSeconds((s) => s - 1), 1000)
    return () => window.clearTimeout(timer)
  }, [done, seconds, navigate])

  const allRulesMet = rules.every((r) => r.test(password))
  const matches = confirm.length > 0 && password === confirm
  const level = strengthOf(password)

  const passwordError = touched && !allRulesMet ? 'Your password does not meet all the requirements below.' : undefined
  const confirmError = touched && confirm && !matches ? 'Passwords do not match.' : touched && !confirm ? 'Confirm your new password.' : undefined

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setTouched(true)
    if (!allRulesMet || !matches) return
    setSubmitting(true)
    // Replace with the real "reset password" API call using `token`.
    window.setTimeout(() => {
      setSubmitting(false)
      setDone(true)
    }, 900)
  }

  if (!token) {
    return (
      <AuthLayout>
        <AuthBackButton />
        <div className="auth-status">
          <div className="auth-badge auth-badge--danger"><IconX /></div>
          <h1 className="auth-title">This link is invalid or expired</h1>
          <p className="auth-subtitle">
            Password reset links can only be used once and expire after 30 minutes. Request a new link to continue.
          </p>
          <div className="auth-actions">
            <Link to="/forgot-password" className="auth-button">
              Request a new link <IconArrowRight width={18} height={18} />
            </Link>
          </div>
        </div>
        <p className="auth-switch">
          <Link to="/login" className="auth-link">Return to sign in</Link>
        </p>
      </AuthLayout>
    )
  }

  if (done) {
    return (
      <AuthLayout>
        <div className="auth-status">
          <div className="auth-badge auth-badge--success"><IconCheck /></div>
          <h1 className="auth-title">Password updated</h1>
          <p className="auth-subtitle">
            Your password has been reset. You can now sign in with your new password.
          </p>
          <div className="auth-actions">
            <button type="button" className="auth-button" onClick={() => navigate('/login', { replace: true })}>
              Continue to sign in <IconArrowRight width={18} height={18} />
            </button>
          </div>
          <p className="auth-countdown" aria-live="polite">
            Redirecting to sign in in {seconds}s
          </p>
          <div className="auth-progress" aria-hidden="true">
            <span style={{ width: `${(seconds / REDIRECT_SECONDS) * 100}%` }} />
          </div>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout>
      <AuthBackButton />
      <div className="auth-badge"><IconLock /></div>
      <h1 className="auth-title">Set a new password</h1>
      <p className="auth-subtitle">
        {email ? (
          <>Create a new password for <strong>{email}</strong>.</>
        ) : (
          'Create a strong password you haven’t used before.'
        )}
      </p>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <PasswordField
          id="new-password"
          label="New password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter a new password"
          autoComplete="new-password"
          autoFocus
          error={passwordError}
        />

        <div className="auth-strength" data-level={level} aria-live="polite">
          <div className="auth-strength__bars" aria-hidden="true">
            {[1, 2, 3, 4].map((bar) => (
              <span key={bar} className={bar <= level ? 'is-on' : undefined} />
            ))}
          </div>
          <div className="auth-strength__label">
            <span>Password strength</span>
            <strong>{password ? levels[level] : '—'}</strong>
          </div>
        </div>

        <ul className="auth-rules" aria-label="Password requirements">
          {rules.map((rule) => {
            const met = rule.test(password)
            return (
              <li key={rule.id} className={met ? 'is-met' : undefined}>
                <span className="auth-rules__dot"><IconCheck width={12} height={12} strokeWidth={3} /></span>
                {rule.label}
                <span className="sr-only">{met ? ' (met)' : ' (not met)'}</span>
              </li>
            )
          })}
        </ul>

        <div>
          <PasswordField
            id="confirm-password"
            label="Confirm new password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            placeholder="Re-enter the new password"
            autoComplete="new-password"
            error={confirmError}
          />
          {matches && !confirmError && (
            <p className="auth-match"><IconCheck width={14} height={14} strokeWidth={2.6} /> Passwords match</p>
          )}
        </div>

        <button type="submit" className="auth-button" disabled={submitting}>
          {submitting ? (
            <>
              <Spinner /> Updating password…
            </>
          ) : (
            <>
              Reset password <IconArrowRight width={18} height={18} />
            </>
          )}
        </button>

        <div className="auth-note">
          <IconShield width={16} height={16} />
          <span>For your security, you’ll be signed out of all other devices after resetting your password.</span>
        </div>
      </form>

      <p className="auth-switch">
        Remember your password? <Link to="/login" className="auth-link">Sign in</Link>
      </p>
    </AuthLayout>
  )
}
