import React, { createContext, useContext, useState, useEffect, useMemo } from 'react'
import { App as AntdApp } from 'antd'
import { authService } from '../services/authService'
import PropTypes from 'prop-types'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(localStorage.getItem('token'))
  const [loading, setLoading] = useState(true)
  const { message } = AntdApp.useApp()

  useEffect(() => {
    if (token) {
      // Verify token on app load
      authService.introspect(token)
        .then(response => {
          if (response.data.result.valid) {
            setUser(response.data.result.data)
          } else {
            logout()
          }
        })
        .catch(() => {
          logout()
        })
        .finally(() => {
          setLoading(false)
        })
    } else {
      setLoading(false)
    }
  }, [token])

  const login = async (credentials) => {
    try {
      const response = await authService.login(credentials)
      const { token: newToken } = response.data.result
      
      // Set token first
      setToken(newToken)
      localStorage.setItem('token', newToken)
      
      // Get user info using the token
      try {
        console.log('Getting user info for:', credentials.username)
        const userResponse = await authService.getUserByUsername(credentials.username)
        console.log('User response:', userResponse)
        setUser(userResponse.data)
      } catch (userError) {
        console.error('Failed to get user info:', userError)
        // Still proceed with login even if user info fails
        setUser({ username: credentials.username })
      }
      
      message.success('Đăng nhập thành công!')
      return { success: true }
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Đăng nhập thất bại'
      message.error(errorMessage)
      return { success: false, error: errorMessage }
    }
  }

  const register = async (userData) => {
    try {
      const response = await authService.register(userData)
      message.success('Đăng ký thành công!')
      return { success: true, data: response.data }
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Đăng ký thất bại'
      message.error(errorMessage)
      return { success: false, error: errorMessage }
    }
  }

  const logout = async () => {
    try {
      if (token) {
        await authService.logout(token)
      }
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      setToken(null)
      setUser(null)
      localStorage.removeItem('token')
    }
  }

  const isAuthenticated = !!token && !!user

  const value = useMemo(() => ({
    user,
    token,
    login,
    register,
    logout,
    loading,
    isAuthenticated
  }), [user, token, login, register, logout, loading, isAuthenticated])

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired
}
