import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import {
  Bell,
  Award,
  BookOpenCheck,
  CalendarDays,
  ClipboardList,
  ChevronDown,
  ChevronRight,
  FileText,
  GraduationCap,
  LifeBuoy,
  LayoutDashboard,
  LogOut,
  Moon,
  PanelLeft,
  PanelLeftClose,
  Search,
  Sun,
  Users,
  UserRound,
  Wallet,
} from 'lucide-react'
import { useAuth } from '../app/providers/AuthProvider'
import { AdminAcademicDataProvider } from '../app/providers/AdminAcademicDataProvider'
import { DegreeDataProvider } from '../app/providers/DegreeDataProvider'
import { SubjectDataProvider } from '../app/providers/SubjectDataProvider'
import { TopicDataProvider } from '../app/providers/TopicDataProvider'
import { classesData } from '../data/classesData'
import PortalBrand from '../components/common/PortalBrand'
import './AdminLayout.css'

const educationLinks = [
  ['Academic Years', '/admin/education/academic-years'],
  ['Classes', '/admin/education/classes'],
  ['Degrees', '/admin/education/degrees'],
  ['Education Types', '/admin/education/education-types'],
  ['Streams', '/admin/education/streams'],
  ['Subjects', '/admin/education/subjects'],
  ['Topics', '/admin/education/topics'],
] as const

const pageTitles: Record<string, string> = {
  '/admin/dashboard': 'Dashboard',
  '/admin/enrollments': 'Enrollments',
  '/admin/examinations': 'Examinations',
  '/admin/examinations/details': 'Exam Details',
  '/admin/examinations/results': 'Exam Results',
  '/admin/examinations/schedule': 'Exam Schedule',
  '/admin/notifications': 'Notifications',
  '/admin/payments': 'Payments',
  '/admin/payments/details': 'Payment Details',
  '/admin/payments/refunds': 'Refunds',
  '/admin/students': 'Students',
  '/admin/students/new': 'Add Student',
  '/admin/students/edit': 'Edit Student',
  '/admin/students/details': 'Student Details',
  '/admin/teachers': 'Teachers',
  '/admin/teachers/new': 'Add Teacher',
  '/admin/teachers/edit': 'Edit Teacher',
  '/admin/teachers/details': 'Teacher Details',
  '/admin/programs': 'Programs',
  '/admin/programs/new': 'Add Program',
  '/admin/programs/edit': 'Edit Program',
  '/admin/programs/targets': 'Program Targets',
  '/admin/question-bank': 'Question Bank',
  '/admin/question-bank/new': 'Add Question',
  '/admin/question-bank/edit': 'Edit Question',
  '/admin/question-bank/details': 'Question Details',
  '/admin/question-bank/import': 'Bulk Import Questions',
  '/admin/question-bank/import-history': 'Import History',
  '/admin/results': 'Results',
  '/admin/results/leaderboard': 'Leaderboard',
  '/admin/results/student-performance': 'Student Performance',
  '/admin/reports': 'Reports',
  '/admin/scholarships': 'Scholarships',
  '/admin/education': 'Education Overview',
  '/admin/profile': 'Edit Profile',
  ...Object.fromEntries(educationLinks.map(([label, path]) => [path, label])),
}

const initialNotifications = [
  { id: 1, title: 'New student enrollment', detail: 'Amelia Johnson joined Computer Science.', time: '5 min ago', read: false },
  { id: 2, title: 'Examination schedule updated', detail: 'Database Systems starts at 1:30 PM.', time: '32 min ago', read: false },
  { id: 3, title: 'Payment received', detail: 'Tuition payment of $1,250 was received.', time: '2 hours ago', read: false },
  { id: 4, title: 'Academic year published', detail: 'Spring Semester is ready for enrollment.', time: 'Yesterday', read: true },
]

