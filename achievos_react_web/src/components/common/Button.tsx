import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  size?: 'sm' | 'md'
  icon?: ReactNode
  /** Render as a router link instead of a button. */
  to?: string
  loading?: boolean
}

export default function Button({
  variant = 'secondary',
  size = 'md',
  icon,
  to,
  loading = false,
  children,
  className = '',
  type = 'button',
  disabled,
  ...rest
}: ButtonProps) {
  const cls = `ui-btn ui-btn--${variant} ui-btn--${size}${className ? ` ${className}` : ''}`
  const content = (
    <>
      {loading ? <span className="ui-spinner" aria-hidden="true" /> : icon}
      {children && <span>{children}</span>}
    </>
  )
  if (to) {
    return (
      <Link to={to} className={cls}>
        {content}
      </Link>
    )
  }
  return (
    <button type={type} className={cls} {...rest} disabled={disabled || loading}>
      {content}
    </button>
  )
}
