import { useState, type ReactNode } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../app/providers/AuthProvider'
import { Avatar } from '../components/common/UI'
import {
  IconAward,
  IconBell,
  IconBuilding,
  IconCard,
  IconChart,
  IconChevronRight,
  IconClipboard,
  IconDashboard,
  IconGraduation,
  IconLock,
  IconMenu,
  IconMoon,
  IconSettings,
  IconSun,
  IconUserShield,
  IconUsers,
  IconX,
} from '../components/common/Icons'
import { useSuperAdminData } from '../services/studentService'

// Shared with the student portal, so the chosen theme carries across portals.
const THEME_KEY = 'achievoTheme'

function readDarkMode(): boolean {
  try {
    return localStorage.getItem(THEME_KEY) === 'dark'
  } catch {
    return false
  }
}

type NavItem = { to?: string; label: string; icon: ReactNode; end?: boolean }

function SimErpLogo() {
  const [logoSequence, setLogoSequence] = useState(0)

  return (
    <div className="ui-brand__sim">
      <button
        type="button"
        className="ui-brand__sim-mark"
        aria-label="Activate SIM ERP logo"
        title="Activate SIM ERP logo"
        onClick={() => setLogoSequence((sequence) => sequence + 1)}
      >
        <svg key={logoSequence} width="50" height="50" viewBox="0 0 50 50" role="img" aria-label="SIM ERP orbital prism">
          <defs>
            <linearGradient id="sa-sim-orbit-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#fff0ad" />
              <stop offset=".48" stopColor="#d9ad57" />
              <stop offset="1" stopColor="#805821" />
            </linearGradient>
            <radialGradient id="sa-sim-prism" cx=".32" cy=".25">
              <stop offset="0" stopColor="#ffffff" stopOpacity=".95" />
              <stop offset=".18" stopColor="#bfe8ff" stopOpacity=".9" />
              <stop offset=".5" stopColor="#cfb6ff" stopOpacity=".88" />
              <stop offset="1" stopColor="#f2b86f" stopOpacity=".95" />
            </radialGradient>
          </defs>
          <polygon points="25,2 45.5,14 45.5,36 25,48 4.5,36 4.5,14" fill="url(#sa-sim-orbit-gold)" stroke="#fff1bd" strokeWidth=".8" />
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
          <polygon points="25,16.5 34.2,21.7 34.2,32.3 25,37.5 15.8,32.3 15.8,21.7" fill="url(#sa-sim-prism)" stroke="#fff" strokeWidth=".55">
            <animate attributeName="opacity" values=".82;1;.82" dur="1.8s" repeatCount="indefinite" />
          </polygon>
          <path d="M25 16.5 L25 37.5 M15.8 21.7 L34.2 32.3 M34.2 21.7 L15.8 32.3" fill="none" stroke="#ffffff" strokeOpacity=".55" strokeWidth=".45" />
          <text x="25" y="29" textAnchor="middle" fill="#17233f" fontFamily="Georgia, serif" fontSize="8.5" fontWeight="800">SIM</text>
        </svg>
      </button>
      <div className="ui-brand__sim-text">
        <strong>SIM ERP</strong>
        <small>SUPER ADMIN PORTAL</small>
      </div>
    </div>
  )
}

