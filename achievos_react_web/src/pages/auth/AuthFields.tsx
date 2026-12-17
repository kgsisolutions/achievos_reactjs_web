import { useState, type InputHTMLAttributes, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { IconAlert, IconArrowLeft, IconEye, IconEyeOff, IconLock } from './AuthIcons'

type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
  id: string
  label: string
  icon?: ReactNode
  error?: string
  hint?: string
  labelAction?: ReactNode
  trailing?: ReactNode
}

export function AuthField({ id, label, icon, error, hint, labelAction, trailing, className, ...inputProps }: FieldProps) {
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined
  return (
    <div className={`auth-field${error ? ' has-error' : ''}`}>
      <div className="auth-field__label-row">
        <label htmlFor={id}>{label}</label>
        {labelAction}
      </div>
      <div className={`auth-input${icon ? '' : ' auth-input--plain'}`}>
        {icon && <span className="auth-input__icon">{icon}</span>}
        <input
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={className}
          {...inputProps}
        />
        {trailing}
      </div>
      {error ? (
        <p id={`${id}-error`} className="auth-field__error">
          <IconAlert width={14} height={14} /> {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="auth-field__hint">{hint}</p>
      ) : null}
    </div>
  )
}

type PasswordProps = Omit<FieldProps, 'icon' | 'type' | 'trailing'> & { icon?: ReactNode }

export function PasswordField({ icon, ...props }: PasswordProps) {
  const [visible, setVisible] = useState(false)
  return (
    <AuthField
      {...props}
      type={visible ? 'text' : 'password'}
      icon={icon ?? <IconLock />}
      trailing={
        <button
          type="button"
          className="auth-input__toggle"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          aria-pressed={visible}
        >
          {visible ? <IconEyeOff /> : <IconEye />}
        </button>
      }
    />
  )
}

export function Spinner() {
  return <span className="auth-spinner" aria-hidden="true" />
}

type BackButtonProps = {
  /** Where to go when there is no earlier page in this tab (e.g. the page was opened directly from an email link). */
  fallback?: string
  /** Override for in-page steps, e.g. going from "Check your email" back to the form. */
  onBack?: () => void
  label?: string
}

/**
 * Returns the user to the page they came from (browser history),
 * falling back to `fallback` when this page was the first one opened.
 */
export function AuthBackButton({ fallback = '/login', onBack, label = 'Back' }: BackButtonProps) {
  const navigate = useNavigate()
  const location = useLocation()

  const handleClick = () => {
    if (onBack) return onBack()
    // React Router gives the first entry of a session the key "default".
    if (location.key !== 'default') navigate(-1)
    else navigate(fallback, { replace: true })
  }

  return (
    <button type="button" className="auth-back-button" onClick={handleClick}>
      <IconArrowLeft width={16} height={16} />
      {label}
    </button>
  )
}
