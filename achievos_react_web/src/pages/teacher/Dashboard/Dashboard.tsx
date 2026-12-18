import { useEffect, useState } from 'react'
import MyClasses from '../classes/MyClasses'
import ExamSchedule from '../examinations/ExamSchedule'
import Notifications from '../notifications/Notifications'
import StudentPerformance from '../Performance/StudentPerformance'
import MyProfile from '../profile/MyProfile'

type Section = 'dashboard' | 'classes' | 'examinations' | 'notifications' | 'performance' | 'profile'

const navItems: { id: Section; label: string; icon: string }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: '▦' },
  { id: 'classes', label: 'Classes', icon: '▤' },
  { id: 'examinations', label: 'Examinations', icon: '▣' },
  { id: 'notifications', label: 'Notifications', icon: '◇' },
  { id: 'performance', label: 'Performance', icon: '⌁' },
  { id: 'profile', label: 'Profile', icon: '○' },
]

const palette = {
  navy: '#111827',
  ink: '#18202f',
  blue: '#2f62d0',
  red: '#d95f45',
  sage: '#728f86',
  gold: '#d6a84b',
  text: '#18202f',
  muted: '#747b8a',
  border: '#e7e8e9',
  surface: '#ffffff',
  canvas: '#f5f6f8',
}

