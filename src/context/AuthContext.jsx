import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { createInitialUsers } from '../data/seed'
import { ADMIN_CREDENTIALS } from '../utils/constants'
import { getTodayStr } from '../utils/dateUtils'
import {
  STORAGE_KEYS,
  loadFromStorage,
  removeFromStorage,
  saveToStorage,
} from '../utils/storage'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => {
    const stored = loadFromStorage(STORAGE_KEYS.USERS, null)
    if (Array.isArray(stored) && stored.length > 0) return stored
    const initial = createInitialUsers()
    saveToStorage(STORAGE_KEYS.USERS, initial)
    return initial
  })

  const [currentUser, setCurrentUser] = useState(() => {
    return loadFromStorage(STORAGE_KEYS.SESSION, null)
  })

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.USERS, users)
  }, [users])

  useEffect(() => {
    if (currentUser) {
      saveToStorage(STORAGE_KEYS.SESSION, currentUser)
    } else {
      removeFromStorage(STORAGE_KEYS.SESSION)
    }
  }, [currentUser])

  const register = useCallback(
    ({ name, email, phone, password }) => {
      const normalizedEmail = email.trim().toLowerCase()
      if (normalizedEmail === ADMIN_CREDENTIALS.email.toLowerCase()) {
        return { success: false, error: 'This email address is reserved.' }
      }
      const exists = users.some((u) => u.email.toLowerCase() === normalizedEmail)
      if (exists) {
        return {
          success: false,
          error: 'An account with this email already exists. Please log in instead.',
        }
      }

      const newUser = {
        id: `user-${Date.now()}`,
        name: name.trim(),
        email: normalizedEmail,
        phone: phone?.trim() || '',
        password,
        role: 'customer',
        createdAt: getTodayStr(),
      }

      setUsers((prev) => [...prev, newUser])
      const { password: _ignored, ...safeUser } = newUser
      setCurrentUser(safeUser)
      return { success: true, user: safeUser }
    },
    [users]
  )

  const login = useCallback(
    ({ email, password }) => {
      const normalizedEmail = email.trim().toLowerCase()
      const found = users.find(
        (u) => u.email.toLowerCase() === normalizedEmail && u.password === password
      )
      if (!found) {
        return { success: false, error: 'Invalid email or password.' }
      }
      const { password: _ignored, ...safeUser } = found
      setCurrentUser(safeUser)
      return { success: true, user: safeUser }
    },
    [users]
  )

  const adminLogin = useCallback(({ email, password }) => {
    const normalizedEmail = email.trim().toLowerCase()
    if (
      normalizedEmail === ADMIN_CREDENTIALS.email.toLowerCase() &&
      password === ADMIN_CREDENTIALS.password
    ) {
      const adminSession = {
        id: 'admin-stayease',
        name: ADMIN_CREDENTIALS.name,
        email: ADMIN_CREDENTIALS.email,
        role: 'admin',
      }
      setCurrentUser(adminSession)
      return { success: true, user: adminSession }
    }
    return { success: false, error: 'Invalid admin email or password.' }
  }, [])

  const logout = useCallback(() => {
    setCurrentUser(null)
  }, [])

  const isAdmin = currentUser?.role === 'admin'
  const isCustomer = currentUser?.role === 'customer'

  return (
    <AuthContext.Provider
      value={{
        users,
        customers: users.filter((u) => u.role === 'customer'),
        currentUser,
        isAdmin,
        isCustomer,
        register,
        login,
        adminLogin,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