const searchablePages = [
  { label: 'Dashboard', path: '/admin/dashboard', keywords: 'home overview' },
  { label: 'Education Overview', path: '/admin/education', keywords: 'academic modules' },
  ...educationLinks.map(([label, path]) => ({ label, path, keywords: 'education academic' })),
  ...classesData.map((classRecord) => ({
    label: `${classRecord.name} Details`,
    path: `/admin/education/classes/${classRecord.id}`,
    keywords: `education class ${classRecord.name}`,
  })),
  { label: 'Enrollments', path: '/admin/enrollments', keywords: 'students applications' },
  { label: 'Examinations', path: '/admin/examinations', keywords: 'exam schedule' },
  { label: 'Exam Details', path: '/admin/examinations/details', keywords: 'examination view' },
  { label: 'Exam Results', path: '/admin/examinations/results', keywords: 'exam scores outcomes' },
  { label: 'Exam Schedule', path: '/admin/examinations/schedule', keywords: 'exam calendar' },
  { label: 'Notifications', path: '/admin/notifications', keywords: 'alerts messages' },
  { label: 'Payments', path: '/admin/payments', keywords: 'fees finance' },
  { label: 'Payment Details', path: '/admin/payments/details', keywords: 'transaction payment' },
  { label: 'Refunds', path: '/admin/payments/refunds', keywords: 'refund requests' },
  { label: 'Students', path: '/admin/students', keywords: 'student directory' },
  { label: 'Add Student', path: '/admin/students/new', keywords: 'create student' },
  { label: 'Edit Student', path: '/admin/students/edit', keywords: 'update student' },
  { label: 'Student Details', path: '/admin/students/details', keywords: 'student profile' },
  { label: 'Teachers', path: '/admin/teachers', keywords: 'faculty staff' },
  { label: 'Add Teacher', path: '/admin/teachers/new', keywords: 'create teacher' },
  { label: 'Edit Teacher', path: '/admin/teachers/edit', keywords: 'update teacher' },
  { label: 'Teacher Details', path: '/admin/teachers/details', keywords: 'faculty profile' },
  { label: 'Programs', path: '/admin/programs', keywords: 'degrees courses' },
  { label: 'Add Program', path: '/admin/programs/new', keywords: 'create program' },
  { label: 'Edit Program', path: '/admin/programs/edit', keywords: 'update program' },
  { label: 'Program Targets', path: '/admin/programs/targets', keywords: 'enrollment targets' },
  { label: 'Question Bank', path: '/admin/question-bank', keywords: 'questions assessments' },
  { label: 'Add Question', path: '/admin/question-bank/new', keywords: 'create question' },
  { label: 'Edit Question', path: '/admin/question-bank/edit', keywords: 'update question' },
  { label: 'Question Details', path: '/admin/question-bank/details', keywords: 'question view' },
  { label: 'Bulk Import Questions', path: '/admin/question-bank/import', keywords: 'upload import' },
  { label: 'Import History', path: '/admin/question-bank/import-history', keywords: 'upload records' },
  { label: 'Results', path: '/admin/results', keywords: 'assessment scores' },
  { label: 'Leaderboard', path: '/admin/results/leaderboard', keywords: 'rankings' },
  { label: 'Student Performance', path: '/admin/results/student-performance', keywords: 'analytics scores' },
  { label: 'Reports', path: '/admin/reports', keywords: 'analytics export' },
  { label: 'Scholarships', path: '/admin/scholarships', keywords: 'awards grants' },
  { label: 'Admin Profile', path: '/admin/profile', keywords: 'edit profile account' },
]