function Overview() {
  const courses = [
    { title: 'Advanced Mathematics', code: 'MATH 401', color: '#315b93', initials: 'AM', students: '32' },
    { title: 'Applied Physics', code: 'PHY 302', color: '#765c88', initials: 'AP', students: '30' },
    { title: 'Environmental Science', code: 'ENV 210', color: '#587c72', initials: 'ES', students: '28' },
    { title: 'Computer Science', code: 'CS 250', color: '#6f82a7', initials: 'CS', students: '29' },
  ]
  const tasks = [
    ['Grade calculus assessment', 'MATH 401 · 32 submissions', 'Today'],
    ['Review laboratory reports', 'PHY 302 · 18 submissions', 'Tomorrow'],
    ['Publish science rubric', 'ENV 210 · Draft', 'Dec 20'],
  ]

  return (
    <div style={{ maxWidth: 1500, margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 24, gap: 16, flexWrap: 'wrap' }}>
        <div>
          <h1 style={{ margin: 0, fontFamily: 'Arial, sans-serif', fontSize: 30, lineHeight: 1.12, fontWeight: 400, color: palette.ink }}>Dashboard</h1>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 300px', gap: 22, alignItems: 'start' }}>
        <section>
          <div style={{ borderBottom: `1px solid ${palette.border}`, marginBottom: 18, paddingBottom: 12 }}>
            <h2 style={{ margin: 0, fontFamily: 'Arial, sans-serif', fontWeight: 500, fontSize: 26, lineHeight: 1.2, textAlign: 'left' }}>Published Classes (4)</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(240px, 1fr))', gap: 18 }}>
            {courses.map((course) => (
              <article key={course.code} style={{ background: palette.surface, border: `1px solid ${palette.border}`, borderRadius: 5, overflow: 'hidden', boxShadow: '0 2px 6px rgba(24,32,47,.12)' }}>
                <div style={{ height: 118, background: `linear-gradient(135deg,${course.color} 0%,#1f2f4f 100%)`, position: 'relative', display: 'flex', alignItems: 'flex-end', padding: 14 }}>
                  <span style={{ color: '#fff', fontFamily: 'Arial, sans-serif', fontSize: 26, fontWeight: 800 }}>{course.initials}</span>
                  <button type="button" aria-label="Course options" style={{ position: 'absolute', right: 12, top: 10, border: 0, background: 'transparent', color: '#fff', fontSize: 20 }}>⋮</button>
                </div>
                <div style={{ padding: '14px 16px 12px', minHeight: 112 }}>
                  <strong style={{ display: 'block', color: palette.ink, fontSize: 16, lineHeight: 1.25, fontWeight: 500, textAlign: 'left' }}>{course.title}</strong>
                  <div style={{ color: palette.muted, fontSize: 14, lineHeight: 1.35, marginTop: 6, textAlign: 'left' }}>{course.code}</div>
                  <div style={{ display: 'flex', gap: 22, borderTop: `1px solid ${palette.border}`, marginTop: 14, paddingTop: 11, color: '#697386', fontSize: 13 }}><span>▤</span><span>◇</span><span>▦</span><span>▱</span></div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside style={{ display: 'grid', gap: 16 }}>
          <section style={{ background: palette.surface, border: `1px solid ${palette.border}`, borderRadius: 5, padding: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}><h2 style={{ margin: 0, fontFamily: 'Arial, sans-serif', fontWeight: 500, fontSize: 19 }}>To Do</h2></div>
            {tasks.map(([title, subject, due], index) => (
              <div key={title} style={{ display: 'grid', gridTemplateColumns: '22px 1fr', gap: 8, borderTop: `1px solid ${palette.border}`, padding: '12px 0' }}>
                <span style={{ width: 18, height: 18, display: 'grid', placeItems: 'center', borderRadius: '50%', background: palette.blue, color: '#fff', fontSize: 10, fontWeight: 700 }}>{index + 1}</span>
                <div><strong style={{ display: 'block', color: '#2476bd', fontSize: 13, lineHeight: 1.25, fontWeight: 500 }}>{title}</strong><span style={{ display: 'block', color: palette.muted, fontSize: 12, lineHeight: 1.3, marginTop: 3 }}>{subject}</span><div style={{ color: palette.muted, fontSize: 11, marginTop: 3 }}>{due}</div></div>
              </div>
            ))}
          </section>
          <section style={{ background: palette.surface, border: `1px solid ${palette.border}`, borderRadius: 5, padding: 18 }}>
            <h3 style={{ fontFamily: 'Arial, sans-serif', fontSize: 18, fontWeight: 500, margin: '0 0 12px' }}>Coming Up</h3>
            <div style={{ borderLeft: `3px solid ${palette.blue}`, paddingLeft: 10 }}>
              <strong style={{ display: 'block', color: palette.ink, fontSize: 13 }}>Physics Mid Term</strong>
              <div style={{ color: palette.muted, fontSize: 12, lineHeight: 1.35, marginTop: 4 }}>Monday · 21 Dec · 11:00</div>
            </div>
          </section>
        </aside>
      </div>
    </div>
  )
}

export default function Dashboard() {
  const sectionFromHash = (): Section => {
    const value = window.location.hash.replace('#', '') as Section
    return navItems.some((item) => item.id === value) ? value : 'dashboard'
  }
  const [section, setSection] = useState<Section>(sectionFromHash)
  const [mobileMenu, setMobileMenu] = useState(false)

  useEffect(() => {
    const handleHashChange = () => setSection(sectionFromHash())
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const navigate = (next: Section) => {
    setSection(next)
    const baseUrl = `${window.location.pathname}${window.location.search}`
    window.history.replaceState(null, '', next === 'dashboard' ? baseUrl : `${baseUrl}#${next}`)
    setMobileMenu(false)
  }

  const content = {
    dashboard: <Overview />,
    classes: <MyClasses />,
    examinations: <ExamSchedule />,
    notifications: <Notifications />,
    performance: <StudentPerformance />,
    profile: <MyProfile />,
  }[section]
  const currentLabel = navItems.find((item) => item.id === section)?.label ?? 'Dashboard'
  const [logoSequence, setLogoSequence] = useState(0)

  return (
    <div style={{ minHeight: '100vh', background: palette.canvas, color: palette.text, fontFamily: 'Arial, sans-serif', display: 'flex' }}>
      <aside style={{ width: 240, flex: '0 0 240px', height: '100vh', minHeight: 0, background: palette.navy, color: '#fff', position: 'fixed', inset: '0 auto 0 0', zIndex: 30, overflowY: 'auto', overscrollBehavior: 'contain', transform: mobileMenu ? 'translateX(0)' : undefined }}>
        <div style={{ height: 82, display: 'flex', alignItems: 'center', gap: 11, padding: '0 24px', borderBottom: '1px solid rgba(255,255,255,0.09)' }}>
          <button
            type="button"
            aria-label="Activate SIM ERP logo"
            title="Activate SIM ERP logo"
            onClick={() => setLogoSequence((sequence) => sequence + 1)}
            style={{
              width: 50,
              height: 50,
              flex: '0 0 50px',
              border: 0,
              padding: 0,
              background: 'transparent',
              cursor: 'pointer',
              overflow: 'visible',
            }}
          >
            <svg key={logoSequence} width="50" height="50" viewBox="0 0 50 50" role="img" aria-label="SIM ERP orbital prism">
              <defs>
                <linearGradient id="sim-orbit-gold" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#fff0ad" />
                  <stop offset=".48" stopColor="#d9ad57" />
                  <stop offset="1" stopColor="#805821" />
                </linearGradient>
                <radialGradient id="sim-prism" cx=".32" cy=".25">
                  <stop offset="0" stopColor="#ffffff" stopOpacity=".95" />
                  <stop offset=".18" stopColor="#bfe8ff" stopOpacity=".9" />
                  <stop offset=".5" stopColor="#cfb6ff" stopOpacity=".88" />
                  <stop offset="1" stopColor="#f2b86f" stopOpacity=".95" />
                </radialGradient>
              </defs>
              <polygon points="25,2 45.5,14 45.5,36 25,48 4.5,36 4.5,14" fill="url(#sim-orbit-gold)" stroke="#fff1bd" strokeWidth=".8" />
              <polygon points="25,5.5 42.5,15.5 42.5,34.5 25,44.5 7.5,34.5 7.5,15.5" fill="#17233f" stroke="#8e672c" strokeWidth=".8" />
              <g fill="none" stroke="#e4c878" strokeWidth=".65" opacity=".9">
                <ellipse cx="25" cy="25" rx="16.5" ry="6.5" transform="rotate(-20 25 25)">
                  <animateTransform attributeName="transform" type="rotate" from="-20 25 25" to="340 25 25" dur="2.8s" repeatCount="indefinite" />
                </ellipse>
                <ellipse cx="25" cy="25" rx="15.5" ry="7.2" transform="rotate(48 25 25)" stroke="#8fc9dd" opacity=".8">
                  <animateTransform attributeName="transform" type="rotate" from="48 25 25" to="408 25 25" dur="3.6s" repeatCount="indefinite" />
                </ellipse>
              </g>
              <g>
                <animateTransform attributeName="transform" type="rotate" from="0 25 25" to="360 25 25" dur="2.8s" repeatCount="indefinite" />
                <circle cx="25" cy="8.7" r="2" fill="#fff2a9" stroke="#fff" strokeWidth=".5" />
                <circle cx="41.5" cy="25" r="1.35" fill="#91d8ef" />
              </g>
              <g>
                <animateTransform attributeName="transform" type="rotate" from="360 25 25" to="0 25 25" dur="3.6s" repeatCount="indefinite" />
                <circle cx="25" cy="17.8" r="1.15" fill="#fff" />
              </g>
              <polygon points="25,16.5 34.2,21.7 34.2,32.3 25,37.5 15.8,32.3 15.8,21.7" fill="url(#sim-prism)" stroke="#fff" strokeWidth=".55">
                <animate attributeName="opacity" values=".82;1;.82" dur="1.8s" repeatCount="indefinite" />
              </polygon>
              <path d="M25 16.5 L25 37.5 M15.8 21.7 L34.2 32.3 M34.2 21.7 L15.8 32.3" fill="none" stroke="#ffffff" strokeOpacity=".55" strokeWidth=".45" />
              <text x="25" y="29" textAnchor="middle" fill="#17233f" fontFamily="Georgia, serif" fontSize="8.5" fontWeight="800">SIM</text>
            </svg>
          </button>
          <div>
            <strong style={{ display: 'block', fontFamily: 'Georgia, serif', fontSize: 20, fontWeight: 500, letterSpacing: '.3px' }}>SIM ERP</strong>
            <small style={{ display: 'block', color: '#b8c0d1', letterSpacing: 2.1, fontSize: 8, marginTop: 3 }}>ACADEMIC SYSTEM</small>
          </div>
        </div>
        <div style={{ padding: '24px 24px 9px', color: '#7f899d', fontSize: 9, letterSpacing: 2 }}>WORKSPACE</div>
        <nav style={{ padding: '4px 14px' }}>
          {navItems.map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => navigate(item.id)}
              style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 13, border: 0, borderLeft: section === item.id ? `3px solid ${palette.red}` : '3px solid transparent', borderRadius: 4, marginBottom: 4, padding: '12px 13px', background: section === item.id ? 'rgba(255,255,255,.08)' : 'transparent', color: section === item.id ? '#fff' : '#afb6c5', textAlign: 'left', cursor: 'pointer', fontWeight: section === item.id ? 700 : 500 }}
            >
              <span style={{ width: 18, textAlign: 'center', color: section === item.id ? palette.red : '#8f99ac' }}>{item.icon}</span>{item.label}
            </button>
          ))}
        </nav>
        <div style={{ position: 'absolute', bottom: 22, left: 24, right: 24, borderTop: '1px solid rgba(255,255,255,.09)', paddingTop: 16, color: '#8f99ac', fontSize: 11 }}>Academic year 2026–27</div>
      </aside>

      <div style={{ marginLeft: 240, width: 'calc(100% - 240px)', minHeight: '100vh' }}>
        <header style={{ height: 82, background: 'rgba(255,255,255,.96)', borderBottom: `1px solid ${palette.border}`, display: 'flex', alignItems: 'center', gap: 14, padding: '0 32px', position: 'sticky', top: 0, zIndex: 20 }}>
          <button type="button" onClick={() => setMobileMenu((open) => !open)} style={{ display: 'none', border: 0, background: 'transparent', fontSize: 22 }}>☰</button>
          <div style={{ color: palette.muted, background: '#f6f7f9', borderRadius: 999, padding: '10px 16px', width: 300, fontSize: 12 }}>⌕ &nbsp; Search your workspace</div>
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ color: palette.muted, fontSize: 18 }}>◇</span>
            <span style={{ width: 38, height: 38, borderRadius: '50%', background: palette.ink, color: '#fff', display: 'grid', placeItems: 'center', fontFamily: 'Georgia, serif' }}>T</span>
            <div><strong style={{ display: 'block', fontSize: 12 }}>Dr. Teacher</strong><small style={{ color: palette.muted }}>Faculty account</small></div>
          </div>
        </header>
        <main style={{ padding: '30px 34px 44px' }}>
          {section === 'dashboard' ? content : (
            <div>
              <h1 style={{ margin: '0 0 6px', fontSize: 32, lineHeight: 1.15, fontWeight: 800, textAlign: 'left' }}>{currentLabel}</h1>
              <p style={{ margin: '0 0 22px', color: palette.muted, fontSize: 13, lineHeight: 1.4, textAlign: 'left' }}>Home / Teacher / {currentLabel}</p>
              {content}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
