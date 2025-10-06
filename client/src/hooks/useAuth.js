import { useAppDispatch, useAppSelector } from '../store/hooks'
import { loginUser, registerUser, logoutUser, clearError } from '../store/authSlice'
import { useCallback } from 'react'

export const useAuth = () => {
  const dispatch = useAppDispatch()
  const auth = useAppSelector((state) => state.auth)

  const login = useCallback(async (credentials) => {
    console.log('🔐 useAuth: Starting login with:', credentials)
    
    try {
      const result = dispatch(loginUser(credentials))
      console.log('🔐 useAuth: Login result:', result)
      return result
    } catch (error) {
      console.error('💥 useAuth: Login error:', error)
      throw error
    }
  }, [dispatch])

  const register = useCallback(async (userData) => {
    console.log('📝 useAuth: Starting register...')
    const result = dispatch(registerUser(userData))
    console.log('📝 useAuth: Register result:', result)
    return result
  }, [dispatch])

  const logout = useCallback(async () => {
    console.log('🚪 useAuth: Starting logout...')
    const result = dispatch(logoutUser(auth.token))
    console.log('🚪 useAuth: Logout result:', result)
    return result
  }, [dispatch, auth.token])

  const clearAuthError = useCallback(() => {
    dispatch(clearError())
  }, [dispatch])

  return {
    ...auth,
    login,
    register,
    logout,
    clearError: clearAuthError
  }
}
