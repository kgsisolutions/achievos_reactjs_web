import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../../app/providers/AuthProvider'
import MyClasses from '../classes/MyClasses'
import ExamSchedule from '../examinations/ExamSchedule'
import Notifications from '../notifications/Notifications'
import StudentPerformance from '../Performance/StudentPerformance'
import MyProfile from '../profile/MyProfile'

type Section = 'dashboard' | 'classes' | 'examinations' | 'notifications' | 'performance' | 'profile'

const navItems: { id: Section; label: string; icon: string }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: '▦' },
  { id: 'classes', label: 'Classes', icon: '▤' },
  { id: 'examinations', label: 'Examinations', icon: '□' },
  { id: 'notifications', label: 'Notifications', icon: '◇' },
  { id: 'performance', label: 'Performance', icon: '⌁' },
  { id: 'profile', label: 'Profile', icon: '○' },
]

const c = {
  navy: '#151d2f',
  navy2: '#202a40',
  blue: '#3157d5',
  ink: '#20283a',
  muted: '#697386',
  border: '#e4e7ec',
  canvas: '#f5f6f8',
  surface: '#ffffff',
  red: '#a82a3a',
  green: '#16856b',
}

function Logo() {
  const [logoSequence, setLogoSequence] = useState(0)

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <button
        type="button"
        aria-label="Activate SIM ERP logo"
        title="Activate SIM ERP logo"
        onClick={() => setLogoSequence((sequence) => sequence + 1)}
        style={{ width: 50, height: 50, flex: '0 0 50px', border: 0, padding: 0, background: 'transparent', cursor: 'pointer', overflow: 'visible' }}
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
        <strong style={{ display: 'block', color: '#fff', fontFamily: 'Georgia, serif', fontSize: 18, fontWeight: 600, letterSpacing: '.3px' }}>SIM ERP</strong>
        <small style={{ display: 'block', color: '#abb5ca', fontSize: 7.5, letterSpacing: 2, marginTop: 3 }}>ACADEMIC SYSTEM</small>
      </div>
    </div>
  )
}

