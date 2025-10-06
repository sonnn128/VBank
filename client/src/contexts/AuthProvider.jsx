import React, { useEffect, useState, useRef, memo } from 'react'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { loadUserFromStorage } from '../store/authSlice'

// eslint-disable-next-line react/prop-types
const AuthProvider = memo(({ children }) => {
  const dispatch = useAppDispatch()
  const { loading } = useAppSelector((state) => state.auth)
  const [initialized, setInitialized] = useState(false)
  const hasInitialized = useRef(false)
  
  console.log('🔄 AuthProvider: Render - initialized:', initialized, 'loading:', loading)

  useEffect(() => {
    if (!hasInitialized.current) {
      hasInitialized.current = true
      console.log('🔄 AuthProvider: Initializing...')
      
      // Check if we already have user data in localStorage
      const token = localStorage.getItem("token")
      const currentUser = localStorage.getItem("currentUser")
      
      if (token && currentUser) {
        console.log('🔄 AuthProvider: Found user data, loading...')
        // If we have data, load it
        dispatch(loadUserFromStorage()).finally(() => {
          console.log('🔄 AuthProvider: Load completed')
          setInitialized(true)
        })
      } else {
        // If no data, just set initialized to true
        console.log('🔄 AuthProvider: No user data found, skipping load')
        setInitialized(true)
      }
    }
  }, []) // Empty dependency array to run only once

  if (!initialized) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        fontSize: '18px'
      }}>
        Initializing...
      </div>
    )
  }

  return children
})

AuthProvider.displayName = 'AuthProvider'

export default AuthProvider
