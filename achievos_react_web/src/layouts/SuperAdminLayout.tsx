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
  IconLogout,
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

const navGroups: { heading: string; items: NavItem[] }[] = [
  {
    heading: 'Overview',
    items: [{ to: '/super-admin', label: 'Dashboard', icon: <IconDashboard />, end: true }],
  },
  {
    heading: 'Manage',
    items: [
      { to: '/super-admin/organisations', label: 'Organisations', icon: <IconBuilding /> },
      { to: '/super-admin/admins', label: 'Admins', icon: <IconUserShield /> },
      { label: 'Users', icon: <IconUsers /> },
      { label: 'Roles & permissions', icon: <IconLock /> },
    ],
  },
  {
    heading: 'Academics & finance',
    items: [
      { to: '/super-admin/education', label: 'Education', icon: <IconGraduation /> },
      { label: 'Examinations', icon: <IconClipboard /> },
      { label: 'Payments', icon: <IconCard /> },
      { label: 'Scholarships', icon: <IconAward /> },
      { label: 'Reports', icon: <IconChart /> },
      { label: 'Settings', icon: <IconSettings /> },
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
    <div className={`ui-shell${dark ? ' ui-shell--dark' : ''}`}>
      <aside className={`ui-sidebar${menuOpen ? ' is-open' : ''}`} aria-label="Super Admin navigation">
        <Link to="/super-admin" className="ui-brand" onClick={() => setMenuOpen(false)}>
          <span className="ui-brand__mark">A</span>
          <span>
            <span className="ui-brand__name">Achievos</span>
            <span className="ui-brand__role">Super Admin portal</span>
          </span>
        </Link>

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
            <button type="button" className="ui-icon-btn" onClick={handleLogout} aria-label="Log out" title="Log out">
              <IconLogout size={18} />
            </button>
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
            <button type="button" className="ui-icon-btn ui-bell" aria-label="Notifications">
              <IconBell />
            </button>
            <span className="ui-topbar__divider" />
            <span className="ui-topbar__user">
              <Avatar name={name} size={34} />
              <span>
                <strong>{name}</strong>
                <span>Super Admin</span>
              </span>
            </span>
          </div>
        </header>

        <main className="ui-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
