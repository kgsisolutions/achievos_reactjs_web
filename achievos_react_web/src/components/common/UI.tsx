import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { IconArrowLeft, IconCheck, IconSearch, IconTrendDown, IconTrendUp, IconX } from './Icons'

export type Tone = 'blue' | 'green' | 'amber' | 'red' | 'violet' | 'teal' | 'orange' | 'gray'

/* ---------- Page header ---------- */

type PageHeaderProps = {
  title: string
  description?: ReactNode
  eyebrow?: string
  actions?: ReactNode
  back?: { to: string; label: string }
}

export function PageHeader({ title, description, eyebrow, actions, back }: PageHeaderProps) {
  return (
    <div className="ui-page-header">
      <div className="ui-page-header__text">
        {back && (
          <Link to={back.to} className="ui-back-link">
            <IconArrowLeft size={16} /> {back.label}
          </Link>
        )}
        {eyebrow && <p className="ui-eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {description && <p className="ui-page-header__desc">{description}</p>}
      </div>
      {actions && <div className="ui-page-header__actions">{actions}</div>}
    </div>
  )
}

/* ---------- Card ---------- */

type CardProps = {
  title?: ReactNode
  subtitle?: ReactNode
  actions?: ReactNode
  children: ReactNode
  className?: string
  flush?: boolean
}

export function Card({ title, subtitle, actions, children, className = '', flush = false }: CardProps) {
  return (
    <section className={`ui-card${flush ? ' ui-card--flush' : ''}${className ? ` ${className}` : ''}`}>
      {(title || actions) && (
        <header className="ui-card__head">
          <div>
            {title && <h2 className="ui-card__title">{title}</h2>}
            {subtitle && <p className="ui-card__subtitle">{subtitle}</p>}
          </div>
          {actions && <div className="ui-card__actions">{actions}</div>}
        </header>
      )}
      <div className="ui-card__body">{children}</div>
    </section>
  )
}

/* ---------- Stat card ---------- */

type StatCardProps = {
  label: string
  value: ReactNode
  icon?: ReactNode
  tone?: Tone
  trend?: { direction: 'up' | 'down'; text: string; good?: boolean }
  hint?: ReactNode
  onClick?: () => void
}

export function StatCard({ label, value, icon, tone = 'blue', trend, hint, onClick }: StatCardProps) {
  const good = trend ? (trend.good ?? trend.direction === 'up') : false
  return (
    <div
      className={`ui-stat${onClick ? ' ui-stat--clickable' : ''}`}
      onClick={onClick}
      onKeyDown={onClick ? (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onClick()
        }
      } : undefined}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      <div className="ui-stat__top">
        <span className="ui-stat__label">{label}</span>
        {icon && <span className={`ui-stat__icon tone-${tone}`}>{icon}</span>}
      </div>
      <div className="ui-stat__value">{value}</div>
      {trend ? (
        <span className={`ui-stat__trend ${good ? 'is-good' : 'is-bad'}`}>
          {trend.direction === 'up' ? <IconTrendUp size={14} /> : <IconTrendDown size={14} />}
          {trend.text}
        </span>
      ) : hint ? (
        <span className="ui-stat__hint">{hint}</span>
      ) : null}
    </div>
  )
}

/* ---------- Badge, avatar, progress ---------- */

export function Badge({ tone = 'gray', children, dot = false }: { tone?: Tone; children: ReactNode; dot?: boolean }) {
  return (
    <span className={`ui-badge tone-${tone}`}>
      {dot && <span className="ui-badge__dot" />}
      {children}
    </span>
  )
}

const avatarTones: Tone[] = ['blue', 'violet', 'teal', 'orange', 'green', 'amber']

export function Avatar({ name, size = 36, square = false }: { name: string; size?: number; square?: boolean }) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('')
  const tone = avatarTones[[...name].reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % avatarTones.length]
  return (
    <span
      className={`ui-avatar tone-${tone}${square ? ' ui-avatar--square' : ''}`}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.36) }}
      aria-hidden="true"
    >
      {initials}
    </span>
  )
}

export function PersonCell({ name, sub }: { name: string; sub?: ReactNode }) {
  return (
    <span className="ui-person">
      <Avatar name={name} size={34} />
      <span className="ui-person__text">
        <strong>{name}</strong>
        {sub && <span>{sub}</span>}
      </span>
    </span>
  )
}

export function Progress({ value, tone = 'blue', label }: { value: number; tone?: Tone; label?: string }) {
  const pct = Math.max(0, Math.min(100, value))
  return (
    <span className={`ui-progress tone-${tone}`} role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
      <span style={{ width: `${pct}%` }} />
    </span>
  )
}

/* ---------- Tabs / chips ---------- */

type TabItem = { id: string; label: string; count?: number; icon?: ReactNode }

export function Tabs({ items, value, onChange, label }: { items: TabItem[]; value: string; onChange: (id: string) => void; label: string }) {
  return (
    <div className="ui-tabs" role="tablist" aria-label={label}>
      {items.map((t) => (
        <button
          key={t.id}
          type="button"
          role="tab"
          aria-selected={t.id === value}
          className={t.id === value ? 'is-active' : undefined}
          onClick={() => onChange(t.id)}
        >
          {t.icon}
          {t.label}
          {t.count !== undefined && <span className="ui-tabs__count">{t.count}</span>}
        </button>
      ))}
    </div>
  )
}

export function ChipGroup({ items, value, onChange, label }: { items: TabItem[]; value: string; onChange: (id: string) => void; label: string }) {
  return (
    <div className="ui-chips" role="group" aria-label={label}>
      {items.map((t) => (
        <button
          key={t.id}
          type="button"
          aria-pressed={t.id === value}
          className={t.id === value ? 'is-active' : undefined}
          onClick={() => onChange(t.id)}
        >
          {t.label}
          {t.count !== undefined && <span>{t.count}</span>}
        </button>
      ))}
    </div>
  )
}

/* ---------- Search, empty state, banner ---------- */

export function SearchInput({ value, onChange, placeholder, label }: { value: string; onChange: (v: string) => void; placeholder: string; label: string }) {
  return (
    <div className="ui-search">
      <IconSearch size={18} />
      <input type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} aria-label={label} />
    </div>
  )
}

export function EmptyState({ icon, title, text, action }: { icon?: ReactNode; title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="ui-empty">
      {icon && <span className="ui-empty__icon">{icon}</span>}
      <strong>{title}</strong>
      {text && <p>{text}</p>}
      {action}
    </div>
  )
}

export function Banner({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(true)
  if (!open) return null
  return (
    <div className="ui-banner" role="status">
      <span className="ui-banner__icon"><IconCheck size={16} strokeWidth={2.4} /></span>
      <span className="ui-banner__text">{children}</span>
      <button type="button" onClick={() => setOpen(false)} aria-label="Dismiss">
        <IconX size={16} />
      </button>
    </div>
  )
}

export function InfoItem({ icon, label, value }: { icon?: ReactNode; label: string; value: ReactNode }) {
  return (
    <div className="ui-info">
      {icon && <span className="ui-info__icon">{icon}</span>}
      <span>
        <span className="ui-info__label">{label}</span>
        <span className="ui-info__value">{value}</span>
      </span>
    </div>
  )
}
