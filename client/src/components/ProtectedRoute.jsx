import React from 'react'
import { Navigate } from 'react-router-dom'
import { Spin } from 'antd'
import { useAuth } from '../hooks/useAuth'

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth()

  console.log("🛡️ ProtectedRoute - isAuthenticated:", isAuthenticated, "loading:", loading);

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh' 
      }}>
        <Spin size="large" />
      </div>
    )
  }

  if (!isAuthenticated) {
    console.log("❌ ProtectedRoute - redirecting to login");
    return <Navigate to="/login" replace />
  }

  console.log("✅ ProtectedRoute - rendering children");
  return children
}

export default ProtectedRoute
