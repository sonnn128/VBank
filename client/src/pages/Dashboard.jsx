import React, { useState, useEffect } from 'react'
import { Row, Col, Card, Statistic, Table, Typography, Spin } from 'antd'
import { 
  DollarOutlined, 
  SwapOutlined, 
  BankOutlined, 
  FileTextOutlined 
} from '@ant-design/icons'
import { useAuth } from '../contexts/AuthContext'
import api from '../services/authService'

const { Title } = Typography

const Dashboard = () => {
  const { user } = useAuth()
  const [loading, setLoading] = useState(true)
  const [accountData, setAccountData] = useState(null)
  const [recentTransactions, setRecentTransactions] = useState([])

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      
      // Fetch account data
      const accountResponse = await api.get(`/bank/getUser/${user.id}`)
      setAccountData(accountResponse.data.result)
      
      // Fetch recent transactions
      const transactionResponse = await api.get(`/api/transaction-details/recent/${user.id}`)
      setRecentTransactions(transactionResponse.data.result || [])
      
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
    },
    {
      title: 'Số tiền',
      dataIndex: 'amount',
      key: 'amount',
      render: (amount) => `${amount?.toLocaleString()} VND`,
    },
    {
      title: 'Loại',
      dataIndex: 'transactionType',
      key: 'transactionType',
    },
    {
      title: 'Ngày',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date) => new Date(date).toLocaleDateString('vi-VN'),
    },
  ]

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <Spin size="large" />
      </div>
    )
  }

  return (
    <div>
      <Title level={2}>Dashboard</Title>
      
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Số dư tài khoản"
              value={accountData?.balance || 0}
              precision={2}
              prefix={<DollarOutlined />}
              suffix="VND"
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Số tài khoản"
              value={accountData?.accountNumber || 'N/A'}
              prefix={<BankOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Giao dịch hôm nay"
              value={recentTransactions.length}
              prefix={<SwapOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Loại tài khoản"
              value={accountData?.accountName || 'N/A'}
              prefix={<FileTextOutlined />}
            />
          </Card>
        </Col>
      </Row>

      <Card title="Giao dịch gần đây">
        <Table
          columns={transactionColumns}
          dataSource={recentTransactions}
          rowKey="id"
          pagination={{ pageSize: 5 }}
          locale={{ emptyText: 'Không có giao dịch nào' }}
        />
      </Card>
    </div>
  )
}

export default Dashboard
