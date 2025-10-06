import React, { useState, useEffect } from 'react'
import { Row, Col, Card, Statistic, Table, Typography, Spin, Progress, Tag, Space, Button } from 'antd'
import { 
  SwapOutlined, 
  BankOutlined, 
  FileTextOutlined,
  RiseOutlined,
  FallOutlined,
  EyeOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  WalletOutlined,
  CreditCardOutlined,
  HistoryOutlined
} from '@ant-design/icons'
import { useAuth } from '../hooks/useAuth'
import { useNavigate } from 'react-router-dom'
import api from '../services/authService'

const { Title, Text } = Typography

const Dashboard = () => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [accountData, setAccountData] = useState([])
  const [recentTransactions, setRecentTransactions] = useState([])
  const [showBalance, setShowBalance] = useState(false)
  const [stats, setStats] = useState({
    totalIncome: 0,
    totalExpense: 0,
    transactionCount: 0,
    totalBalance: 0
  })

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      
      // Fetch all accounts for user
      const accountResponse = await api.get(`/api/v1/accounts/user/${user.id}`)
      const accounts = accountResponse.data.result || []
      setAccountData(accounts)
      
      // Calculate total balance
      const totalBalance = accounts.reduce((sum, account) => sum + (account.balance || 0), 0)
      
      // Fetch recent transactions (3 most recent)
      const transactionResponse = await api.get(`/api/v1/transactions/user/${user.id}`)
      const allTransactions = transactionResponse.data.result || []
      const recentTransactions = allTransactions.slice(0, 3)
      setRecentTransactions(recentTransactions)
      
      // Calculate stats
      const income = allTransactions
        .filter(t => t.amount > 0)
        .reduce((sum, t) => sum + (t.amount || 0), 0)
      
      const expense = allTransactions
        .filter(t => t.amount < 0)
        .reduce((sum, t) => sum + Math.abs(t.amount || 0), 0)
      
      setStats({
        totalIncome: income,
        totalExpense: expense,
        transactionCount: allTransactions.length,
        totalBalance: totalBalance
      })
      
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const transactionColumns = [
    {
      title: 'Mô tả',
      dataIndex: 'description',
      key: 'description',
      render: (text, record) => (
        <Space>
          {record.amount > 0 ? (
            <ArrowUpOutlined style={{ color: '#52c41a' }} />
          ) : (
            <ArrowDownOutlined style={{ color: '#ff4d4f' }} />
          )}
          <Text strong style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {text}
          </Text>
        </Space>
      ),
    },
    {
      title: 'Số tiền',
      dataIndex: 'amount',
      key: 'amount',
      render: (amount) => (
        <Text 
          strong 
          style={{ 
            color: amount > 0 ? '#52c41a' : '#ff4d4f',
            fontSize: '16px'
          }}
        >
          {amount > 0 ? '+' : ''}
          {amount?.toLocaleString()} VND
        </Text>
      ),
    },
    {
      title: 'Loại',
      dataIndex: 'transactionType',
      key: 'transactionType',
      render: (type) => (
        <Tag color={type === 'TRANSFER' ? 'blue' : type === 'DEPOSIT' ? 'green' : 'orange'}>
          {type === 'TRANSFER' ? 'Chuyển tiền' : type === 'DEPOSIT' ? 'Nạp tiền' : 'Rút tiền'}
        </Tag>
      ),
    },
    {
      title: 'Ngày',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date) => new Date(date).toLocaleDateString('vi-VN'),
    },
  ]

  const quickActions = [
    {
      title: 'Chuyển tiền',
      icon: <SwapOutlined />,
      color: '#1890ff',
      path: '/transfer',
    },
    {
      title: 'Tài khoản',
      icon: <BankOutlined />,
      color: '#52c41a',
      path: '/account-bank',
    },
    {
      title: 'Gói vay',
      icon: <CreditCardOutlined />,
      color: '#faad14',
      path: '/loan-offers',
    },
    {
      title: 'Lịch sử',
      icon: <HistoryOutlined />,
      color: '#13c2c2',
      path: '/transaction-details',
    },
  ]

  if (loading) {
    return (
      <div style={{
        background: '#f8fafc',
        minHeight: '100vh',
        padding: '24px',
        fontFamily: "'Inter', 'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      }}>
        <div style={{ 
          textAlign: 'center', 
          padding: '120px 0',
          background: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 50%, #0369a1 100%)',
          borderRadius: '20px',
          margin: '0',
          color: 'white',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute',
            top: '-50px',
            right: '-50px',
            width: '200px',
            height: '200px',
            background: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '50%',
          }} />
          <div style={{
            position: 'absolute',
            bottom: '-30px',
            left: '-30px',
            width: '150px',
            height: '150px',
            background: 'rgba(255, 255, 255, 0.05)',
            borderRadius: '50%',
          }} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <Spin size="large" style={{ color: 'white' }} />
            <div style={{ marginTop: '24px' }}>
              <Text style={{ 
                fontSize: '18px', 
                color: 'rgba(255, 255, 255, 0.95)',
                fontWeight: '500',
                fontFamily: "'Inter', sans-serif",
              }}>
                Đang tải dữ liệu...
              </Text>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div style={{
      background: '#f8fafc',
      minHeight: '100vh',
      padding: '24px',
      fontFamily: "'Inter', 'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    }}>
      {/* Welcome Section */}
      <div style={{ 
        background: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 50%, #0369a1 100%)',
        borderRadius: '20px',
        padding: '40px',
        marginBottom: '32px',
        color: 'white',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 20px 40px rgba(14, 165, 233, 0.2)',
      }}>
        <div style={{
          position: 'absolute',
          top: '-50px',
          right: '-50px',
          width: '200px',
          height: '200px',
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '50%',
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-30px',
          left: '-30px',
          width: '150px',
          height: '150px',
          background: 'rgba(255, 255, 255, 0.05)',
          borderRadius: '50%',
        }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <Title level={1} style={{ 
            color: 'white', 
            marginBottom: '16px', 
            fontSize: '48px',
            fontWeight: '800',
            letterSpacing: '-0.02em',
            fontFamily: "'Inter', 'SF Pro Display', sans-serif"
          }}>
            Chào mừng trở lại, {user?.firstName}! 👋
          </Title>
          <Text style={{ 
            color: 'rgba(255, 255, 255, 0.95)', 
            fontSize: '22px',
            fontWeight: '400',
            fontFamily: "'Inter', sans-serif",
            lineHeight: 1.5,
          }}>
            Đây là tổng quan về tài khoản ngân hàng của bạn
          </Text>
        </div>
      </div>

      {/* Quick Actions */}
      <Card 
        title={
          <span style={{
            fontSize: '24px',
            fontWeight: '700',
            fontFamily: "'Inter', 'SF Pro Display', sans-serif",
            color: '#1a202c'
          }}>
            Thao tác nhanh
          </span>
        }
        style={{ 
          marginBottom: '32px',
          borderRadius: '20px',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
          border: '1px solid #e5e7eb',
          background: '#ffffff',
        }}
        styles={{ 
          body: { padding: '32px' },
          header: { 
            borderBottom: '1px solid #f1f5f9',
            padding: '24px 32px 16px 32px',
            background: '#fafbfc',
            borderRadius: '20px 20px 0 0',
          }
        }}
      >
        <Row gutter={[24, 24]}>
          {quickActions.map((action) => (
            <Col span={6} key={action.title}>
              <Button
                type="text"
                style={{
                  width: '100%',
                  height: '120px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: '16px',
                  border: '2px solid #e5e7eb',
                  background: 'white',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  fontFamily: "'Inter', sans-serif",
                  position: 'relative',
                  overflow: 'hidden',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = action.color
                  e.currentTarget.style.background = `linear-gradient(135deg, ${action.color}15, ${action.color}05)`
                  e.currentTarget.style.transform = 'translateY(-4px)'
                  e.currentTarget.style.boxShadow = `0 12px 24px ${action.color}25`
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#e5e7eb'
                  e.currentTarget.style.background = 'white'
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.05)'
                }}
                onClick={() => navigate(action.path)}
              >
                <div style={{ 
                  fontSize: '32px', 
                  color: action.color,
                  marginBottom: '12px',
                  transition: 'all 0.3s ease',
                }}>
                  {action.icon}
                </div>
                <Text strong style={{ 
                  color: action.color,
                  fontSize: '16px',
                  fontWeight: '600',
                  fontFamily: "'Inter', sans-serif",
                }}>
                  {action.title}
                </Text>
              </Button>
            </Col>
          ))}
        </Row>
      </Card>

      {/* Statistics Cards */}
      <Row gutter={[24, 24]} style={{ marginBottom: '32px' }}>
        <Col span={6}>
          <Card 
            style={{ 
              background: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)',
              border: 'none',
              color: 'white',
              borderRadius: '20px',
              boxShadow: '0 12px 24px rgba(14, 165, 233, 0.25)',
              transition: 'all 0.3s ease',
            }}
            styles={{ body: { padding: '32px' } }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)'
              e.currentTarget.style.boxShadow = '0 16px 32px rgba(14, 165, 233, 0.35)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 12px 24px rgba(14, 165, 233, 0.25)'
            }}
          >
            <Statistic
              title={<div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                color: 'rgba(255, 255, 255, 0.95)', 
                fontSize: '16px',
                fontWeight: '600',
                fontFamily: "'Inter', sans-serif"
              }}>
                <span>Số dư tài khoản</span>
                <Button
                  type="text"
                  icon={<EyeOutlined />}
                  onClick={() => setShowBalance(!showBalance)}
                  style={{ 
                    color: 'white', 
                    border: 'none',
                    background: 'rgba(255, 255, 255, 0.1)',
                    borderRadius: '8px',
                    padding: '4px 8px'
                  }}
                />
              </div>}
              value={showBalance ? stats.totalBalance : '***'}
              precision={0}
              prefix={<WalletOutlined style={{ color: 'white', fontSize: '24px' }} />}
              suffix={showBalance ? "VND" : ""}
              valueStyle={{ 
                color: 'white', 
                fontSize: '32px', 
                fontWeight: '800',
                fontFamily: "'Inter', 'SF Pro Display', sans-serif"
              }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card 
            style={{ 
              background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
              border: 'none',
              color: 'white',
              borderRadius: '20px',
              boxShadow: '0 12px 24px rgba(16, 185, 129, 0.25)',
              transition: 'all 0.3s ease',
            }}
            styles={{ body: { padding: '32px' } }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)'
              e.currentTarget.style.boxShadow = '0 16px 32px rgba(16, 185, 129, 0.35)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 12px 24px rgba(16, 185, 129, 0.25)'
            }}
          >
            <Statistic
              title={<Text style={{ 
                color: 'rgba(255, 255, 255, 0.95)', 
                fontSize: '16px',
                fontWeight: '600',
                fontFamily: "'Inter', sans-serif"
              }}>Tổng thu</Text>}
              value={stats.totalIncome}
              precision={0}
              prefix={<RiseOutlined style={{ color: 'white', fontSize: '24px' }} />}
              suffix="VND"
              valueStyle={{ 
                color: 'white', 
                fontSize: '32px', 
                fontWeight: '800',
                fontFamily: "'Inter', 'SF Pro Display', sans-serif"
              }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card 
            style={{ 
              background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
              border: 'none',
              color: 'white',
              borderRadius: '20px',
              boxShadow: '0 12px 24px rgba(245, 158, 11, 0.25)',
              transition: 'all 0.3s ease',
            }}
            styles={{ body: { padding: '32px' } }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)'
              e.currentTarget.style.boxShadow = '0 16px 32px rgba(245, 158, 11, 0.35)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 12px 24px rgba(245, 158, 11, 0.25)'
            }}
          >
            <Statistic
              title={<Text style={{ 
                color: 'rgba(255, 255, 255, 0.95)', 
                fontSize: '16px',
                fontWeight: '600',
                fontFamily: "'Inter', sans-serif"
              }}>Tổng chi</Text>}
              value={stats.totalExpense}
              precision={0}
              prefix={<FallOutlined style={{ color: 'white', fontSize: '24px' }} />}
              suffix="VND"
              valueStyle={{ 
                color: 'white', 
                fontSize: '32px', 
                fontWeight: '800',
                fontFamily: "'Inter', 'SF Pro Display', sans-serif"
              }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card 
            style={{ 
              background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
              border: 'none',
              color: 'white',
              borderRadius: '20px',
              boxShadow: '0 12px 24px rgba(139, 92, 246, 0.25)',
              transition: 'all 0.3s ease',
            }}
            styles={{ body: { padding: '32px' } }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)'
              e.currentTarget.style.boxShadow = '0 16px 32px rgba(139, 92, 246, 0.35)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 12px 24px rgba(139, 92, 246, 0.25)'
            }}
          >
            <Statistic
              title={<Text style={{ 
                color: 'rgba(255, 255, 255, 0.95)', 
                fontSize: '16px',
                fontWeight: '600',
                fontFamily: "'Inter', sans-serif"
              }}>Giao dịch</Text>}
              value={stats.transactionCount}
              prefix={<FileTextOutlined style={{ color: 'white', fontSize: '24px' }} />}
              valueStyle={{ 
                color: 'white', 
                fontSize: '32px', 
                fontWeight: '800',
                fontFamily: "'Inter', 'SF Pro Display', sans-serif"
              }}
            />
          </Card>
        </Col>
      </Row>

      {/* Account Info */}
      <Row gutter={[24, 24]} style={{ marginBottom: '32px' }}>
        <Col span={12}>
          <Card 
            title={
              <span style={{
                fontSize: '20px',
                fontWeight: '700',
                fontFamily: "'Inter', 'SF Pro Display', sans-serif",
                color: '#1a202c'
              }}>
                Thông tin tài khoản
              </span>
            }
            extra={
              <Button 
                type="link" 
                icon={<EyeOutlined />}
                onClick={() => navigate('/account-bank')}
                style={{
                  color: '#0ea5e9',
                  fontWeight: '600',
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                Xem chi tiết
              </Button>
            }
            style={{
              borderRadius: '20px',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
              border: '1px solid #e5e7eb',
              background: '#ffffff',
            }}
            styles={{
              body: { padding: '32px' },
              header: { 
                borderBottom: '1px solid #f1f5f9',
                padding: '24px 32px 16px 32px',
                background: '#fafbfc',
                borderRadius: '20px 20px 0 0',
              }
            }}
          >
            <Space direction="vertical" size="large" style={{ width: '100%' }}>
              <div>
                <Text style={{ 
                  color: '#6b7280', 
                  fontSize: '14px',
                  fontWeight: '500',
                  fontFamily: "'Inter', sans-serif",
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}>
                  Số tài khoản
                </Text>
                <div style={{ 
                  fontSize: '24px', 
                  fontWeight: '700', 
                  color: '#0ea5e9',
                  fontFamily: "'Inter', 'SF Pro Display', sans-serif",
                  marginTop: '8px',
                }}>
                  {accountData && accountData.length > 0 ? accountData[0].accountNumber : 'N/A'}
                </div>
              </div>
              <div>
                <Text style={{ 
                  color: '#6b7280', 
                  fontSize: '14px',
                  fontWeight: '500',
                  fontFamily: "'Inter', sans-serif",
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}>
                  Loại tài khoản
                </Text>
                <div style={{ 
                  fontSize: '18px', 
                  fontWeight: '600',
                  color: '#1a202c',
                  fontFamily: "'Inter', sans-serif",
                  marginTop: '8px',
                }}>
                  {accountData && accountData.length > 0 ? accountData[0].accountName : 'N/A'}
                </div>
              </div>
            </Space>
          </Card>
        </Col>
        <Col span={12}>
          <Card 
            title={
              <span style={{
                fontSize: '20px',
                fontWeight: '700',
                fontFamily: "'Inter', 'SF Pro Display', sans-serif",
                color: '#1a202c'
              }}>
                Tình trạng tài khoản
              </span>
            }
            style={{
              borderRadius: '20px',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
              border: '1px solid #e5e7eb',
              background: '#ffffff',
            }}
            styles={{
              body: { padding: '32px' },
              header: { 
                borderBottom: '1px solid #f1f5f9',
                padding: '24px 32px 16px 32px',
                background: '#fafbfc',
                borderRadius: '20px 20px 0 0',
              }
            }}
          >
            <Space direction="vertical" size="large" style={{ width: '100%' }}>
              <div>
                <Text style={{ 
                  color: '#6b7280', 
                  fontSize: '14px',
                  fontWeight: '500',
                  fontFamily: "'Inter', sans-serif",
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}>
                  Trạng thái
                </Text>
                <div style={{ marginTop: '8px' }}>
                  <Tag 
                    color="green" 
                    style={{ 
                      fontSize: '14px', 
                      padding: '6px 16px',
                      borderRadius: '8px',
                      fontWeight: '600',
                      fontFamily: "'Inter', sans-serif",
                    }}
                  >
                    Hoạt động bình thường
                  </Tag>
                </div>
              </div>
              <div>
                <Text style={{ 
                  color: '#6b7280', 
                  fontSize: '14px',
                  fontWeight: '500',
                  fontFamily: "'Inter', sans-serif",
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}>
                  Mức độ bảo mật
                </Text>
                <div style={{ marginTop: '12px' }}>
                  <Progress 
                    percent={85} 
                    strokeColor="#10b981"
                    showInfo={false}
                    style={{ marginBottom: '8px' }}
                  />
                  <Text style={{ 
                    fontSize: '14px', 
                    color: '#10b981',
                    fontWeight: '600',
                    fontFamily: "'Inter', sans-serif",
                  }}>
                    Cao
                  </Text>
                </div>
              </div>
            </Space>
          </Card>
        </Col>
      </Row>

      {/* Recent Transactions */}
      <Card 
        title={
          <span style={{
            fontSize: '24px',
            fontWeight: '700',
            fontFamily: "'Inter', 'SF Pro Display', sans-serif",
            color: '#1a202c'
          }}>
            Giao dịch gần đây
          </span>
        }
        extra={
          <Button 
            type="link" 
            icon={<HistoryOutlined />}
            onClick={() => navigate('/transaction-history')}
            style={{
              color: '#0ea5e9',
              fontWeight: '600',
              fontFamily: "'Inter', sans-serif",
            }}
          >
            Xem tất cả
          </Button>
        }
        style={{
          borderRadius: '20px',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
          border: '1px solid #e5e7eb',
          background: '#ffffff',
        }}
        styles={{
          body: { padding: '32px' },
          header: { 
            borderBottom: '1px solid #f1f5f9',
            padding: '24px 32px 16px 32px',
            background: '#fafbfc',
            borderRadius: '20px 20px 0 0',
          }
        }}
      >
        <Table
          columns={transactionColumns}
          dataSource={recentTransactions}
          rowKey="id"
          pagination={{ pageSize: 5 }}
          locale={{ emptyText: 'Không có giao dịch nào' }}
          style={{ 
            marginTop: '16px',
            fontFamily: "'Inter', sans-serif",
          }}
          className="modern-table"
        />
      </Card>
    </div>
  )
}

export default Dashboard
