import { createContext, useContext, useState } from 'react'

const AUTH_STORAGE_KEY = 'userhub_auth'
export const MOCK_VALID_PHONE = '+254712345678'

const AuthContext = createContext(null)

function readStoredUser() {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser)

  function login(phone) {
    const normalized = phone.trim()

    if (normalized !== MOCK_VALID_PHONE) {
      return {
        success: false,
        error: `Invalid credentials. Please use ${MOCK_VALID_PHONE}.`,
      }
    }

    const nextUser = { phone: normalized }
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(nextUser))
    setUser(nextUser)

    return { success: true }
  }

  function logout() {
    localStorage.removeItem(AUTH_STORAGE_KEY)
    setUser(null)
  }

  const value = {
    user,
    isAuthenticated: Boolean(user),
    login,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