const navGroups: { heading: string; items: NavItem[] }[] = [
  {
    heading: 'Overview',
    items: [{ to: '/super-admin', label: 'Dashboard', icon: <IconDashboard />, end: true }],
  },
  {
    heading: 'Administration',
    items: [
      { to: '/super-admin/organisations', label: 'Organisations', icon: <IconBuilding /> },
      { to: '/super-admin/admins', label: 'Admins', icon: <IconUserShield /> },
      { to: '/super-admin/users', label: 'Users', icon: <IconUsers /> },
      { to: '/super-admin/roles', label: 'Roles', icon: <IconLock /> },
      { to: '/super-admin/permissions', label: 'Permissions', icon: <IconLock /> },
    ],
  },
  {
    heading: 'Operations',
    items: [
      { to: '/super-admin/education', label: 'Education', icon: <IconGraduation /> },
      { to: '/super-admin/enrollments', label: 'Enrollments', icon: <IconUsers /> },
      { to: '/super-admin/examinations', label: 'Examinations', icon: <IconClipboard /> },
      { to: '/super-admin/payments', label: 'Payments', icon: <IconCard /> },
      { to: '/super-admin/programs', label: 'Programs', icon: <IconGraduation /> },
      { to: '/super-admin/reports', label: 'Reports', icon: <IconChart /> },
      { to: '/super-admin/results', label: 'Results', icon: <IconAward /> },
      { to: '/super-admin/scholarships', label: 'Scholarships', icon: <IconAward /> },
      { to: '/super-admin/notifications', label: 'Notifications', icon: <IconBell /> },
      { to: '/super-admin/settings', label: 'Settings', icon: <IconSettings /> },
    ],
  },
]

/** Builds the breadcrumb trail from the current URL. */
function useCrumbs() {
  const { pathname } = useLocation()
  const { organisations } = useSuperAdminData()
  const parts = pathname.replace(/^\/super-admin\/?/, '').split('/').filter(Boolean)
  const crumbs: { label: string; to?: string }[] = [{ label: 'Super Admin', to: '/super-admin' }]
  if (parts.length === 0) crumbs.push({ label: 'Dashboard' })
  if (parts[0] === 'organisations') {
    crumbs.push({ label: 'Organisations', to: '/super-admin/organisations' })
    if (parts[1] === 'new') crumbs.push({ label: 'Create college' })
    else if (parts[1]) {
      const org = organisations.find((o) => o.id === parts[1])
      crumbs.push({ label: org?.name ?? 'Organisation', to: `/super-admin/organisations/${parts[1]}` })
      if (parts[2] === 'students' && parts[3] === 'new') crumbs.push({ label: 'Add student' })
    }
  }
  if (parts[0] === 'education') crumbs.push({ label: 'Education overview' })
  if (parts[0] === 'admins') {
    crumbs.push({ label: 'Admins', to: '/super-admin/admins' })
    if (parts[1] === 'new') crumbs.push({ label: 'Create admin' })
  }
  // The last crumb is the current page, so it is never a link.
  crumbs[crumbs.length - 1] = { label: crumbs[crumbs.length - 1].label }
  return crumbs
}