export default function AdminLayout() {
  const location = useLocation()
  const navigate = useNavigate()
  const profileMenuRef = useRef<HTMLDivElement>(null)
  const [sidebarOpen, setSidebarOpen] = useState(() => window.innerWidth > 900)
  const [educationOpen, setEducationOpen] = useState(true)
  const [profileMenuOpen, setProfileMenuOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [notifications, setNotifications] = useState(initialNotifications)
  const [searchTerm, setSearchTerm] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [night, setNight] = useState(() => {
    try {
      return localStorage.getItem('sim-erp-admin-night') === 'true'
    } catch {
      return false
    }
  })
  const { user, logout } = useAuth()
  const pageTitle = pageTitles[location.pathname]
    ?? (location.pathname.startsWith('/admin/education/classes/')
      ? 'Class Details'
      : location.pathname.startsWith('/admin/education/degrees/')
        ? 'Degree Details'
        : location.pathname.startsWith('/admin/education/education-types/')
          ? 'Education Type Details'
          : location.pathname.startsWith('/admin/education/subjects/')
            ? 'Subject Details'
            : location.pathname.startsWith('/admin/education/topics/')
              ? 'Topic Details'
          : location.pathname.startsWith('/admin/education/academic-years/')
            ? 'Academic Performance'
          : 'Admin Portal')
  const educationActive = location.pathname.startsWith('/admin/education')
  const unreadCount = notifications.filter((notification) => !notification.read).length
  const searchResults = searchTerm.trim()
    ? searchablePages.filter((page) => `${page.label} ${page.keywords}`.toLowerCase().includes(searchTerm.trim().toLowerCase())).slice(0, 7)
    : []

  useEffect(() => {
    try {
      localStorage.setItem('sim-erp-admin-night', String(night))
    } catch {
      // Theme selection still works for the current session when storage is unavailable.
    }
  }, [night])

  useEffect(() => {
    if (!profileMenuOpen) return

    const closeOnOutsidePointer = (event: PointerEvent) => {
      if (event.target instanceof Node && !profileMenuRef.current?.contains(event.target)) {
        setProfileMenuOpen(false)
      }
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setProfileMenuOpen(false)
    }

    document.addEventListener('pointerdown', closeOnOutsidePointer)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsidePointer)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [profileMenuOpen])

  const handleLogout = () => {
    setProfileMenuOpen(false)
    logout()
    navigate('/login', { replace: true })
  }

  const closeSidebarOnMobile = () => {
    if (window.innerWidth <= 900) setSidebarOpen(false)
  }

  const navigateFromSearch = (path: string) => {
    navigate(path)
    setSearchTerm('')
    setSearchOpen(false)
    closeSidebarOnMobile()
  }

  return (
    <AdminAcademicDataProvider>
    <DegreeDataProvider>
    <SubjectDataProvider>
    <TopicDataProvider>
    <div className={`admin-layout ${night ? 'admin-layout--dark ui-shell--dark' : ''} min-h-screen bg-[#f5f6f8] text-slate-800`}>
      {sidebarOpen && <button className="admin-mobile-overlay" aria-label="Close navigation" onClick={() => setSidebarOpen(false)} />}
      <aside className={`admin-sidebar ${sidebarOpen ? 'admin-sidebar-visible' : 'admin-sidebar-hidden'}`}>
        <div className="admin-brand">
          <Link to="/admin/dashboard" className="admin-brand-link" onClick={closeSidebarOnMobile}>
            <PortalBrand portalLabel="ADMIN PORTAL" interactive={false} />
          </Link>
        </div>

        <nav className="admin-navigation" aria-label="Admin navigation">
          <p className="admin-nav-caption">DASHBOARD &amp; APPS</p>
          <NavLink to="/admin/dashboard" className={({ isActive }) => `admin-nav-link ${isActive ? 'admin-nav-active' : ''}`} onClick={closeSidebarOnMobile}>
            <LayoutDashboard size={18} /><span>Dashboard</span>
          </NavLink>
          <p className="admin-nav-caption admin-nav-caption-spaced">ACADEMIC</p>
          <div className={`admin-education-row ${educationActive ? 'admin-nav-section-active' : ''}`}>
            <NavLink to="/admin/education" end className={({ isActive }) => `admin-nav-link admin-education-link ${isActive ? 'admin-nav-active' : ''}`} onClick={closeSidebarOnMobile}>
              <GraduationCap size={18} /><span>Education</span>
            </NavLink>
            <button type="button" className="admin-education-toggle" aria-label="Toggle Education subpages" aria-expanded={educationOpen} onClick={() => setEducationOpen((open) => !open)}>
              <ChevronDown className={`admin-chevron ${educationOpen ? 'admin-chevron-open' : ''}`} size={16} />
            </button>
          </div>
          {educationOpen && (
            <div className="admin-subnav">
              {educationLinks.map(([label, path]) => (
                <NavLink key={path} to={path} className={({ isActive }) => `admin-subnav-link ${isActive ? 'admin-subnav-active' : ''}`} onClick={closeSidebarOnMobile}>
                  {label}
                </NavLink>
              ))}
            </div>
          )}
          <NavLink to="/admin/students" className={({ isActive }) => `admin-nav-link ${isActive ? 'admin-nav-active' : ''}`} onClick={closeSidebarOnMobile}>
            <Users size={18} /><span>Students</span>
          </NavLink>
          <NavLink to="/admin/teachers" className={({ isActive }) => `admin-nav-link ${isActive ? 'admin-nav-active' : ''}`} onClick={closeSidebarOnMobile}>
            <UserRound size={18} /><span>Teachers</span>
          </NavLink>
          <NavLink to="/admin/programs" className={({ isActive }) => `admin-nav-link ${isActive ? 'admin-nav-active' : ''}`} onClick={closeSidebarOnMobile}>
            <GraduationCap size={18} /><span>Programs</span>
          </NavLink>
          <NavLink to="/admin/question-bank" className={({ isActive }) => `admin-nav-link ${isActive ? 'admin-nav-active' : ''}`} onClick={closeSidebarOnMobile}>
            <BookOpenCheck size={18} /><span>Question Bank</span>
          </NavLink>
          <NavLink to="/admin/results" className={({ isActive }) => `admin-nav-link ${isActive ? 'admin-nav-active' : ''}`} onClick={closeSidebarOnMobile}>
            <ClipboardList size={18} /><span>Results</span>
          </NavLink>
          <p className="admin-nav-caption admin-nav-caption-spaced">MANAGEMENT</p>
          <NavLink to="/admin/enrollments" className={({ isActive }) => `admin-nav-link ${isActive ? 'admin-nav-active' : ''}`} onClick={closeSidebarOnMobile}>
            <Users size={18} /><span>Enrollments</span>
          </NavLink>
          <NavLink to="/admin/examinations" className={({ isActive }) => `admin-nav-link ${isActive ? 'admin-nav-active' : ''}`} onClick={closeSidebarOnMobile}>
            <CalendarDays size={18} /><span>Examinations</span>
          </NavLink>
          <div className="admin-subnav">
            <NavLink to="/admin/examinations/schedule" className={({ isActive }) => `admin-subnav-link ${isActive ? 'admin-subnav-active' : ''}`} onClick={closeSidebarOnMobile}>Exam Schedule</NavLink>
            <NavLink to="/admin/examinations/results" className={({ isActive }) => `admin-subnav-link ${isActive ? 'admin-subnav-active' : ''}`} onClick={closeSidebarOnMobile}>Exam Results</NavLink>
            <NavLink to="/admin/examinations/details" className={({ isActive }) => `admin-subnav-link ${isActive ? 'admin-subnav-active' : ''}`} onClick={closeSidebarOnMobile}>Exam Details</NavLink>
          </div>
          <NavLink to="/admin/notifications" className={({ isActive }) => `admin-nav-link ${isActive ? 'admin-nav-active' : ''}`} onClick={closeSidebarOnMobile}>
            <Bell size={18} /><span>Notifications</span><span className="admin-nav-dot" />
          </NavLink>
          <p className="admin-nav-caption admin-nav-caption-spaced">FINANCE &amp; REPORTS</p>
          <NavLink to="/admin/payments" className={({ isActive }) => `admin-nav-link ${isActive ? 'admin-nav-active' : ''}`} onClick={closeSidebarOnMobile}>
            <Wallet size={18} /><span>Payments</span>
          </NavLink>
          <div className="admin-subnav">
            <NavLink to="/admin/payments/details" className={({ isActive }) => `admin-subnav-link ${isActive ? 'admin-subnav-active' : ''}`} onClick={closeSidebarOnMobile}>Payment Details</NavLink>
            <NavLink to="/admin/payments/refunds" className={({ isActive }) => `admin-subnav-link ${isActive ? 'admin-subnav-active' : ''}`} onClick={closeSidebarOnMobile}>Refunds</NavLink>
          </div>
          <NavLink to="/admin/scholarships" className={({ isActive }) => `admin-nav-link ${isActive ? 'admin-nav-active' : ''}`} onClick={closeSidebarOnMobile}>
            <Award size={18} /><span>Scholarships</span>
          </NavLink>
          <NavLink to="/admin/reports" className={({ isActive }) => `admin-nav-link ${isActive ? 'admin-nav-active' : ''}`} onClick={closeSidebarOnMobile}>
            <FileText size={18} /><span>Reports</span>
          </NavLink>
          <p className="admin-nav-caption admin-nav-caption-spaced">ACCOUNT</p>
          <NavLink to="/admin/profile" className={({ isActive }) => `admin-nav-link ${isActive ? 'admin-nav-active' : ''}`} onClick={closeSidebarOnMobile}>
            <UserRound size={18} /><span>Admin Profile</span>
          </NavLink>
        </nav>
      </aside>

      <div className={`admin-main ${sidebarOpen ? '' : 'admin-main-collapsed'}`}>
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <button type="button" className="admin-menu-button" aria-label={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'} aria-expanded={sidebarOpen} onClick={() => setSidebarOpen((open) => !open)}>
              {sidebarOpen ? <PanelLeftClose size={20} /> : <PanelLeft size={20} />}
            </button>
            <div className="admin-global-search-wrap">
              <label className="admin-global-search">
                <Search size={17} />
                <input
                  aria-label="Search pages"
                  aria-autocomplete="list"
                  aria-expanded={searchOpen && searchResults.length > 0}
                  value={searchTerm}
                  onChange={(event) => { setSearchTerm(event.target.value); setSearchOpen(true) }}
                  onFocus={() => setSearchOpen(true)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' && searchResults[0]) {
                      event.preventDefault()
                      navigateFromSearch(searchResults[0].path)
                    }
                    if (event.key === 'Escape') setSearchOpen(false)
                  }}
                  placeholder="Search pages..."
                />
                <kbd>⌘ K</kbd>
              </label>
              {searchOpen && searchTerm.trim() && (
                <div className="admin-search-results" role="listbox" aria-label="Search results">
                  {searchResults.length ? searchResults.map((page) => (
                    <button key={`${page.label}-${page.path}`} type="button" role="option" aria-selected={false} onClick={() => navigateFromSearch(page.path)}>
                      <Search size={14} /><span>{page.label}</span><small>{page.path.replace('/admin/', '')}</small>
                    </button>
                  )) : <p>No admin pages found.</p>}
                </div>
              )}
            </div>
            <div className="admin-topbar-page-title"><p>Admin Portal</p><h1>{pageTitle}</h1></div>
          </div>
          <div className="admin-topbar-actions">
            <button type="button" aria-label={night ? 'Switch to day mode' : 'Switch to night mode'} aria-pressed={night} title={night ? 'Switch to day mode' : 'Switch to night mode'} className="admin-icon-button admin-theme-toggle" onClick={() => setNight((value) => !value)}>
              {night ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button type="button" aria-label="Open notifications" aria-expanded={notificationsOpen} className="admin-icon-button" onClick={() => setNotificationsOpen(true)}>
              <Bell size={19} />{unreadCount > 0 && <span className="admin-bell-badge">{unreadCount}</span>}
            </button>
            <div
              ref={profileMenuRef}
              className="admin-profile-menu-wrap"
              onMouseEnter={() => setProfileMenuOpen(true)}
              onMouseLeave={() => setProfileMenuOpen(false)}
              onFocus={() => setProfileMenuOpen(true)}
            >
              <button type="button" className="admin-header-user" aria-expanded={profileMenuOpen} onClick={() => setProfileMenuOpen(true)}>
                <span className="admin-avatar admin-avatar-small">{user?.name?.charAt(0) ?? 'A'}</span><span>{user?.name ?? 'Admin User'}</span><ChevronDown size={14} />
              </button>
              {profileMenuOpen && (
                <div className="admin-profile-menu">
                  <Link to="/admin/profile" onClick={() => setProfileMenuOpen(false)}><UserRound size={16} />Edit Profile</Link>
                  <a href="mailto:support@achievos.com" onClick={() => setProfileMenuOpen(false)}><LifeBuoy size={16} />Help &amp; Support</a>
                  <span className="admin-menu-divider" />
                  <button type="button" onClick={handleLogout}><LogOut size={16} />Sign out</button>
                </div>
              )}
            </div>
          </div>
        </header>
        <main className="admin-content"><Outlet /></main>
      </div>

      {notificationsOpen && <button type="button" className="admin-drawer-backdrop" aria-label="Close notifications" onClick={() => setNotificationsOpen(false)} />}
      <aside className={`admin-notification-drawer ${notificationsOpen ? 'admin-notification-drawer-open' : ''}`} aria-hidden={!notificationsOpen} aria-label="Recent notifications">
        <div className="admin-drawer-header">
          <div><h2>Notifications</h2><p>{unreadCount ? `${unreadCount} unread updates` : 'You’re all caught up'}</p></div>
          <button type="button" aria-label="Close notifications" onClick={() => setNotificationsOpen(false)}><ChevronRight size={19} /></button>
        </div>
        <div className="admin-drawer-actions">
          <span>Recent updates</span>
          <button type="button" disabled={!unreadCount} onClick={() => setNotifications((items) => items.map((item) => ({ ...item, read: true })))}>Mark all as read</button>
        </div>
        <div className="admin-notification-list">
          {notifications.map((notification) => (
            <article key={notification.id} className={`admin-notification-item ${notification.read ? 'admin-notification-read' : ''}`}>
              <span className={`admin-notification-indicator ${notification.read ? '' : 'admin-notification-unread'}`} />
              <div><div className="admin-notification-title">{notification.title}{!notification.read && <span>New</span>}</div><p>{notification.detail}</p><time>{notification.time}</time></div>
            </article>
          ))}
        </div>
        <Link to="/admin/notifications" className="admin-drawer-view-all" onClick={() => setNotificationsOpen(false)}>View all notifications <ChevronRight size={15} /></Link>
      </aside>
    </div>
    </TopicDataProvider>
    </SubjectDataProvider>
    </DegreeDataProvider>
    </AdminAcademicDataProvider>
  )
}