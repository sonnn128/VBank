import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { ConfigProvider, App as AntdApp } from 'antd'
import { AuthProvider } from './contexts/AuthContext'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Transfer from './pages/Transfer'
import AccountBank from './pages/AccountBank'
import LoanOffers from './pages/LoanOffers'
import TransactionDetails from './pages/TransactionDetails'
import ProtectedRoute from './components/ProtectedRoute'
import Layout from './components/Layout'

function App() {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#1890ff',
        },
      }}
    >
      <AntdApp>
        <AuthProvider>
          <Router>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/" element={
                <ProtectedRoute>
                  <Layout>
                    <Navigate to="/dashboard" replace />
                  </Layout>
                </ProtectedRoute>
              } />
              <Route path="/dashboard" element={
                <ProtectedRoute>
                  <Layout>
                    <Dashboard />
                  </Layout>
                </ProtectedRoute>
              } />
              <Route path="/transfer" element={
                <ProtectedRoute>
                  <Layout>
                    <Transfer />
                  </Layout>
                </ProtectedRoute>
              } />
              <Route path="/account-bank" element={
                <ProtectedRoute>
                  <Layout>
                    <AccountBank />
                  </Layout>
                </ProtectedRoute>
              } />
              <Route path="/loan-offers" element={
                <ProtectedRoute>
                  <Layout>
                    <LoanOffers />
                  </Layout>
                </ProtectedRoute>
              } />
              <Route path="/transaction-details" element={
                <ProtectedRoute>
                  <Layout>
                    <TransactionDetails />
                  </Layout>
                </ProtectedRoute>
              } />
            </Routes>
          </Router>
        </AuthProvider>
      </AntdApp>
    </ConfigProvider>
  )
}

export default App
