import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { ConfigProvider, App as AntdApp } from 'antd'
import { Provider } from 'react-redux'
import { store } from './store/store'
import AuthProvider from './contexts/AuthProvider'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Transfer from './pages/Transfer'
import AccountBank from './pages/AccountBank'
import LoanOffers from './pages/LoanOffers'
import TransactionHistory from './pages/TransactionHistory'
import ProtectedRoute from './components/ProtectedRoute'
import Layout from './components/Layout'

function AppContent() {
  return (
    <AuthProvider>
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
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
          <Route path="/transaction-history" element={
            <ProtectedRoute>
              <Layout>
                <TransactionHistory />
              </Layout>
            </ProtectedRoute>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  )
}

function App() {
  return (
    <Provider store={store}>
      <ConfigProvider
      theme={{
        token: {
          // Primary Colors
          colorPrimary: '#1890ff',
          colorPrimaryHover: '#40a9ff',
          colorPrimaryActive: '#096dd9',
          
          // Success Colors
          colorSuccess: '#52c41a',
          colorSuccessHover: '#73d13d',
          colorSuccessActive: '#389e0d',
          
          // Warning Colors
          colorWarning: '#faad14',
          colorWarningHover: '#ffc53d',
          colorWarningActive: '#d48806',
          
          // Error Colors
          colorError: '#ff4d4f',
          colorErrorHover: '#ff7875',
          colorErrorActive: '#d9363e',
          
          // Info Colors
          colorInfo: '#13c2c2',
          colorInfoHover: '#36cfc9',
          colorInfoActive: '#08979c',
          
          // Text Colors
          colorText: '#262626',
          colorTextSecondary: '#595959',
          colorTextTertiary: '#8c8c8c',
          colorTextQuaternary: '#bfbfbf',
          
          // Background Colors
          colorBgContainer: '#ffffff',
          colorBgElevated: '#ffffff',
          colorBgLayout: '#fafafa',
          colorBgSpotlight: '#f5f5f5',
          
          // Border Colors
          colorBorder: '#d9d9d9',
          colorBorderSecondary: '#e8e8e8',
          colorBorderTertiary: '#f0f0f0',
          
          // Border Radius
          borderRadius: 8,
          borderRadiusLG: 12,
          borderRadiusSM: 6,
          borderRadiusXS: 4,
          
          // Font
          fontFamily: "'Inter', 'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif",
          fontSize: 16,
          fontSizeLG: 18,
          fontSizeSM: 14,
          fontSizeXL: 20,
          fontSizeHeading1: 32,
          fontSizeHeading2: 24,
          fontSizeHeading3: 20,
          fontSizeHeading4: 16,
          fontSizeHeading5: 14,
          
          // Line Height
          lineHeight: 1.5,
          lineHeightLG: 1.6,
          lineHeightSM: 1.4,
          
          // Font Weight
          fontWeightStrong: 600,
          
          // Box Shadow
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
          boxShadowSecondary: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
          boxShadowTertiary: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
          
          // Motion
          motionDurationSlow: '0.5s',
          motionDurationMid: '0.3s',
          motionDurationFast: '0.15s',
          motionEaseInOut: 'cubic-bezier(0.645, 0.045, 0.355, 1)',
          motionEaseOut: 'cubic-bezier(0.215, 0.61, 0.355, 1)',
          motionEaseIn: 'cubic-bezier(0.55, 0.055, 0.675, 0.19)',
          
          // Control Height
          controlHeight: 40,
          controlHeightLG: 48,
          controlHeightSM: 32,
          
          // Padding
          padding: 16,
          paddingLG: 24,
          paddingSM: 12,
          paddingXS: 8,
          
          // Margin
          margin: 16,
          marginLG: 24,
          marginSM: 12,
          marginXS: 8,
        },
        components: {
          Layout: {
            headerBg: '#ffffff',
            siderBg: '#001529',
            bodyBg: '#fafafa',
          },
          Card: {
            borderRadius: 12,
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
            paddingLG: 24,
          },
          Button: {
            borderRadius: 8,
            fontWeight: 500,
            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
          },
          Input: {
            borderRadius: 8,
            paddingInline: 12,
            paddingBlock: 8,
          },
          Table: {
            borderRadius: 8,
            headerBg: '#fafafa',
            rowHoverBg: '#f5f5f5',
          },
          Menu: {
            borderRadius: 8,
            itemBorderRadius: 6,
          },
          Modal: {
            borderRadius: 12,
            paddingLG: 24,
          },
          Form: {
            labelFontSize: 14,
            labelColor: '#262626',
            itemMarginBottom: 20,
          },
          Typography: {
            titleMarginBottom: 16,
            titleMarginTop: 0,
          },
        },
      }}
    >
      <AntdApp>
        <AppContent />
      </AntdApp>
    </ConfigProvider>
    </Provider>
  )
}

export default App
