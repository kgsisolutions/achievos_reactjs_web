import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'

export type Role = 'super_admin' | 'admin' | 'teacher' | 'student'

export type User = {
  name: string
  email: string
  role: Role
}

type AuthContextValue = {
  user: User | null
  login: (email: string, password: string) => LoginResult
  logout: () => void
  updateProfile: (updates: Pick<User, 'name' | 'email'>) => void
}

type LoginResult = { success: true; user: User } | { success: false; message: string }

// The session lives only in this browser tab (sessionStorage): a refresh keeps you signed in,
// but opening the app again always starts at the login screen.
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
    // Drop sign-ins saved by older builds, which kept the user signed in across visits.
    localStorage.removeItem(STORAGE_KEY)
    const value = sessionStorage.getItem(STORAGE_KEY)
    return value ? (JSON.parse(value) as User) : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(readStoredUser)

  const login = (email: string, password: string): LoginResult => {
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
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(authenticatedUser))
    setUser(authenticatedUser)
    return { success: true, user: authenticatedUser }
  }

  const logout = () => {
    sessionStorage.removeItem(STORAGE_KEY)
    setUser(null)
  }

  const updateProfile = useCallback((updates: Pick<User, 'name' | 'email'>) => {
    if (!user) throw new Error('Cannot update a profile without an authenticated user.')
    const updatedUser = { ...user, ...updates }
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUser))
    setUser(updatedUser)
  }, [user])

  const value = useMemo(() => ({ user, login, logout, updateProfile }), [user, updateProfile])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}