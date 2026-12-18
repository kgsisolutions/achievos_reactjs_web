import { useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import {
  Bell,
  CalendarDays,
  ChevronDown,
  ChevronRight,
  GraduationCap,
  LifeBuoy,
  LayoutDashboard,
  LogOut,
  PanelLeft,
  PanelLeftClose,
  Search,
  Users,
  UserRound,
  Wallet,
} from 'lucide-react'
import { useAuth } from '../app/providers/AuthProvider'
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
  '/admin/notifications': 'Notifications',
  '/admin/payments': 'Payments',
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

export default function AdminLayout() {
  const location = useLocation()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(() => window.innerWidth > 900)
  const [educationOpen, setEducationOpen] = useState(true)
  const [profileMenuOpen, setProfileMenuOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [notifications, setNotifications] = useState(initialNotifications)
  const { user, logout } = useAuth()
  const pageTitle = pageTitles[location.pathname] ?? 'Admin Portal'
  const educationActive = location.pathname.startsWith('/admin/education')
  const unreadCount = notifications.filter((notification) => !notification.read).length

  const handleLogout = () => {
    setProfileMenuOpen(false)
    logout()
    navigate('/login', { replace: true })
  }

  const closeSidebarOnMobile = () => {
    if (window.innerWidth <= 900) setSidebarOpen(false)
  }

  return (
    <div className="admin-layout min-h-screen bg-[#F4F6FA] text-slate-800">
      {sidebarOpen && <button className="admin-mobile-overlay" aria-label="Close navigation" onClick={() => setSidebarOpen(false)} />}
      <aside className={`admin-sidebar ${sidebarOpen ? 'admin-sidebar-visible' : 'admin-sidebar-hidden'}`}>
        <div className="admin-brand">
          <Link to="/admin/dashboard" className="admin-brand-link" onClick={closeSidebarOnMobile}>
            <span className="admin-brand-mark">A</span>
            <span className="admin-brand-copy"><strong>Achievos</strong><small>ADMIN PORTAL</small></span>
          </Link>
        </div>

        <nav className="admin-navigation" aria-label="Admin navigation">
          <p className="admin-nav-caption">DASHBOARD &amp; APPS</p>
          <NavLink to="/admin/dashboard" className={({ isActive }) => `admin-nav-link ${isActive ? 'admin-nav-active' : ''}`} onClick={closeSidebarOnMobile}>
            <LayoutDashboard size={18} /><span>Dashboard</span>
          </NavLink>
          <p className="admin-nav-caption admin-nav-caption-spaced">COMPONENTS &amp; EDUCATION</p>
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
          <p className="admin-nav-caption admin-nav-caption-spaced">MANAGEMENT</p>
          <NavLink to="/admin/enrollments" className={({ isActive }) => `admin-nav-link ${isActive ? 'admin-nav-active' : ''}`} onClick={closeSidebarOnMobile}>
            <Users size={18} /><span>Enrollments</span>
          </NavLink>
          <NavLink to="/admin/examinations" className={({ isActive }) => `admin-nav-link ${isActive ? 'admin-nav-active' : ''}`} onClick={closeSidebarOnMobile}>
            <CalendarDays size={18} /><span>Examinations</span>
          </NavLink>
          <NavLink to="/admin/notifications" className={({ isActive }) => `admin-nav-link ${isActive ? 'admin-nav-active' : ''}`} onClick={closeSidebarOnMobile}>
            <Bell size={18} /><span>Notifications</span><span className="admin-nav-dot" />
          </NavLink>
          <NavLink to="/admin/payments" className={({ isActive }) => `admin-nav-link ${isActive ? 'admin-nav-active' : ''}`} onClick={closeSidebarOnMobile}>
            <Wallet size={18} /><span>Payments</span>
          </NavLink>
        </nav>
      </aside>

      <div className={`admin-main ${sidebarOpen ? '' : 'admin-main-collapsed'}`}>
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <button type="button" className="admin-menu-button" aria-label={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'} aria-expanded={sidebarOpen} onClick={() => setSidebarOpen((open) => !open)}>
              {sidebarOpen ? <PanelLeftClose size={20} /> : <PanelLeft size={20} />}
            </button>
            <label className="admin-global-search">
              <Search size={17} />
              <input aria-label="Search" placeholder="Search anything..." />
              <kbd>⌘ K</kbd>
            </label>
            <div className="admin-topbar-page-title"><p>Admin Portal</p><h1>{pageTitle}</h1></div>
          </div>
          <div className="admin-topbar-actions">
            <button type="button" aria-label="Open notifications" aria-expanded={notificationsOpen} className="admin-icon-button" onClick={() => setNotificationsOpen(true)}>
              <Bell size={19} />{unreadCount > 0 && <span className="admin-bell-badge">{unreadCount}</span>}
            </button>
            <div className="admin-profile-menu-wrap">
              <button type="button" className="admin-header-user" aria-expanded={profileMenuOpen} onClick={() => setProfileMenuOpen((open) => !open)}>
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
  )
}