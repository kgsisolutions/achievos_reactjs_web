import { useNavigate } from 'react-router-dom'
import { useAuth, type Role } from '../../app/providers/AuthProvider'

export default function Unauthorized() {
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
