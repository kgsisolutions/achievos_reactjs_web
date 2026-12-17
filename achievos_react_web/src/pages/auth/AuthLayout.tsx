import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { IconBook, IconChart, IconShield, IconTrophy } from './AuthIcons'
import './auth.css'

const features = [
  { icon: <IconBook />, title: 'Programs & enrollments', text: 'Publish programs and track every learner from enrollment to completion.' },
  { icon: <IconTrophy />, title: 'Online examinations', text: 'Schedule exams, build question banks and publish results instantly.' },
  { icon: <IconChart />, title: 'Performance insights', text: 'Subject and topic analytics with live leaderboards.' },
]

const bars = [46, 62, 54, 71, 66, 84, 92]

function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/login" className={`auth-logo${light ? ' auth-logo--light' : ''}`} aria-label="Achievos home">
      <span className="auth-logo__mark">A</span>
      <span className="auth-logo__text">
        <span className="auth-logo__name">Achievos</span>
        <span className="auth-logo__tag">Education Management</span>
      </span>
    </Link>
  )
}

export default function AuthLayout({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  return (
    <div className="auth-shell">
      <aside className="auth-showcase">
        <div className="auth-showcase__pattern" aria-hidden="true" />
        <Logo light />

        <div className="auth-showcase__body">
          <p className="auth-showcase__kicker">One platform · Four portals</p>
          <h2>
            Every learner’s journey,
            <span> measured and celebrated.</span>
          </h2>
          <ul className="auth-features">
            {features.map((f) => (
              <li key={f.title}>
                <span className="auth-features__icon">{f.icon}</span>
                <span>
                  <strong>{f.title}</strong>
                  <span>{f.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="auth-preview" aria-hidden="true">
          <div className="auth-preview__head">
            <span>
              <small>Weekly mock test</small>
              <strong>Physics · Class 12</strong>
            </span>
            <span className="auth-preview__pill">Rank #4</span>
          </div>
          <div className="auth-preview__chart">
            {bars.map((h, i) => (
              <span key={i} style={{ height: `${h}%` }} className={i === bars.length - 1 ? 'is-current' : undefined} />
            ))}
          </div>
          <div className="auth-preview__foot">
            <span><strong>92%</strong> score</span>
            <span className="auth-preview__up">▲ 8% vs last week</span>
          </div>
        </div>

        <p className="auth-showcase__foot">
          <IconShield width={16} height={16} /> Role-based access for Super Admins, Admins, Teachers and Students
        </p>
      </aside>

      <main className="auth-main">
        <div className={`auth-main__top${wide ? ' auth-main__top--wide' : ''}`}>
          <Logo />
        </div>
        <div className={`auth-panel${wide ? ' auth-panel--wide' : ''}`}>{children}</div>
        <p className="auth-main__foot">© {new Date().getFullYear()} Achievos. Need help? Contact your institute administrator.</p>
      </main>
    </div>
  )
}
