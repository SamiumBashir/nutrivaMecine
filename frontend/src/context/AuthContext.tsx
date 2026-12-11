'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { authApi } from '@/lib/api'
import type { User } from '@/types/product'

interface AuthContextType {
  user: User | null
  token: string | null
  isLoading: boolean
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<void>
  register: (data: { email: string; password: string; firstName: string; lastName: string; phone?: string }) => Promise<void>
  logout: () => Promise<void>
  refreshUser: () => Promise<void>
  forgotPassword: (email: string) => Promise<void>
  resetPassword: (token: string, password: string) => Promise<void>
  sendVerificationEmail: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const initAuth = async () => {
      const storedToken = localStorage.getItem('nutriva_token')
      if (storedToken) {
        setToken(storedToken)
        try {
          const userData = await authApi.getMe()
          setUser(userData)
        } catch {
          localStorage.removeItem('nutriva_token')
          setToken(null)
        }
      }
      setIsLoading(false)
    }
    initAuth()
  }, [])

  const login = async (email: string, password: string) => {
    const { user: userData, token: authToken } = await authApi.login(email, password)
    setUser(userData)
    setToken(authToken)
    localStorage.setItem('nutriva_token', authToken)
  }

  const register = async (data: { email: string; password: string; firstName: string; lastName: string; phone?: string }) => {
    const { user: userData, token: authToken } = await authApi.register(data)
    setUser(userData)
    setToken(authToken)
    localStorage.setItem('nutriva_token', authToken)
  }

  const logout = async () => {
    try {
      await authApi.logout()
    } finally {
      setUser(null)
      setToken(null)
      localStorage.removeItem('nutriva_token')
    }
  }

  const refreshUser = async () => {
    if (token) {
      try {
        const userData = await authApi.getMe()
        setUser(userData)
      } catch {
        setUser(null)
        setToken(null)
        localStorage.removeItem('nutriva_token')
      }
    }
  }

  const forgotPassword = async (email: string) => {
    await authApi.forgotPassword(email)
  }

  const resetPassword = async (token: string, password: string) => {
    await authApi.resetPassword(token, password)
  }

  const sendVerificationEmail = async () => {
    if (user?.email) {
      await authApi.sendVerificationEmail(user.email)
    }
  }

  return (
    <AuthContext.Provider value={{
      user,
      token,
      isLoading,
      isAuthenticated: !!user,
      login,
      register,
      logout,
      refreshUser,
      forgotPassword,
      resetPassword,
      sendVerificationEmail,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}