import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../../app/providers/AuthProvider'
import MyClasses from '../classes/MyClasses'
import ExamSchedule from '../examinations/ExamSchedule'
import Notifications from '../notifications/Notifications'
import StudentPerformance from '../Performance/StudentPerformance'
import MyProfile from '../profile/MyProfile'
import Attendance from '../attendance/Attendance'
import StudentList from '../students/StudentList'
import MySubjects from '../subjects/MySubjects'
import QuestionList from '../question-bank/QuestionList'
import Reports from '../reports/Reports'

type Section = 'dashboard' | 'classes' | 'students' | 'subjects' | 'question-bank' | 'examinations' | 'attendance' | 'reports' | 'notifications' | 'performance' | 'profile'

const navItems: { id: Section; label: string; icon: string }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: '▦' },
  { id: 'classes', label: 'Classes', icon: '▱' },
  { id: 'students', label: 'Students', icon: '♙' },
  { id: 'subjects', label: 'Subjects', icon: '◇' },
  { id: 'question-bank', label: 'Question Bank', icon: '?' },
  { id: 'examinations', label: 'Examinations', icon: '▣' },
  { id: 'attendance', label: 'Attendance', icon: '✓' },
  { id: 'reports', label: 'Reports', icon: '▥' },
  { id: 'notifications', label: 'Notifications', icon: '♢' },
  { id: 'performance', label: 'Performance', icon: '⌁' },
  { id: 'profile', label: 'Profile', icon: '○' },
]

const pageDescriptions: Record<Section, string> = {
  dashboard: '',
  classes: 'Monitor section enrollment, attendance, and academic progress.',
  students: 'Review learner records and identify students who may benefit from support.',
  subjects: 'Manage course coverage, progress, and learning resources.',
  'question-bank': 'Curate assessment items by course, question type, and difficulty.',
  examinations: 'Coordinate assessments and keep examination schedules clear.',
  attendance: 'Take and review daily attendance for each course cohort.',
  reports: 'Compare academic outcomes, engagement, and learner support needs.',
  notifications: 'Stay current with assessment, coursework, and class updates.',
  performance: 'Track achievement and attendance patterns across courses.',
  profile: 'Review your faculty details and teaching responsibilities.',
}

const c = {
  navy: '#151d2f',
  navy2: '#14233b',
  blue: '#3157d5',
  ink: 'var(--teacher-ink)',
  muted: 'var(--teacher-muted)',
  border: 'var(--teacher-border)',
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
        <small style={{ display: 'block', color: '#abb5ca', fontSize: 7.5, letterSpacing: 1.5, marginTop: 3 }}>TEACHER PORTAL</small>
      </div>
    </div>
  )
}

