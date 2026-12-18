import { Navigate, Outlet, Route, Routes, useNavigate } from 'react-router-dom'
import { useAuth, type Role } from './providers/AuthProvider'
import Login from '../pages/auth/Login'
import ForgotPassword from '../pages/auth/ForgotPassword'
import ResetPassword from '../pages/auth/ResetPassword'
import Register from '../pages/auth/Register'
import Unauthorized from '../pages/errors/Unauthorized'
import SuperAdminLayout from '../layouts/SuperAdminLayout'
import SuperAdminDashboard from '../pages/super-admin/Dashboard/Dashboard'
import AdminList from '../pages/super-admin/Admins/AdminList'
import AddAdmin from '../pages/super-admin/Admins/AddAdmin'
import OrganisationList from '../pages/super-admin/Organisations/OrganisationList'
import AddOrganisation from '../pages/super-admin/Organisations/AddOrganisation'
import OrganisationDetails from '../pages/super-admin/Organisations/OrganisationDetails'
import AddOrgStudent from '../pages/super-admin/Organisations/AddOrgStudent'
import EducationOverview from '../pages/super-admin/Education/EducationOverview'
import StudentDashboard from '../pages/student/Dashboard/Dashboard'
import MyProfile from '../pages/student/Profile/MyProfile'
import LiveSessionExam from '../pages/student/examinations/LiveSessionExam'
import AdminLayout from '../layouts/AdminLayout'
import AdminDashboard from '../pages/admin/Dashboard/Dashboard'
import AdminEducationOverview from '../pages/admin/Education/Education'
import AcademicYears from '../pages/admin/Education/AcademicYears'
import Classes from '../pages/admin/Education/Classes'
import Degrees from '../pages/admin/Education/Degrees'
import EducationTypes from '../pages/admin/Education/EducationTypes'
import Streams from '../pages/admin/Education/Streams'
import Subjects from '../pages/admin/Education/Subjects'
import Topics from '../pages/admin/Education/Topics'
import EnrollmentList from '../pages/admin/Enrollments/EnrollmentList'
import ExamList from '../pages/admin/Examinations/ExamList'
import Notifications from '../pages/admin/notifications/Notifications'
import PaymentList from '../pages/admin/Payments/PaymentList'
import AdminProfile from '../pages/admin/AdminProfile'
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

/** Placeholder home for the Admin, Teacher and Student portals until their screens are built. */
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

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/register" element={<Register />} />
      <Route element={<ProtectedRoute allowedRoles={['super_admin']} />}>
        <Route path="/super-admin" element={<SuperAdminLayout />}>
          <Route index element={<SuperAdminDashboard />} />
          <Route path="organisations" element={<OrganisationList />} />
          <Route path="organisations/new" element={<AddOrganisation />} />
          <Route path="organisations/:orgId" element={<OrganisationDetails />} />
          <Route path="organisations/:orgId/students/new" element={<AddOrgStudent />} />
          <Route path="admins" element={<AdminList />} />
          <Route path="admins/new" element={<AddAdmin />} />
          <Route path="education" element={<EducationOverview />} />
        </Route>
      </Route>
      <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="education" element={<AdminEducationOverview />} />
          <Route path="education/academic-years" element={<AcademicYears />} />
          <Route path="education/classes" element={<Classes />} />
          <Route path="education/degrees" element={<Degrees />} />
          <Route path="education/education-types" element={<EducationTypes />} />
          <Route path="education/streams" element={<Streams />} />
          <Route path="education/subjects" element={<Subjects />} />
          <Route path="education/topics" element={<Topics />} />
          <Route path="enrollments" element={<EnrollmentList />} />
          <Route path="examinations" element={<ExamList />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="payments" element={<PaymentList />} />
          <Route path="profile" element={<AdminProfile />} />
        </Route>
      </Route>
      <Route element={<ProtectedRoute allowedRoles={['teacher']} />}>
        <Route path="/teacher" element={<Dashboard />} />
      </Route>
      <Route element={<ProtectedRoute allowedRoles={['student']} />}>
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/student/profile" element={<MyProfile />} />
        <Route path="/student/exam/:examId" element={<LiveSessionExam />} />
      </Route>
      <Route path="/unauthorized" element={<Unauthorized />} />
      {/* Opening the app always starts at the login screen. */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}
