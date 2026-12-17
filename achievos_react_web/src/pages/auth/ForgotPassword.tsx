import { useEffect, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from './AuthLayout'
import { AuthBackButton, AuthField, Spinner } from './AuthFields'
import { IconArrowRight, IconKey, IconLink, IconMail, IconSend } from './AuthIcons'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const RESEND_SECONDS = 30

export default function ForgotPassword() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [sent, setSent] = useState(false)
  const [cooldown, setCooldown] = useState(0)

  useEffect(() => {
    if (cooldown <= 0) return
    const timer = window.setTimeout(() => setCooldown((s) => s - 1), 1000)
    return () => window.clearTimeout(timer)
  }, [cooldown])

  // Replace with the real "send reset link" API call.
  const sendLink = (onDone: () => void) => {
    setSubmitting(true)
    window.setTimeout(() => {
      setSubmitting(false)
      setCooldown(RESEND_SECONDS)
      onDone()
    }, 800)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!email.trim()) return setError('Enter the email address linked to your account.')
    if (!EMAIL_PATTERN.test(email.trim())) return setError('Enter a valid email address.')
    setError('')
    sendLink(() => setSent(true))
  }

  if (sent) {
    return (
      <AuthLayout>
        <AuthBackButton onBack={() => setSent(false)} />
        <div className="auth-status">
          <div className="auth-badge auth-badge--success"><IconSend /></div>
          <h1 className="auth-title">Check your email</h1>
          <p className="auth-subtitle">
            If an account exists for <strong>{email.trim()}</strong>, we’ve sent a link to reset your password.
          </p>

          <ol className="auth-steps">
            <li><span>Open the email from Achievos in your inbox.</span></li>
            <li><span>Select <b>Reset password</b>. The link expires in 30 minutes.</span></li>
            <li><span>Choose a new password and sign in.</span></li>
          </ol>

          <div className="auth-actions">
            <button
              type="button"
              className="auth-button"
              onClick={() => navigate('/reset-password?token=demo-reset-token', { state: { email: email.trim() } })}
            >
              <IconLink width={18} height={18} /> Open reset link (demo)
            </button>
            <button type="button" className="auth-button auth-button--secondary" onClick={() => setSent(false)}>
              Use a different email
            </button>
          </div>

          <p className="auth-resend">
            Didn’t get the email? Check your spam folder or{' '}
            <button
              type="button"
              className="auth-link"
              disabled={cooldown > 0 || submitting}
              onClick={() => sendLink(() => undefined)}
            >
              {submitting ? 'sending…' : cooldown > 0 ? `resend in ${cooldown}s` : 'resend it'}
            </button>
          </p>
        </div>

        <p className="auth-switch">
          Remember your password? <Link to="/login" className="auth-link">Sign in</Link>
        </p>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout>
      <AuthBackButton />
      <div className="auth-badge"><IconKey /></div>
      <h1 className="auth-title">Forgot your password?</h1>
      <p className="auth-subtitle">
        No problem. Enter the email address you use for Achievos and we’ll send you a link to reset it.
      </p>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <AuthField
          id="email"
          label="Email address"
          type="email"
          icon={<IconMail />}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (error) setError('')
          }}
          placeholder="name@achievos.com"
          autoComplete="email"
          autoFocus
          error={error}
        />

        <button type="submit" className="auth-button" disabled={submitting}>
          {submitting ? (
            <>
              <Spinner /> Sending link…
            </>
          ) : (
            <>
              Send reset link <IconArrowRight width={18} height={18} />
            </>
          )}
        </button>
      </form>

      <p className="auth-switch">
        Remember your password? <Link to="/login" className="auth-link">Sign in</Link>
      </p>
    </AuthLayout>
  )
}
