import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'

export type Role = 'super_admin' | 'admin' | 'teacher' | 'student'

export type User = {
  name: string
  email: string
  role: Role
}

type AuthContextValue = {
  user: User | null
  login: (email: string, password: string) => { success: true } | { success: false; message: string }
  logout: () => void
}

const STORAGE_KEY = 'achievos-auth-user'

const users: Array<User & { password: string }> = [
  { name: 'Super Admin', email: 'superadmin@achievos.com', password: 'Super@123', role: 'super_admin' },
  { name: 'Admin', email: 'admin@achievos.com', password: 'Admin@123', role: 'admin' },
  { name: 'Teacher', email: 'teacher@achievos.com', password: 'Teacher@123', role: 'teacher' },
  { name: 'Student', email: 'student@achievos.com', password: 'Student@123', role: 'student' },
]

const AuthContext = createContext<AuthContextValue | null>(null)

function readStoredUser(): User | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return value ? (JSON.parse(value) as User) : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(readStoredUser)

  const login = (email: string, password: string): { success: true } | { success: false; message: string } => {
    const match = users.find(
      (account) =>
        account.email.toLowerCase() === email.trim().toLowerCase() &&
        account.password === password,
    )

    if (!match) {
      return { success: false, message: 'Invalid email or password.' }
    }

    const authenticatedUser: User = {
      name: match.name,
      email: match.email,
      role: match.role,
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(authenticatedUser))
    setUser(authenticatedUser)
    return { success: true }
  }

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY)
    setUser(null)
  }

  const value = useMemo(() => ({ user, login, logout }), [user])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}