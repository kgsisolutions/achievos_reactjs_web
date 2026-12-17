<<<<<<< Updated upstream
import { Navigate, Outlet, Route, Routes, useNavigate } from 'react-router-dom'
import { AuthProvider, useAuth, type Role } from './app/providers/AuthProvider'
import Login from './pages/auth/Login'
<<<<<<< Updated upstream
import ForgotPassword from './pages/auth/ForgotPassword'
import ResetPassword from './pages/auth/ResetPassword'
import Register from './pages/auth/Register'
=======
import StudentDashboard from './pages/student/Dashboard/Dashboard'
import MyProfile from './pages/student/Profile/MyProfile'
>>>>>>> Stashed changes
import './App.css'

function ProtectedRoute({ allowedRoles }: { allowedRoles: Role[] }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  if (!allowedRoles.includes(user.role)) return <Navigate to="/unauthorized" replace />
  return <Outlet />
}

const roleLabels: Record<Role, string> = {
  super_admin: 'Super Admin',
  admin: 'Admin',
  teacher: 'Teacher',
  student: 'Student',
}

function Dashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  if (!user) return null

  const features: Record<Role, string[]> = {
    super_admin: ['Manage organizations', 'Manage users and roles', 'View system reports', 'Audit configuration'],
    admin: ['Manage students and teachers', 'Manage programs', 'Schedule examinations', 'View reports'],
    teacher: ['View assigned classes', 'Manage questions', 'Record results', 'View student performance'],
    student: ['View enrolled programs', 'Take examinations', 'View results', 'Manage profile'],
  }

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <main className="dashboard-page">
      <aside className="dashboard-sidebar">
        <div className="sidebar-brand">
          <div className="brand-mark">A</div>
          <span>Achievos</span>
        </div>
        <nav aria-label="Main navigation">
          <button className="nav-item active" type="button">Dashboard</button>
          {features[user.role].slice(0, 3).map((feature) => (
            <button className="nav-item" type="button" key={feature}>{feature}</button>
          ))}
        </nav>
      </aside>

      <section className="dashboard-content">
        <header className="dashboard-header">
          <div>
            <p className="eyebrow">{roleLabels[user.role]} portal</p>
            <h1>Welcome, {user.name}</h1>
          </div>
          <button type="button" className="logout-button" onClick={handleLogout}>Log out</button>
        </header>

        <div className="dashboard-grid">
          {features[user.role].map((feature, index) => (
            <article className="feature-card" key={feature}>
              <span className="feature-number">{index + 1}</span>
              <h2>{feature}</h2>
              <p>Available for {roleLabels[user.role]} users.</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

function Unauthorized() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const rolePaths: Record<Role, string> = {
    super_admin: '/super-admin',
    admin: '/admin',
    teacher: '/teacher',
    student: '/student',
  }

  return (
    <main className="unauthorized-page">
      <h1>Access denied</h1>
      <p>You do not have permission to view this page.</p>
      <button type="button" onClick={() => navigate(user ? rolePaths[user.role] : '/login', { replace: true })}>
        Go to your dashboard
      </button>
    </main>
  )
}

function AppRoutes() {
  const { user } = useAuth()

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/register" element={<Register />} />
      <Route element={<ProtectedRoute allowedRoles={['super_admin']} />}>
        <Route path="/super-admin" element={<Dashboard />} />
      </Route>
      <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
        <Route path="/admin" element={<Dashboard />} />
      </Route>
      <Route element={<ProtectedRoute allowedRoles={['teacher']} />}>
        <Route path="/teacher" element={<Dashboard />} />
      </Route>
      <Route element={<ProtectedRoute allowedRoles={['student']} />}>
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/student/profile" element={<MyProfile />} />
      </Route>
      <Route path="/unauthorized" element={<Unauthorized />} />
      <Route path="/" element={<Navigate to={user ? `/${user.role.replace('_', '-')}` : '/login'} replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  )
}
=======
// The app root and routes live in src/app (App.tsx and router.tsx).
export { default } from './app/App'
>>>>>>> Stashed changes