function Overview({ onNavigate, night }: { onNavigate: (section: Section) => void; night: boolean }) {
  const [activeMetric, setActiveMetric] = useState<string | null>(null)
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null)
  const [activeQuickAccess, setActiveQuickAccess] = useState<string | null>(null)
  const [activeTask, setActiveTask] = useState<string | null>(null)
  const [reportHighlighted, setReportHighlighted] = useState(false)
  const [selectedTerm, setSelectedTerm] = useState(() => {
    try {
      return localStorage.getItem('sim-erp-teacher-term') || '2026–27'
    } catch {
      return '2026–27'
    }
  })
  const [termMenuOpen, setTermMenuOpen] = useState(false)
  const [quickActionsOpen, setQuickActionsOpen] = useState(false)
  const [quickActionModal, setQuickActionModal] = useState<'class' | 'examination' | 'announcement' | null>(null)
  const [actionName, setActionName] = useState('')
  const [actionDetails, setActionDetails] = useState('')
  const [actionDate, setActionDate] = useState('')
  const [actionSaved, setActionSaved] = useState(false)
  const controlsRef = useRef<HTMLDivElement>(null)
  const pageInk = 'var(--teacher-ink)'
  const pageMuted = 'var(--teacher-muted)'
  const pageSurface = 'var(--teacher-surface)'
  const pageBorder = 'var(--teacher-border)'
  const menuSurface = night ? 'var(--teacher-surface-solid)' : '#fff'
  const menuBorder = 'var(--teacher-border)'

  useEffect(() => {
    const closeMenus = (event: MouseEvent) => {
      if (!controlsRef.current?.contains(event.target as Node)) {
        setTermMenuOpen(false)
        setQuickActionsOpen(false)
      }
    }
    const closeMenusWithEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setTermMenuOpen(false)
        setQuickActionsOpen(false)
        setQuickActionModal(null)
      }
    }
    document.addEventListener('mousedown', closeMenus)
    document.addEventListener('keydown', closeMenusWithEscape)
    return () => {
      document.removeEventListener('mousedown', closeMenus)
      document.removeEventListener('keydown', closeMenusWithEscape)
    }
  }, [])

  const courses = [
    { title: 'Advanced Mathematics', code: 'MATH 401', group: 'Section A', color: '#315b93', accent: '#d9a84c', monogram: 'AM', students: 32, progress: 72 },
    { title: 'Applied Physics', code: 'PHY 302', group: 'Section B', color: '#765c88', accent: '#7bc3c5', monogram: 'AP', students: 30, progress: 64 },
    { title: 'Environmental Science', code: 'ENV 210', group: 'Section C', color: '#587c72', accent: '#cfb267', monogram: 'ES', students: 28, progress: 58 },
    { title: 'Computer Science', code: 'CS 250', group: 'Section A', color: '#4d668e', accent: '#78a6df', monogram: 'CS', students: 34, progress: 69 },
  ]
  const tasks = [
    ['Grade calculus assessment', 'MATH 401 · 32 submissions', 'Today', 'examinations'],
    ['Review laboratory reports', 'PHY 302 · 18 submissions', 'Tomorrow', 'notifications'],
    ['Add questions to Question Bank', 'Multiple subjects', 'This week', 'question-bank'],
  ]

  return (
    <div className="teacher-overview" style={{ maxWidth: 1460, margin: '0 auto' }}>
      <div className="teacher-overview-header" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 16, gap: 16 }}>
        <div>
          <p style={{ margin: '0 0 5px', color: pageMuted, fontSize: 12, letterSpacing: 1.2, fontWeight: 700 }}>ACADEMIC WORKSPACE · {selectedTerm}</p>
          <h1 style={{ margin: 0, color: pageInk, fontSize: 32, lineHeight: 1.1, fontWeight: 600 }}>Dashboard</h1>
        </div>
        <div ref={controlsRef} style={{ display: 'flex', gap: 8, position: 'relative', zIndex: 20 }}>
          <div style={{ position: 'relative' }}>
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={termMenuOpen}
              onClick={() => {
                setTermMenuOpen((open) => !open)
                setQuickActionsOpen(false)
              }}
              style={{ height: 38, padding: '0 14px', border: `1px solid ${night ? 'var(--teacher-border-strong)' : c.border}`, borderRadius: 8, background: night ? 'var(--teacher-surface-2)' : 'var(--teacher-surface)', color: c.ink, fontSize: 12, fontWeight: 700, cursor: 'pointer' }}
            >
              Current term ▾
            </button>
            {termMenuOpen && (
              <div role="menu" aria-label="Academic terms" style={{ position: 'absolute', top: 44, right: 0, width: 180, padding: 6, border: `1px solid ${menuBorder}`, borderRadius: 8, background: menuSurface, boxShadow: '0 12px 30px rgba(20,29,47,.22)' }}>
                {['2026–27', '2025–26', '2024–25'].map((term) => (
                  <button
                    key={term}
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setSelectedTerm(term)
                      try {
                        localStorage.setItem('sim-erp-teacher-term', term)
                      } catch {}
                      window.dispatchEvent(new Event('sim-erp-data-updated'))
                      setTermMenuOpen(false)
                    }}
                    style={{ width: '100%', height: 36, border: 0, borderRadius: 6, background: term === selectedTerm ? (night ? 'var(--teacher-surface-2)' : 'var(--teacher-primary-soft)') : 'transparent', color: pageInk, textAlign: 'left', padding: '0 10px', fontSize: 12, fontWeight: term === selectedTerm ? 800 : 600, cursor: 'pointer' }}
                  >
                    {term === selectedTerm ? '✓ ' : ''}{term}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div style={{ position: 'relative' }}>
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={quickActionsOpen}
              onClick={() => {
                setQuickActionsOpen((open) => !open)
                setTermMenuOpen(false)
              }}
              style={{ height: 38, border: 0, borderRadius: 8, background: c.blue, color: '#fff', padding: '0 15px', fontSize: 12, fontWeight: 800, cursor: 'pointer' }}
            >
              + Quick action
            </button>
            {quickActionsOpen && (
              <div role="menu" aria-label="Quick actions" style={{ position: 'absolute', top: 44, right: 0, width: 210, padding: 6, border: `1px solid ${menuBorder}`, borderRadius: 8, background: menuSurface, boxShadow: '0 12px 30px rgba(20,29,47,.22)' }}>
                {[
                  ['Create class', 'class'],
                  ['Add examination', 'examination'],
                  ['Create announcement', 'announcement'],
                ].map(([label, action]) => (
                  <button
                    key={label}
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setQuickActionsOpen(false)
                      setActionName('')
                      setActionDetails('')
                      setActionDate('')
                      setActionSaved(false)
                      setQuickActionModal(action as 'class' | 'examination' | 'announcement')
                    }}
                    style={{ width: '100%', minHeight: 38, border: 0, borderRadius: 6, background: 'transparent', color: pageInk, textAlign: 'left', padding: '8px 10px', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <section className="teacher-next-session" style={{ background: 'linear-gradient(105deg,#1d2947,#315783)', borderRadius: 10, color: '#fff', padding: '16px 18px', display: 'grid', gridTemplateColumns: '1fr repeat(3, auto)', gap: 22, alignItems: 'center', marginBottom: 16, boxShadow: '0 12px 30px rgba(29,41,71,.16)' }}>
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

      <section className="teacher-metrics" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(140px, 1fr))', gap: 12, marginBottom: 20 }}>
        {[['6', 'Active classes', 'classes'], ['184', 'Students', 'students'], ['4', 'Assessments', 'examinations'], ['82%', 'Average progress', 'performance']].map(([value, label, target], index) => (
          <button
            type="button"
            key={label}
            onClick={() => onNavigate(target as Section)}
            onMouseEnter={() => setActiveMetric(label)}
            onMouseLeave={() => setActiveMetric(null)}
            onFocus={() => setActiveMetric(label)}
            onBlur={() => setActiveMetric(null)}
            style={{
              textAlign: 'left',
              background: activeMetric === label ? (night ? 'var(--teacher-surface-2)' : 'var(--teacher-primary-soft)') : pageSurface,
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

      <div className="teacher-super-dashboard-grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(280px, .85fr)', gap: 18, alignItems: 'start' }}>
        <main>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', borderBottom: `1px solid ${pageBorder}`, marginBottom: 18, paddingBottom: 10 }}>
            <h2 style={{ margin: 0, color: pageInk, fontSize: 23, fontWeight: 600 }}>Published Classes <span style={{ color: pageMuted, fontWeight: 500 }}>(4)</span></h2>
            <button type="button" onClick={() => onNavigate('classes')} style={{ border: 0, background: 'transparent', color: c.blue, fontSize: 12, fontWeight: 800, cursor: 'pointer' }}>View all courses</button>
          </div>
          <div className="teacher-course-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(150px, 1fr))', gap: 16 }}>
            {courses.map((course) => (
              <article
                key={course.code}
                onClick={() => onNavigate('classes')}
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
                  <button type="button" aria-label="Course options" onClick={(event) => { event.stopPropagation(); alert(`${course.title} course options`) }} style={{ position: 'absolute', right: 10, top: 8, border: 0, background: 'transparent', color: '#fff', fontSize: 20, cursor: 'pointer' }}>⋮</button>
                  <span style={{ position: 'absolute', right: 13, bottom: 10, color: 'rgba(255,255,255,.82)', fontSize: 11 }}>{course.students} students</span>
                </div>
                <div style={{ minHeight: 142, padding: '13px 15px 10px' }}>
                  <strong style={{ display: 'block', color: pageInk, fontSize: 15, lineHeight: 1.25, fontWeight: 700, textAlign: 'left' }}>{course.title}</strong>
                  <div style={{ color: pageMuted, fontSize: 12, marginTop: 4, textAlign: 'left' }}>{course.code} · {course.group}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: pageMuted, fontSize: 10, marginTop: 11 }}>
                    <span>Term progress</span><strong style={{ color: pageInk }}>{course.progress}%</strong>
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
          <h2 style={{ margin: '34px 0 16px', color: pageInk, fontSize: 23, fontWeight: 600 }}>Quick Access</h2>
          <div className="teacher-quick-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(150px, 1fr))', gap: 16 }}>
            {[
              ['Question Bank', 'Create, manage & organize questions', '▨', '#7775df'],
              ['Reports', 'View academic & performance reports', '▥', '#2d86c9'],
              ['Students', 'Manage student records & progress', '♙', '#3b82cc'],
              ['Subjects', 'Create & manage subjects', '▱', '#b27a16'],
            ].map(([title, description, icon, color]) => (
              <button
                key={title}
                type="button"
                onMouseEnter={() => setActiveQuickAccess(title)}
                onMouseLeave={() => setActiveQuickAccess(null)}
                onFocus={() => setActiveQuickAccess(title)}
                onBlur={() => setActiveQuickAccess(null)}
                onClick={() => onNavigate(title === 'Question Bank' ? 'question-bank' : title === 'Reports' ? 'reports' : title === 'Students' ? 'students' : 'subjects')}
                style={{ minHeight: 128, textAlign: 'left', border: `2px solid ${activeQuickAccess === title ? c.blue : pageBorder}`, borderRadius: 8, padding: 16, background: activeQuickAccess === title ? (night ? 'var(--teacher-surface-2)' : 'var(--teacher-primary-soft)') : pageSurface, color: pageInk, cursor: 'pointer', boxShadow: activeQuickAccess === title ? `0 0 0 3px ${c.blue}33, 0 8px 24px rgba(49,87,213,.18)` : night ? '0 10px 24px rgba(0,0,0,.16)' : '0 5px 18px rgba(32,40,58,.08)', transform: activeQuickAccess === title ? 'translateY(-2px)' : 'none', transition: 'all .16s ease' }}
              >
                <span style={{ display: 'grid', placeItems: 'center', width: 48, height: 48, borderRadius: 8, background: color, color: '#fff', fontSize: 24, marginBottom: 12 }}>{icon}</span>
                <strong style={{ display: 'block', fontSize: 14 }}>{title}</strong>
                <span style={{ display: 'block', color: pageMuted, fontSize: 11, lineHeight: 1.35, marginTop: 4 }}>{description}</span>
              </button>
            ))}
          </div>
        </main>

        <aside style={{ display: 'grid', gap: 16 }}>
          <section
            style={{ background: activeTask ? (night ? 'var(--teacher-surface-2)' : 'var(--teacher-primary-soft)') : pageSurface, border: `1px solid ${activeTask ? c.blue : pageBorder}`, borderRadius: 5, padding: 18, boxShadow: activeTask ? `0 0 0 2px ${c.blue}33` : 'none', transition: 'all .16s ease' }}
          >
            <h2 style={{ margin: '0 0 8px', color: pageInk, fontSize: 18, fontWeight: 500 }}>To Do</h2>
            {tasks.map(([title, subject, due, target], index) => (
              <button
                type="button"
                key={title}
                onMouseEnter={() => setActiveTask(title)}
                onMouseLeave={() => setActiveTask(null)}
                onFocus={() => setActiveTask(title)}
                onBlur={() => setActiveTask(null)}
                onClick={() => onNavigate(target as Section)}
                style={{ width: '100%', display: 'grid', gridTemplateColumns: '22px 1fr', gap: 8, border: 0, borderTop: `1px solid ${activeTask === title ? c.blue : c.border}`, padding: '12px 6px', background: activeTask === title ? (night ? '#314878' : '#e1ebff') : 'transparent', textAlign: 'left', cursor: 'pointer', borderRadius: 4 }}
              >
                <span style={{ width: 18, height: 18, display: 'grid', placeItems: 'center', borderRadius: '50%', background: c.blue, color: '#fff', fontSize: 10, fontWeight: 700 }}>{index + 1}</span>
                <div>
                  <strong style={{ display: 'block', color: '#2778bc', fontSize: 13, lineHeight: 1.25, fontWeight: 500 }}>{title}</strong>
                  <span style={{ display: 'block', color: c.muted, fontSize: 11.5, lineHeight: 1.35, marginTop: 3 }}>{subject}</span>
                  <span style={{ display: 'block', color: c.muted, fontSize: 11, marginTop: 3 }}>{due}</span>
                </div>
              </button>
            ))}
            <button type="button" onClick={() => onNavigate('notifications')} style={{ border: 0, background: 'transparent', color: c.blue, padding: '4px 0 0', fontSize: 12, cursor: 'pointer' }}>10 more…</button>
          </section>
          <section
            role="button"
            tabIndex={0}
            onClick={() => onNavigate('reports')}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') onNavigate('reports')
            }}
            onMouseEnter={() => setReportHighlighted(true)}
            onMouseLeave={() => setReportHighlighted(false)}
            onFocus={() => setReportHighlighted(true)}
            onBlur={() => setReportHighlighted(false)}
            style={{ background: reportHighlighted ? (night ? 'var(--teacher-surface-2)' : 'var(--teacher-primary-soft)') : pageSurface, border: `1px solid ${reportHighlighted ? c.blue : pageBorder}`, borderRadius: 5, padding: 18, cursor: 'pointer', boxShadow: reportHighlighted ? `0 0 0 3px ${c.blue}33, 0 8px 24px rgba(49,87,213,.16)` : 'none', transition: 'all .16s ease' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <h2 style={{ margin: 0, color: pageInk, fontSize: 18, fontWeight: 500 }}>Reports Overview</h2>
              <button type="button" onClick={() => onNavigate('reports')} style={{ border: `1px solid ${pageBorder}`, borderRadius: 6, background: night ? 'var(--teacher-surface-2)' : 'var(--teacher-surface)', color: pageInk, fontSize: 10, padding: '7px 9px', cursor: 'pointer' }}>This Term ▾</button>
            </div>
            <strong style={{ display: 'block', color: pageInk, fontSize: 13, marginBottom: 8 }}>Class Performance (Avg %)</strong>
            <svg viewBox="0 0 260 178" role="img" aria-label="Class performance bar chart" style={{ width: '100%', display: 'block', overflow: 'visible' }}>
              {[['100%', 18], ['80%', 43], ['60%', 68], ['40%', 93], ['20%', 118], ['0%', 143]].map(([label, y]) => (
                <g key={String(label)}>
                  <text x="0" y={Number(y) + 4} fill={pageMuted} fontSize="10">{String(label)}</text>
                  <line x1="35" y1={Number(y)} x2="256" y2={Number(y)} stroke={night ? '#35415a' : '#dfe3ea'} strokeWidth="1" />
                </g>
              ))}
              <line x1="35" y1="143" x2="256" y2="143" stroke={night ? '#59647a' : '#9ca5b5'} strokeWidth="1" />
              {[
                { label: 'AM', value: 85, x: 43, color: '#8273ef', height: 106 },
                { label: 'AP', value: 78, x: 93, color: '#27aee1', height: 98 },
                { label: 'ES', value: 82, x: 143, color: '#22c6a8', height: 103 },
                { label: 'CS', value: 88, x: 193, color: '#e2a43a', height: 110 },
              ].map((bar) => (
                <g key={bar.label}>
                  <rect x={bar.x} y={143 - bar.height} width="38" height={bar.height} fill={bar.color} />
                  <text x={bar.x + 19} y={134 - bar.height} fill={pageInk} fontSize="10" fontWeight="700" textAnchor="middle">{bar.value}%</text>
                  <text x={bar.x + 19} y="164" fill={pageInk} fontSize="11" textAnchor="middle">{bar.label}</text>
                </g>
              ))}
            </svg>
          </section>
        </aside>
      </div>

      {quickActionModal && (
        <div
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setQuickActionModal(null)
          }}
          style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'grid', placeItems: 'center', background: 'rgba(7,12,24,.62)', padding: 20 }}
        >
          <form
            onSubmit={(event) => {
              event.preventDefault()
              if (!actionName.trim()) return
              try {
                const storageKey = `sim-erp-teacher-${quickActionModal}`
                const existing = JSON.parse(localStorage.getItem(storageKey) || '[]') as unknown[]
                localStorage.setItem(storageKey, JSON.stringify([
                  ...existing,
                  { name: actionName.trim(), details: actionDetails.trim(), date: actionDate, term: selectedTerm, createdAt: new Date().toISOString() },
                ]))
              } catch {
                // The confirmation remains visible even if browser storage is unavailable.
              }
              window.dispatchEvent(new Event('sim-erp-data-updated'))
              setActionSaved(true)
            }}
            style={{ width: 'min(480px, 100%)', border: `1px solid ${menuBorder}`, borderRadius: 10, background: menuSurface, color: pageInk, boxShadow: '0 24px 70px rgba(0,0,0,.38)', padding: 20 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
              <h2 style={{ margin: 0, fontSize: 20 }}>
                {quickActionModal === 'class' ? 'Create class' : quickActionModal === 'examination' ? 'Add examination' : 'Create announcement'}
              </h2>
              <button type="button" aria-label="Close" onClick={() => setQuickActionModal(null)} style={{ width: 32, height: 32, border: `1px solid ${menuBorder}`, borderRadius: 6, background: 'transparent', color: pageInk, cursor: 'pointer' }}>×</button>
            </div>

            {actionSaved ? (
              <div style={{ marginTop: 18 }}>
                <div style={{ borderRadius: 8, background: night ? '#1f3d35' : '#eaf7f2', color: night ? '#8ee7c4' : '#176b53', padding: 14, fontSize: 13, fontWeight: 700 }}>
                  {quickActionModal === 'class' ? 'Class' : quickActionModal === 'examination' ? 'Examination' : 'Announcement'} created: {actionName}
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 18 }}>
                  <button type="button" onClick={() => setQuickActionModal(null)} style={{ height: 38, border: 0, borderRadius: 7, background: c.blue, color: '#fff', padding: '0 16px', fontWeight: 800, cursor: 'pointer' }}>Done</button>
                </div>
              </div>
            ) : (
              <div style={{ display: 'grid', gap: 14, marginTop: 18 }}>
                <label style={{ display: 'grid', gap: 6, fontSize: 12, fontWeight: 700 }}>
                  {quickActionModal === 'class' ? 'Class name' : quickActionModal === 'examination' ? 'Examination name' : 'Announcement title'}
                  <input required value={actionName} onChange={(event) => setActionName(event.target.value)} style={{ height: 38, border: `1px solid ${menuBorder}`, borderRadius: 7, background: pageSurface, color: pageInk, padding: '0 10px' }} />
                </label>
                <label style={{ display: 'grid', gap: 6, fontSize: 12, fontWeight: 700 }}>
                  {quickActionModal === 'announcement' ? 'Message' : 'Details'}
                  <textarea value={actionDetails} onChange={(event) => setActionDetails(event.target.value)} rows={4} style={{ resize: 'vertical', border: `1px solid ${menuBorder}`, borderRadius: 7, background: pageSurface, color: pageInk, padding: 10 }} />
                </label>
                {quickActionModal === 'examination' && (
                  <label style={{ display: 'grid', gap: 6, fontSize: 12, fontWeight: 700 }}>
                    Date
                    <input type="date" value={actionDate} onChange={(event) => setActionDate(event.target.value)} style={{ height: 38, border: `1px solid ${menuBorder}`, borderRadius: 7, background: pageSurface, color: pageInk, padding: '0 10px' }} />
                  </label>
                )}
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 4 }}>
                  <button type="button" onClick={() => setQuickActionModal(null)} style={{ height: 38, border: `1px solid ${menuBorder}`, borderRadius: 7, background: 'transparent', color: pageInk, padding: '0 14px', fontWeight: 700, cursor: 'pointer' }}>Cancel</button>
                  <button type="submit" style={{ height: 38, border: 0, borderRadius: 7, background: c.blue, color: '#fff', padding: '0 14px', fontWeight: 800, cursor: 'pointer' }}>Save</button>
                </div>
              </div>
            )}
          </form>
        </div>
      )}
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
  const [mobileMenu, setMobileMenu] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [night, setNight] = useState(() => {
    try {
      const saved = localStorage.getItem('sim-erp-teacher-night')
      return saved === null ? false : saved === 'true'
    } catch { return false }
  })

  useEffect(() => {
    try { localStorage.setItem('sim-erp-teacher-night', String(night)) } catch {}
  }, [night])

  useEffect(() => {
    const handleHashChange = () => setSection(sectionFromHash())
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    if (!notificationsOpen && !profileOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setNotificationsOpen(false)
        setProfileOpen(false)
      }
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [notificationsOpen, profileOpen])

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
    students: <StudentList night={night} />,
    subjects: <MySubjects night={night} />,
    'question-bank': <QuestionList night={night} />,
    examinations: <ExamSchedule night={night} />,
    attendance: <Attendance night={night} />,
    reports: <Reports night={night} />,
    notifications: <Notifications night={night} />,
    performance: <StudentPerformance night={night} />,
    profile: <MyProfile night={night} />,
  }[section]
  const currentLabel = navItems.find((item) => item.id === section)?.label ?? 'Dashboard'

  return (
    <div className={`teacher-super-design${mobileMenu ? ' is-mobile-open' : ''}`} data-night={night ? 'true' : 'false'} style={{ minHeight: '100vh', background: night ? '#071120' : '#f3f5f8', color: night ? '#edf2ff' : c.ink, fontFamily: 'Inter, Arial, sans-serif', display: 'flex' }}>
      {mobileMenu && <button type="button" className="teacher-mobile-backdrop" aria-label="Close navigation" onClick={() => setMobileMenu(false)} />}
      <aside style={{ width: 264, flex: '0 0 264px', height: '100vh', background: night ? '#0b1f44' : '#002147', color: '#fff', position: 'fixed', inset: '0 auto 0 0', zIndex: 30, overflowY: 'auto', overscrollBehavior: 'contain' }}>
        <div style={{ minHeight: 82, display: 'flex', alignItems: 'center', padding: '0 18px', borderBottom: '1px solid rgba(255,255,255,.09)' }}><Logo /></div>
        <div style={{ padding: '20px 20px 8px', color: '#7f899d', fontSize: 9, letterSpacing: 2 }}>WORKSPACE</div>
        <nav style={{ padding: '4px 12px' }}>
          {navItems.map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => navigate(item.id)}
              aria-current={section === item.id ? 'page' : undefined}
              style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 12, border: 0, borderLeft: section === item.id ? '4px solid #d4af37' : '4px solid transparent', borderRadius: 8, marginBottom: 3, padding: '13px 13px', background: section === item.id ? 'var(--teacher-primary)' : 'transparent', color: section === item.id ? '#fff' : (night ? '#b7c9e7' : '#abb8ce'), textAlign: 'left', cursor: 'pointer', fontSize: 14, fontWeight: section === item.id ? 800 : 500, boxShadow: section === item.id ? (night ? '0 8px 22px rgba(46,90,172,.38)' : '0 7px 18px rgba(0,33,71,.32)') : 'none' }}
            >
              <span style={{ width: 18, textAlign: 'center', color: section === item.id ? '#fff' : '#8791a5' }}>{item.icon}</span>{item.label}
            </button>
          ))}
        </nav>
      </aside>

      <div style={{ marginLeft: 264, width: 'calc(100% - 264px)', minHeight: '100vh' }}>
        <header style={{ height: 78, background: night ? '#071120' : 'rgba(255,255,255,.97)', color: night ? '#edf2ff' : c.ink, borderBottom: `1px solid ${night ? '#294879' : c.border}`, display: 'flex', alignItems: 'center', gap: 14, padding: '0 30px', position: 'sticky', top: 0, zIndex: 20 }}>
          <button type="button" className="teacher-mobile-menu-button" onClick={() => setMobileMenu((open) => !open)} aria-expanded={mobileMenu} aria-label="Toggle navigation" style={{ display: 'none', border: 0, background: 'transparent', fontSize: 22 }}>☰</button>
          <input
            className="teacher-search-input"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && searchQuery.trim()) alert(`Searching teacher workspace for "${searchQuery.trim()}"`)
            }}
            placeholder="⌕  Search courses, students, exams"
            aria-label="Search teacher workspace"
            style={{ color: c.ink, background: '#f6f7f9', border: 0, outline: 'none', borderRadius: 999, width: 390, maxWidth: '36vw', flex: '0 1 390px', padding: '10px 14px', fontSize: 12 }}
          />
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0, minWidth: 0 }}>
            <button type="button" onClick={() => setNight((value) => !value)} title={night ? 'Switch to day mode' : 'Switch to night mode'} aria-label={night ? 'Switch to day mode' : 'Switch to night mode'} style={{ width: 44, height: 44, border: `1px solid ${night ? '#3a4968' : c.border}`, borderRadius: '50%', background: night ? '#1b2742' : '#fff', color: night ? '#f6cf72' : '#65728a', cursor: 'pointer', fontSize: 17, display: 'grid', placeItems: 'center', boxShadow: '0 2px 8px rgba(0,0,0,.12)' }}>
              <img src="/mode.png" alt="" style={{ width: 24 ,height: 24,objectFit: 'contain', filter: night ? 'invert(1)' : 'none' }} />
            </button>
            <button type="button" title="Notifications" aria-label="Notifications" aria-expanded={notificationsOpen} onClick={() => { setProfileOpen(false); setNotificationsOpen((open) => !open) }} style={{ width: 44, height: 44, border: `1px solid ${night ? '#3a4968' : c.border}`, borderRadius: '50%', background: night ? '#1b2742' : '#fff', color: night ? '#b8c4db' : c.muted, cursor: 'pointer', display: 'grid', placeItems: 'center', boxShadow: '0 2px 8px rgba(0,0,0,.12)' }}>
              <span style={{ position: 'relative', display: 'block', width: 24, height: 24, overflow: 'visible', borderRadius: '50%' }}>
                <img src="/notify.png" alt="" style={{ position: 'absolute', width: 20, height: 20, maxWidth: 'none', left: 2 , top: 1, filter: night ? 'invert(1)' : 'none' }} />
              </span>
            </button>
            <button type="button" aria-label="Open profile" aria-expanded={profileOpen} onClick={() => { setNotificationsOpen(false); setProfileOpen((open) => !open) }} style={{ height: 44, border: 0, background: 'transparent', display: 'flex', alignItems: 'center', gap: 9, cursor: 'pointer', color: night ? '#ffffff' : c.ink, padding: '4px 2px', borderRadius: 8, marginLeft: 4, flexShrink: 0 }}>
              <span style={{ width: 38, height: 38, borderRadius: '50%', background: '#263757', color: '#fff', display: 'grid', placeItems: 'center', fontFamily: 'Georgia, serif', fontSize: 16, border: '2px solid rgba(255,255,255,.18)' }}>T</span>
              <span style={{ width: 92, textAlign: 'left', lineHeight: 1 }}><strong style={{ display: 'block', fontSize: 12, color: night ? '#ffffff' : c.ink, fontWeight: 800, whiteSpace: 'nowrap' }}>Dr. Teacher</strong><small style={{ display: 'block', color: night ? '#b8c4db' : c.muted, marginTop: 5, whiteSpace: 'nowrap' }}>Faculty account</small></span>
            </button>
            <button type="button" onClick={handleLogout} title="Sign out" style={{ height: 36, border: `1px solid ${night ? '#6a4050' : c.border}`, borderRadius: 7, background: night ? '#281d31' : '#fff', color: night ? '#ff8795' : c.red, padding: '0 13px', fontSize: 12, fontWeight: 800, cursor: 'pointer', whiteSpace: 'nowrap', marginLeft: 10, flexShrink: 0 }}>Sign out</button>
          </div>
        </header>
        <main style={{ padding: '30px 34px 44px', background: night ? '#071120' : '#f3f5f8' }}>
          {section === 'dashboard' ? content : (
            <div className="teacher-content-page" style={{ maxWidth: 1460, margin: '0 auto' }}>
              <header style={{ marginBottom: 22 }}>
                <p style={{ margin: '0 0 8px', color: 'var(--teacher-primary)', fontSize: 11, fontWeight: 800, letterSpacing: '.14em', textTransform: 'uppercase' }}>Faculty workspace</p>
                <h1 style={{ margin: 0, color: 'var(--teacher-ink)', fontSize: 28, fontWeight: 800, letterSpacing: '-.035em', lineHeight: 1.15 }}>{currentLabel}</h1>
                <p style={{ margin: '10px 0 0', color: 'var(--teacher-muted)', fontSize: 13, lineHeight: 1.5 }}>{pageDescriptions[section]}</p>
                <p style={{ margin: '7px 0 0', color: 'var(--teacher-muted)', fontSize: 11 }}>Home / Teacher / {currentLabel}</p>
              </header>
              {content}
            </div>
          )}
        </main>
      </div>
      {notificationsOpen && (
        <>
          <button
            type="button"
            aria-label="Close notifications"
            onClick={() => setNotificationsOpen(false)}
            style={{ position: 'fixed', inset: 0, zIndex: 40, border: 0, background: 'rgba(15,23,42,.18)' }}
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Notifications"
            style={{ position: 'fixed', zIndex: 41, top: 90, right: 24, width: 'min(420px, calc(100vw - 32px))', maxHeight: 'calc(100vh - 110px)', display: 'flex', flexDirection: 'column', overflow: 'hidden', border: `1px solid ${night ? '#293650' : c.border}`, borderRadius: 12, background: night ? '#172033' : '#fff', color: night ? '#edf2ff' : c.ink, boxShadow: '0 18px 48px rgba(15,23,42,.24)' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 18px', borderBottom: `1px solid ${night ? '#293650' : c.border}` }}>
              <strong style={{ fontSize: 15 }}>Notifications</strong>
              <button type="button" onClick={() => setNotificationsOpen(false)} style={{ border: 0, background: 'transparent', color: night ? '#b8c4db' : c.blue, fontWeight: 700, cursor: 'pointer' }}>← Back</button>
            </div>
            <div style={{ overflowY: 'auto' }}>
              <Notifications night={night} compact />
            </div>
          </aside>
        </>
      )}
      {profileOpen && (
        <>
          <button
            type="button"
            aria-label="Close profile"
            onClick={() => setProfileOpen(false)}
            style={{ position: 'fixed', inset: 0, zIndex: 40, border: 0, background: 'rgba(15,23,42,.18)' }}
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Teacher profile"
            style={{ position: 'fixed', zIndex: 41, top: 90, right: 24, width: 'min(420px, calc(100vw - 32px))', maxHeight: 'calc(100vh - 110px)', display: 'flex', flexDirection: 'column', overflow: 'hidden', border: `1px solid ${night ? '#293650' : c.border}`, borderRadius: 12, background: night ? '#172033' : '#fff', color: night ? '#edf2ff' : c.ink, boxShadow: '0 18px 48px rgba(15,23,42,.24)' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 18px', borderBottom: `1px solid ${night ? '#293650' : c.border}` }}>
              <strong style={{ fontSize: 15 }}>Teacher Profile</strong>
              <button type="button" onClick={() => setProfileOpen(false)} style={{ border: 0, background: 'transparent', color: night ? '#b8c4db' : c.blue, fontWeight: 700, cursor: 'pointer' }}>← Back</button>
            </div>
            <div style={{ overflowY: 'auto' }}>
              <MyProfile night={night} compact />
            </div>
          </aside>
        </>
      )}
    </div>
  )
}