function Overview({ onNavigate, night }: { onNavigate: (section: Section) => void; night: boolean }) {
  const [activeMetric, setActiveMetric] = useState<string | null>(null)
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null)
  const pageInk = night ? '#edf2ff' : c.ink
  const pageMuted = night ? '#9ba9c4' : c.muted
  const pageSurface = night ? '#172033' : c.surface
  const pageBorder = night ? '#293650' : c.border
  const courses = [
    { title: 'Advanced Mathematics', code: 'MATH 401', group: 'Section A', color: '#315b93', accent: '#d9a84c', monogram: 'AM', students: 32, progress: 72 },
    { title: 'Applied Physics', code: 'PHY 302', group: 'Section B', color: '#765c88', accent: '#7bc3c5', monogram: 'AP', students: 30, progress: 64 },
    { title: 'Environmental Science', code: 'ENV 210', group: 'Section C', color: '#587c72', accent: '#cfb267', monogram: 'ES', students: 28, progress: 58 },
    { title: 'Computer Science', code: 'CS 250', group: 'Section A', color: '#4d668e', accent: '#78a6df', monogram: 'CS', students: 29, progress: 69 },
  ]
  const tasks = [
    ['Grade calculus assessment', 'MATH 401 · 32 submissions', 'Today'],
    ['Review laboratory reports', 'PHY 302 · 18 submissions', 'Tomorrow'],
    ['Publish science rubric', 'ENV 210 · Draft', '20 Dec'],
    ['Confirm examination roster', 'All assigned classes', '21 Dec'],
  ]

  return (
    <div style={{ maxWidth: 1460, margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 16, gap: 16 }}>
        <div>
          <p style={{ margin: '0 0 5px', color: pageMuted, fontSize: 12, letterSpacing: 1.2, fontWeight: 700 }}>ACADEMIC WORKSPACE · 2026–27</p>
          <h1 style={{ margin: 0, color: pageInk, fontSize: 32, lineHeight: 1.1, fontWeight: 600 }}>Dashboard</h1>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" onClick={() => alert('Academic term selector: 2026–27')} style={{ height: 38, padding: '0 14px', border: `1px solid ${c.border}`, borderRadius: 8, background: c.surface, color: c.ink, fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>Current term ▾</button>
          <button type="button" onClick={() => alert('Quick actions: create class, examination, or announcement')} style={{ height: 38, border: 0, borderRadius: 8, background: c.blue, color: '#fff', padding: '0 15px', fontSize: 12, fontWeight: 800, cursor: 'pointer' }}>+ Quick action</button>
        </div>
      </div>

      <section style={{ background: 'linear-gradient(105deg,#1d2947,#315783)', borderRadius: 10, color: '#fff', padding: '16px 18px', display: 'grid', gridTemplateColumns: '1fr repeat(3, auto)', gap: 22, alignItems: 'center', marginBottom: 16, boxShadow: '0 12px 30px rgba(29,41,71,.16)' }}>
        <div>
          <div style={{ color: '#dbe5f7', fontSize: 10, letterSpacing: 1.5, fontWeight: 800 }}>NEXT SESSION · 09:00</div>
          <strong style={{ display: 'block', fontFamily: 'Georgia, serif', fontSize: 19, marginTop: 4 }}>Advanced Mathematics</strong>
        </div>
        {[['Class', '10-A'], ['Room', '204'], ['Students', '32']].map(([label, value]) => (
          <div key={label} style={{ minWidth: 70 }}>
            <div style={{ color: '#bfcbe0', fontSize: 9, textTransform: 'uppercase', letterSpacing: 1 }}>{label}</div>
            <strong style={{ display: 'block', fontSize: 13, marginTop: 3 }}>{value}</strong>
          </div>
        ))}
      </section>

      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(140px, 1fr))', gap: 12, marginBottom: 20 }}>
        {[['6', 'Active classes'], ['184', 'Students'], ['4', 'Assessments'], ['82%', 'Average progress']].map(([value, label], index) => (
          <button
            type="button"
            key={label}
            onMouseEnter={() => setActiveMetric(label)}
            onMouseLeave={() => setActiveMetric(null)}
            onFocus={() => setActiveMetric(label)}
            onBlur={() => setActiveMetric(null)}
            style={{
              textAlign: 'left',
              background: activeMetric === label ? (night ? '#25365d' : '#eef3ff') : pageSurface,
              border: `2px solid ${activeMetric === label ? c.blue : pageBorder}`,
              borderRadius: 8,
              padding: '14px 16px',
              boxShadow: activeMetric === label ? `0 0 0 3px ${c.blue}24, 0 8px 24px rgba(49,87,213,.18)` : night ? '0 8px 24px rgba(0,0,0,.18)' : '0 4px 16px rgba(32,40,58,.035)',
              cursor: 'pointer',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <strong style={{ color: night ? '#ffffff' : '#20283a', fontSize: 26, lineHeight: 1, fontWeight: 800, textShadow: night ? '0 1px 8px rgba(0,0,0,.65)' : 'none' }}>{value}</strong>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: [c.blue, '#16856b', '#d6a84b', '#a82a3a'][index] }} />
            </div>
            <div style={{ color: pageMuted, fontSize: 12, marginTop: 7, fontWeight: 700 }}>{label}</div>
          </button>
        ))}
      </section>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 292px', gap: 22, alignItems: 'start' }}>
        <main>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', borderBottom: `1px solid ${pageBorder}`, marginBottom: 18, paddingBottom: 10 }}>
            <h2 style={{ margin: 0, color: pageInk, fontSize: 23, fontWeight: 600 }}>Published Classes <span style={{ color: pageMuted, fontWeight: 500 }}>(4)</span></h2>
            <button type="button" onClick={() => onNavigate('classes')} style={{ border: 0, background: 'transparent', color: c.blue, fontSize: 12, fontWeight: 800, cursor: 'pointer' }}>View all courses</button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(210px, 1fr))', gap: 16 }}>
            {courses.map((course) => (
              <article
                key={course.code}
                onMouseEnter={() => setSelectedCourse(course.code)}
                onMouseLeave={() => setSelectedCourse(null)}
                style={{
                  background: pageSurface,
                  border: `2px solid ${selectedCourse === course.code ? c.blue : pageBorder}`,
                  borderRadius: 7,
                  overflow: 'hidden',
                  boxShadow: selectedCourse === course.code ? `0 0 0 3px ${c.blue}22, 0 8px 24px rgba(49,87,213,.16)` : night ? '0 8px 24px rgba(0,0,0,.22)' : '0 5px 18px rgba(32,40,58,.09)',
                  cursor: 'pointer',
                }}
              >
                <div style={{ height: 104, background: `linear-gradient(135deg, ${course.color} 0%, #263856 100%)`, position: 'relative', padding: 13, overflow: 'hidden' }}>
                  <div style={{ position: 'absolute', width: 118, height: 118, borderRadius: '50%', border: `17px solid ${course.accent}22`, right: -42, top: -52 }} />
                  <span style={{ color: '#fff', fontSize: 23, fontFamily: 'Georgia, serif', fontWeight: 700, letterSpacing: '.5px' }}>{course.monogram}</span>
                  <button type="button" aria-label="Course options" onClick={() => alert(`${course.title} course options`)} style={{ position: 'absolute', right: 10, top: 8, border: 0, background: 'transparent', color: '#fff', fontSize: 20, cursor: 'pointer' }}>⋮</button>
                  <span style={{ position: 'absolute', right: 13, bottom: 10, color: 'rgba(255,255,255,.82)', fontSize: 11 }}>{course.students} students</span>
                </div>
                <div style={{ minHeight: 142, padding: '13px 15px 10px' }}>
                  <strong style={{ display: 'block', color: c.ink, fontSize: 15, lineHeight: 1.25, fontWeight: 700, textAlign: 'left' }}>{course.title}</strong>
                  <div style={{ color: c.muted, fontSize: 12, marginTop: 4, textAlign: 'left' }}>{course.code} · {course.group}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: c.muted, fontSize: 10, marginTop: 11 }}>
                    <span>Term progress</span><strong style={{ color: c.ink }}>{course.progress}%</strong>
                  </div>
                  <div style={{ height: 4, background: '#edf0f4', borderRadius: 999, marginTop: 5, overflow: 'hidden' }}>
                    <div style={{ width: `${course.progress}%`, height: '100%', background: course.accent, borderRadius: 999 }} />
                  </div>
                  <div style={{ display: 'flex', gap: 20, borderTop: `1px solid ${c.border}`, marginTop: 10, paddingTop: 9, color: '#7a8499', fontSize: 13 }}>
                    <span title="Content">▤</span><span title="Announcements">◇</span><span title="Assignments">▣</span><span title="Files">▱</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </main>

        <aside style={{ display: 'grid', gap: 16 }}>
          <section style={{ background: pageSurface, border: `1px solid ${pageBorder}`, borderRadius: 5, padding: 18 }}>
            <h2 style={{ margin: '0 0 8px', color: pageInk, fontSize: 18, fontWeight: 500 }}>To Do</h2>
            {tasks.map(([title, subject, due], index) => (
              <div key={title} style={{ display: 'grid', gridTemplateColumns: '22px 1fr', gap: 8, borderTop: `1px solid ${c.border}`, padding: '12px 0' }}>
                <span style={{ width: 18, height: 18, display: 'grid', placeItems: 'center', borderRadius: '50%', background: c.blue, color: '#fff', fontSize: 10, fontWeight: 700 }}>{index + 1}</span>
                <div>
                  <strong style={{ display: 'block', color: '#2778bc', fontSize: 13, lineHeight: 1.25, fontWeight: 500 }}>{title}</strong>
                  <span style={{ display: 'block', color: c.muted, fontSize: 11.5, lineHeight: 1.35, marginTop: 3 }}>{subject}</span>
                  <span style={{ display: 'block', color: c.muted, fontSize: 11, marginTop: 3 }}>{due}</span>
                </div>
              </div>
            ))}
            <button type="button" onClick={() => alert('Opening all priority tasks')} style={{ border: 0, background: 'transparent', color: c.blue, padding: '4px 0 0', fontSize: 12, cursor: 'pointer' }}>10 more…</button>
          </section>
          <section style={{ background: pageSurface, border: `1px solid ${pageBorder}`, borderRadius: 5, padding: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <h2 style={{ margin: 0, color: pageInk, fontSize: 18, fontWeight: 500 }}>Coming Up</h2>
              <button type="button" onClick={() => onNavigate('examinations')} style={{ border: 0, background: 'transparent', color: c.blue, fontSize: 11, cursor: 'pointer' }}>View Calendar</button>
            </div>
            <div style={{ borderLeft: `3px solid ${c.blue}`, padding: '2px 0 2px 10px' }}>
              <strong style={{ display: 'block', color: c.ink, fontSize: 13 }}>Physics Mid Term</strong>
              <span style={{ display: 'block', color: c.muted, fontSize: 11.5, marginTop: 4 }}>PHY 302 · 21 Dec, 11:00</span>
            </div>
          </section>
        </aside>
      </div>
    </div>
  )
}

export default function Dashboard() {
  const { logout } = useAuth()
  const navigateTo = useNavigate()
  const sectionFromHash = (): Section => {
    const value = window.location.hash.replace('#', '') as Section
    return navItems.some((item) => item.id === value) ? value : 'dashboard'
  }
  const [section, setSection] = useState<Section>(sectionFromHash)
  const [, setMobileMenu] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [night, setNight] = useState(() => {
    try { return localStorage.getItem('sim-erp-teacher-night') === 'true' } catch { return false }
  })

  useEffect(() => {
    try { localStorage.setItem('sim-erp-teacher-night', String(night)) } catch {}
  }, [night])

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

  const handleLogout = () => {
    logout()
    navigateTo('/login', { replace: true })
  }

  const content = {
    dashboard: <Overview onNavigate={navigate} night={night} />,
    classes: <MyClasses night={night} />,
    examinations: <ExamSchedule night={night} />,
    notifications: <Notifications night={night} />,
    performance: <StudentPerformance night={night} />,
    profile: <MyProfile night={night} />,
  }[section]
  const currentLabel = navItems.find((item) => item.id === section)?.label ?? 'Dashboard'

  return (
    <div style={{ minHeight: '100vh', background: night ? '#0d1424' : c.canvas, color: night ? '#edf2ff' : c.ink, fontFamily: 'Arial, sans-serif', display: 'flex' }}>
      <aside style={{ width: 224, flex: '0 0 224px', height: '100vh', background: c.navy, color: '#fff', position: 'fixed', inset: '0 auto 0 0', zIndex: 30, overflowY: 'auto', overscrollBehavior: 'contain' }}>
        <div style={{ minHeight: 82, display: 'flex', alignItems: 'center', padding: '0 18px', borderBottom: '1px solid rgba(255,255,255,.09)' }}><Logo /></div>
        <div style={{ padding: '20px 20px 8px', color: '#7f899d', fontSize: 9, letterSpacing: 2 }}>WORKSPACE</div>
        <nav style={{ padding: '4px 12px' }}>
          {navItems.map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => navigate(item.id)}
              style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 12, border: 0, borderLeft: section === item.id ? `4px solid #d59b48` : '4px solid transparent', borderRadius: 5, marginBottom: 3, padding: '13px 13px', background: section === item.id ? '#3157d5' : 'transparent', color: section === item.id ? '#fff' : '#b3bccd', textAlign: 'left', cursor: 'pointer', fontSize: 14, fontWeight: section === item.id ? 800 : 500, boxShadow: section === item.id ? '0 6px 18px rgba(49,87,213,.38)' : 'none' }}
            >
              <span style={{ width: 18, textAlign: 'center', color: section === item.id ? '#fff' : '#8791a5' }}>{item.icon}</span>{item.label}
            </button>
          ))}
        </nav>
        <div style={{ position: 'absolute', bottom: 18, left: 20, right: 20, borderTop: '1px solid rgba(255,255,255,.09)', paddingTop: 14, color: '#8791a5', fontSize: 10 }}>Academic year 2026–27</div>
      </aside>

      <div style={{ marginLeft: 224, width: 'calc(100% - 224px)', minHeight: '100vh' }}>
        <header style={{ height: 82, background: night ? '#111827' : 'rgba(255,255,255,.97)', color: night ? '#edf2ff' : c.ink, borderBottom: `1px solid ${night ? '#293650' : c.border}`, display: 'flex', alignItems: 'center', gap: 14, padding: '0 30px', position: 'sticky', top: 0, zIndex: 20 }}>
          <button type="button" onClick={() => setMobileMenu((open) => !open)} style={{ display: 'none', border: 0, background: 'transparent', fontSize: 22 }}>☰</button>
          <input
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && searchQuery.trim()) alert(`Searching teacher workspace for "${searchQuery.trim()}"`)
            }}
            placeholder="⌕  Search courses, students, exams"
            aria-label="Search teacher workspace"
            style={{ color: c.ink, background: '#f6f7f9', border: 0, outline: 'none', borderRadius: 999, width: 300, padding: '10px 14px', fontSize: 12 }}
          />
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 11 }}>
            <button type="button" onClick={() => setNight((value) => !value)} title={night ? 'Switch to day mode' : 'Switch to night mode'} aria-label={night ? 'Switch to day mode' : 'Switch to night mode'} style={{ width: 34, height: 34, border: `1px solid ${night ? '#3a4968' : c.border}`, borderRadius: '50%', background: night ? '#1b2742' : '#fff', color: night ? '#f6cf72' : '#65728a', cursor: 'pointer', fontSize: 16 }}>
              {night ? '☀' : '☾'}
            </button>
            <button type="button" title="Notifications" onClick={() => navigate('notifications')} style={{ border: 0, background: 'transparent', color: night ? '#b8c4db' : c.muted, fontSize: 18, cursor: 'pointer' }}>◇</button>
            <button type="button" onClick={() => navigate('profile')} style={{ border: 0, background: 'transparent', display: 'flex', alignItems: 'center', gap: 11, cursor: 'pointer', color: night ? '#ffffff' : c.ink, padding: '4px', borderRadius: 8 }}>
              <span style={{ width: 36, height: 36, borderRadius: '50%', background: c.navy2, color: '#fff', display: 'grid', placeItems: 'center', fontFamily: 'Georgia, serif' }}>T</span>
              <span style={{ textAlign: 'left' }}><strong style={{ display: 'block', fontSize: 12, color: night ? '#ffffff' : c.ink, fontWeight: 800 }}>Dr. Teacher</strong><small style={{ display: 'block', color: night ? '#b8c4db' : c.muted, marginTop: 2 }}>Faculty account</small></span>
            </button>
            <button type="button" onClick={handleLogout} title="Sign out" style={{ height: 34, border: `1px solid ${night ? '#6a4050' : c.border}`, borderRadius: 7, background: night ? '#281d31' : '#fff', color: night ? '#ff8795' : c.red, padding: '0 11px', fontSize: 12, fontWeight: 800, cursor: 'pointer' }}>Sign out</button>
          </div>
        </header>
        <main style={{ padding: '24px 30px 40px' }}>
          {section === 'dashboard' ? content : (
            <div style={{ maxWidth: 1460, margin: '0 auto' }}>
              <h1 style={{ margin: '0 0 6px', color: night ? '#edf2ff' : c.ink, fontSize: 30, fontWeight: 500 }}>{currentLabel}</h1>
              <p style={{ margin: '0 0 22px', color: night ? '#9ba9c4' : c.muted, fontSize: 13 }}>Home / Teacher / {currentLabel}</p>
              {content}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
