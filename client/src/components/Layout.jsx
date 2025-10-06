import React, { useState } from 'react'
import { Layout as AntLayout, Menu, Button, Avatar, Dropdown, theme, Typography, Space, Badge } from 'antd'
import { 
  DashboardOutlined, 
  SwapOutlined, 
  BankOutlined, 
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UserOutlined,
  BellOutlined,
  SettingOutlined,
  CreditCardOutlined,
  HistoryOutlined
} from '@ant-design/icons'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

const { Header, Sider, Content } = AntLayout
const { Text } = Typography

// eslint-disable-next-line react/prop-types
const Layout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const {
    token: { colorBgContainer, borderRadiusLG, colorTextSecondary },
  } = theme.useToken()


  const menuItems = [
    {
      key: '/dashboard',
      icon: <DashboardOutlined style={{ fontSize: '18px', color: 'white', textShadow: '0 1px 2px rgba(0, 0, 0, 0.1)' }} />,
      label: 'Dashboard',
    },
    {
      key: '/transfer',
      icon: <SwapOutlined style={{ fontSize: '18px', color: 'white', textShadow: '0 1px 2px rgba(0, 0, 0, 0.1)' }} />,
      label: 'Chuyển tiền',
    },
    {
      key: '/account-bank',
      icon: <BankOutlined style={{ fontSize: '18px', color: 'white', textShadow: '0 1px 2px rgba(0, 0, 0, 0.1)' }} />,
      label: 'Tài khoản ngân hàng',
    },
    {
      key: '/loan-offers',
      icon: <CreditCardOutlined style={{ fontSize: '18px', color: 'white', textShadow: '0 1px 2px rgba(0, 0, 0, 0.1)' }} />,
      label: 'Gói vay',
    },
    {
      key: '/transaction-history',
      icon: <HistoryOutlined style={{ fontSize: '18px', color: 'white', textShadow: '0 1px 2px rgba(0, 0, 0, 0.1)' }} />,
      label: 'Lịch sử giao dịch',
    },
  ]

  const handleMenuClick = ({ key }) => {
    navigate(key)
  }

  const handleLogout = () => {
    console.log('🚪 Layout: Logging out...')
    logout()
    navigate('/login')
  }

  const userMenuItems = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: 'Thông tin cá nhân',
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: 'Cài đặt',
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Đăng xuất',
      onClick: handleLogout,
    },
  ]

  return (
    <AntLayout style={{ minHeight: '100vh', background: '#f8fafc' }}>
      <Sider 
        trigger={null} 
        collapsible 
        collapsed={collapsed}
        width={280}
        collapsedWidth={80}
        style={{
          background: 'linear-gradient(180deg, #0ea5e9 0%, #0284c7 50%, #0369a1 100%)',
          boxShadow: '8px 0 32px rgba(14, 165, 233, 0.25)',
          borderRight: '1px solid rgba(255, 255, 255, 0.15)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Background Pattern */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at 20% 50%, rgba(14, 165, 233, 0.2) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(2, 132, 199, 0.15) 0%, transparent 50%)',
          opacity: 0.4,
        }} />
        
        <div style={{ 
          height: 72, 
          margin: collapsed ? '20px 10px' : '20px', 
          background: 'rgba(255, 255, 255, 0.15)',
          borderRadius: 20,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontWeight: '800',
          fontSize: collapsed ? '18px' : '28px',
          transition: 'all 0.3s ease',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          fontFamily: "'Inter', 'SF Pro Display', sans-serif",
          letterSpacing: '-0.02em',
          position: 'relative',
          zIndex: 1,
          boxShadow: '0 8px 32px rgba(14, 165, 233, 0.3)',
        }}>
          {collapsed ? 'VB' : 'VBank'}
        </div>
        
        <div style={{ padding: collapsed ? '0 10px' : '0 20px', position: 'relative', zIndex: 1 }}>
          <Menu
            theme="dark"
            mode="inline"
            selectedKeys={[location.pathname]}
            items={menuItems}
            onClick={handleMenuClick}
            style={{
              background: 'transparent',
              border: 'none',
              fontFamily: "'Inter', sans-serif",
            }}
            itemStyle={{
              height: '56px',
              marginBottom: '12px',
              borderRadius: '16px',
              display: 'flex',
              alignItems: 'center',
              fontFamily: "'Inter', sans-serif",
              fontWeight: '700',
              fontSize: '16px',
              transition: 'all 0.3s ease',
              background: 'rgba(255, 255, 255, 0.15)',
              border: '1px solid rgba(255, 255, 255, 0.25)',
              color: 'white',
              padding: '0 20px',
              whiteSpace: 'nowrap',
              overflow: 'visible',
              textShadow: '0 1px 2px rgba(0, 0, 0, 0.1)',
            }}
            activeStyle={{
              background: 'rgba(255, 255, 255, 0.3)',
              border: '1px solid rgba(255, 255, 255, 0.5)',
              boxShadow: '0 4px 16px rgba(14, 165, 233, 0.4)',
              color: 'white',
              textShadow: '0 1px 3px rgba(0, 0, 0, 0.2)',
            }}
          />
        </div>
      </Sider>
      <AntLayout>
        <Header
          style={{
            padding: '0 32px',
            background: 'rgba(255, 255, 255, 0.98)',
            backdropFilter: 'blur(20px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 4px 20px rgba(14, 165, 233, 0.1)',
            borderBottom: '1px solid rgba(14, 165, 233, 0.1)',
            position: 'sticky',
            top: 0,
            zIndex: 100,
            fontFamily: "'Inter', sans-serif",
          }}
        >
          <Space align="center">
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
              style={{
                fontSize: '18px',
                width: 48,
                height: 48,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 8,
                transition: 'all 0.3s ease',
              }}
            />
            <div style={{ 
              height: 24, 
              width: 1, 
              background: '#e8e8e8',
              margin: '0 16px'
            }} />
            <Text strong style={{ fontSize: '18px', color: colorTextSecondary }}>
              {menuItems.find(item => item.key === location.pathname)?.label || 'Dashboard'}
            </Text>
          </Space>
          
          <Space align="center" size="large">
            <Badge count={3} size="small">
              <Button
                type="text"
                icon={<BellOutlined />}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 8,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              />
            </Badge>
            
            <Space align="center" style={{ 
              padding: '12px 20px',
              transition: 'all 0.2s ease',
            }}>
              <Avatar 
                size="small" 
                icon={<UserOutlined />}
                style={{ 
                  background: '#0ea5e9',
                  boxShadow: '0 2px 4px rgba(14, 165, 233, 0.3)',
                }}
              />
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                <Text strong style={{ 
                  fontSize: '16px', 
                  lineHeight: 1.2,
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: '600',
                  color: '#1a202c'
                }}>
                  {user?.firstName} {user?.lastName}
                </Text>
              </div>
              <Dropdown
                menu={{ items: userMenuItems }}
                placement="bottomRight"
                trigger={['click']}
              >
                <Button
                  type="text"
                  style={{
                    width: 24,
                    height: 24,
                    padding: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <SettingOutlined style={{ fontSize: '12px' }} />
                </Button>
              </Dropdown>
            </Space>
          </Space>
        </Header>
        <Content
          style={{
            margin: 32,
            padding: 0,
            minHeight: 'calc(100vh - 112px)',
            background: 'transparent',
            fontFamily: "'Inter', sans-serif",
          }}
        >
          <div
            style={{
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
              padding: 24,
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
              border: '1px solid #f0f0f0',
              minHeight: 'calc(100vh - 160px)',
            }}
          >
            {children}
          </div>
        </Content>
      </AntLayout>
    </AntLayout>
  )
}

export default Layout
