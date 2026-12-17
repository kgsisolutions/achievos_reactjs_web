import { AuthProvider } from './providers/AuthProvider'
import AppRoutes from './router'
import '../App.css'

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  )
}