export default function SuperAdminLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [dark, setDark] = useState(readDarkMode)
  const crumbs = useCrumbs()
  const name = user?.name ?? 'Super Admin'

  const toggleTheme = () => {
    const next = !dark
    setDark(next)
    try {
      localStorage.setItem(THEME_KEY, next ? 'dark' : 'light')
    } catch {
      // Storage unavailable: the theme still switches for this visit.
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className={`ui-shell ui-shell--super-admin${dark ? ' ui-shell--dark' : ''}`}>
      <aside className={`ui-sidebar${menuOpen ? ' is-open' : ''}`} aria-label="Super Admin navigation">
        <div className="ui-brand">
          <SimErpLogo />
        </div>

        <nav className="ui-nav">
          {navGroups.map((group) => (
            <div className="ui-nav__group" key={group.heading}>
              <p className="ui-nav__heading">{group.heading}</p>
              {group.items.map((item) =>
                item.to ? (
                  <NavLink key={item.label} to={item.to} end={item.end} className="ui-nav__link" onClick={() => setMenuOpen(false)}>
                    {item.icon}
                    {item.label}
                  </NavLink>
                ) : (
                  <span key={item.label} className="ui-nav__link is-soon" aria-disabled="true">
                    {item.icon}
                    {item.label}
                    <span className="ui-nav__tag">Soon</span>
                  </span>
                ),
              )}
            </div>
          ))}
        </nav>

        <div className="ui-sidebar__foot">
          <div className="ui-user">
            <Avatar name={name} size={36} />
            <span className="ui-user__text">
              <strong>{name}</strong>
              <span>{user?.email}</span>
            </span>
          </div>
        </div>
      </aside>

      <div className={`ui-overlay${menuOpen ? ' is-open' : ''}`} onClick={() => setMenuOpen(false)} aria-hidden="true" />

      <div className="ui-main">
        <header className="ui-topbar">
          <button
            type="button"
            className="ui-icon-btn ui-topbar__menu"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <IconX /> : <IconMenu />}
          </button>

          <nav className="ui-crumbs" aria-label="Breadcrumb">
            {crumbs.map((c, i) => (
              <span key={`${c.label}-${i}`} style={{ display: 'contents' }}>
                {i > 0 && <IconChevronRight size={14} />}
                {c.to ? <Link to={c.to}>{c.label}</Link> : <strong aria-current="page">{c.label}</strong>}
              </span>
            ))}
          </nav>

          <div className="ui-topbar__right">
            <button
              type="button"
              className="ui-icon-btn ui-theme-toggle"
              onClick={toggleTheme}
              aria-pressed={dark}
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={dark ? 'Light mode' : 'Dark mode'}
            >
              {dark ? <IconSun /> : <IconMoon />}
            </button>
            <div className="ui-notifications-wrap">
              <button
                type="button"
                className="ui-icon-btn ui-bell"
                aria-label="Notifications"
                aria-expanded={notificationsOpen}
                onClick={() => setNotificationsOpen((open) => !open)}
              >
                <IconBell />
              </button>
              {notificationsOpen && (
                <div className="ui-notifications-menu" role="menu">
                  <div className="ui-notifications-menu__head">
                    <strong>Notifications</strong>
                    <button type="button" onClick={() => navigate('/super-admin/notifications')}>View all</button>
                  </div>
                  <button type="button" role="menuitem" onClick={() => { setNotificationsOpen(false); navigate('/super-admin/notifications') }}>
                    <span className="ui-notifications-menu__dot is-blue" />
                    <span><strong>Admission cycle opened</strong><small>18,420 recipients • 9:00 AM</small></span>
                  </button>
                  <button type="button" role="menuitem" onClick={() => { setNotificationsOpen(false); navigate('/super-admin/notifications') }}>
                    <span className="ui-notifications-menu__dot is-amber" />
                    <span><strong>Exam schedule update</strong><small>Faculty audience • 8:30 AM</small></span>
                  </button>
                  <button type="button" role="menuitem" onClick={() => { setNotificationsOpen(false); navigate('/super-admin/notifications') }}>
                    <span className="ui-notifications-menu__dot is-green" />
                    <span><strong>Payment reminder sent</strong><small>Students audience • Yesterday</small></span>
                  </button>
                </div>
              )}
            </div>
            <span className="ui-topbar__divider" />
            <div className="ui-profile-menu-wrap">
              <button
                type="button"
                className="ui-topbar__user ui-profile-menu-trigger"
                onClick={() => setProfileOpen((open) => !open)}
                aria-expanded={profileOpen}
                aria-haspopup="menu"
              >
                <Avatar name={name} size={34} />
                <span>
                  <strong>{name}</strong>
                  <span>Super Admin</span>
                </span>
              </button>
              {profileOpen && (
                <div className="ui-profile-menu" role="menu">
                  <button type="button" role="menuitem" onClick={() => { setProfileOpen(false); navigate('/super-admin/profile') }}>
                    <strong>View profile</strong>
                    <span>Manage account details</span>
                  </button>
                  <button type="button" role="menuitem" onClick={() => { setProfileOpen(false); navigate('/super-admin/settings') }}>
                    <strong>Account settings</strong>
                    <span>Portal preferences</span>
                  </button>
                  <button type="button" role="menuitem" onClick={handleLogout}>
                    <strong>Sign out</strong>
                    <span>End this session</span>
                  </button>
                </div>
              )}
            </div>
            <button type="button" className="ui-topbar__signout" onClick={handleLogout}>
              Sign out
            </button>
          </div>
        </header>

        <main className="ui-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
