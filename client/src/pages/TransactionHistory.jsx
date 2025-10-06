import React, { useState, useEffect } from 'react'
import { Card, Typography, Table, Tag, DatePicker, Select, Input, Button, Space, Row, Col, Statistic, message } from 'antd'
import { HistoryOutlined, SearchOutlined, FilterOutlined, ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons'
import { useAppSelector } from '../store/hooks'
import api from '../services/authService'
import dayjs from 'dayjs'

const { Title, Text } = Typography
const { RangePicker } = DatePicker
const { Option } = Select

const TransactionHistory = () => {
  const { user } = useAppSelector((state) => state.auth)
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)
  const [filteredTransactions, setFilteredTransactions] = useState([])
  const [dateRange, setDateRange] = useState(null)
  const [transactionType, setTransactionType] = useState('ALL')
  const [searchText, setSearchText] = useState('')

  useEffect(() => {
    fetchTransactions()
  }, [])

  useEffect(() => {
    applyFilters()
  }, [transactions, dateRange, transactionType, searchText])

  const fetchTransactions = async () => {
    try {
      setLoading(true)
      const response = await api.get(`/api/v1/transactions/user/${user.id}`)
      setTransactions(response.data.result || [])
    } catch (error) {
      console.error('Error fetching transactions:', error)
      message.error('Không thể tải lịch sử giao dịch')
    } finally {
      setLoading(false)
    }
  }

  const applyFilters = () => {
    let filtered = [...transactions]

    // Filter by date range
    if (dateRange && dateRange.length === 2) {
      const [startDate, endDate] = dateRange
      filtered = filtered.filter(transaction => {
        const transactionDate = dayjs(transaction.transactionDate)
        return transactionDate.isAfter(startDate.subtract(1, 'day')) && 
               transactionDate.isBefore(endDate.add(1, 'day'))
      })
    }

    // Filter by transaction type
    if (transactionType !== 'ALL') {
      filtered = filtered.filter(transaction => transaction.transactionType === transactionType)
    }

    // Filter by search text
    if (searchText) {
      filtered = filtered.filter(transaction => 
        transaction.description?.toLowerCase().includes(searchText.toLowerCase()) ||
        transaction.fromAccount?.includes(searchText) ||
        transaction.toAccount?.includes(searchText)
      )
    }

    setFilteredTransactions(filtered)
  }

  const getTransactionTypeColor = (type) => {
    switch (type) {
      case 'TRANSFER':
        return 'blue'
      case 'DEPOSIT':
        return 'green'
      case 'WITHDRAWAL':
        return 'orange'
      case 'LOAN':
        return 'purple'
      default:
        return 'default'
    }
  }

  const getTransactionTypeText = (type) => {
    switch (type) {
      case 'TRANSFER':
        return 'Chuyển tiền'
      case 'DEPOSIT':
        return 'Nạp tiền'
      case 'WITHDRAWAL':
        return 'Rút tiền'
      case 'LOAN':
        return 'Vay'
      default:
        return type
    }
  }

  const getAmountDisplay = (amount, type) => {
    const isNegative = amount < 0
    const absAmount = Math.abs(amount)
    const formattedAmount = absAmount.toLocaleString('vi-VN')
    
    return (
      <div style={{ 
        display: 'flex', 
        alignItems: 'center',
        color: isNegative ? '#ef4444' : '#10b981',
        fontWeight: '600'
      }}>
        {isNegative ? <ArrowDownOutlined /> : <ArrowUpOutlined />}
        <span style={{ marginLeft: '4px' }}>
          {isNegative ? '-' : '+'}{formattedAmount} VND
        </span>
      </div>
    )
  }

  const columns = [
    {
      title: 'Ngày giao dịch',
      dataIndex: 'transactionDate',
      key: 'transactionDate',
      width: 120,
      render: (date) => dayjs(date).format('DD/MM/YYYY'),
      sorter: (a, b) => dayjs(a.transactionDate).unix() - dayjs(b.transactionDate).unix(),
    },
    {
      title: 'Loại giao dịch',
      dataIndex: 'transactionType',
      key: 'transactionType',
      width: 120,
      render: (type) => (
        <Tag color={getTransactionTypeColor(type)}>
          {getTransactionTypeText(type)}
        </Tag>
      ),
    },
    {
      title: 'Mô tả',
      dataIndex: 'description',
      key: 'description',
      ellipsis: true,
    },
    {
      title: 'Từ tài khoản',
      dataIndex: 'fromAccount',
      key: 'fromAccount',
      width: 120,
      render: (account) => account || '-',
    },
    {
      title: 'Đến tài khoản',
      dataIndex: 'toAccount',
      key: 'toAccount',
      width: 120,
      render: (account) => account || '-',
    },
    {
      title: 'Số tiền',
      dataIndex: 'amount',
      key: 'amount',
      width: 150,
      render: (amount, record) => getAmountDisplay(amount, record.transactionType),
      sorter: (a, b) => a.amount - b.amount,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status) => (
        <Tag color={status === 'COMPLETED' ? 'green' : status === 'PENDING' ? 'orange' : 'red'}>
          {status === 'COMPLETED' ? 'Hoàn thành' : 
           status === 'PENDING' ? 'Đang xử lý' : 'Thất bại'}
        </Tag>
      ),
    },
  ]

  const totalIncome = filteredTransactions
    .filter(t => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0)

  const totalExpense = Math.abs(filteredTransactions
    .filter(t => t.amount < 0)
    .reduce((sum, t) => sum + t.amount, 0))

  return (
    <div style={{ 
      padding: '32px',
      background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
      minHeight: '100vh',
      fontFamily: "'Inter', 'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    }}>
      {/* Header Section */}
      <div style={{ marginBottom: '32px' }}>
        <Title level={1} style={{ 
          color: '#1a202c',
          fontSize: '32px',
          fontWeight: '700',
          letterSpacing: '-0.01em',
          fontFamily: "'Inter', 'SF Pro Display', sans-serif",
          marginBottom: '8px'
        }}>
          Lịch sử giao dịch
        </Title>
        <Text style={{
          color: '#6b7280',
          fontSize: '18px',
          fontWeight: '400',
          fontFamily: "'Inter', sans-serif"
        }}>
          Theo dõi tất cả các giao dịch của bạn
        </Text>
      </div>

      {/* Statistics Cards */}
      <Row gutter={[24, 24]} style={{ marginBottom: '32px' }}>
        <Col xs={24} sm={12} lg={8}>
          <Card style={{ 
            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            border: 'none',
            borderRadius: '16px',
            boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)'
          }}>
            <Statistic
              title={<span style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '14px' }}>Tổng thu</span>}
              value={totalIncome}
              formatter={(value) => `${value.toLocaleString('vi-VN')} VND`}
              valueStyle={{ color: 'white', fontSize: '24px', fontWeight: '700' }}
              prefix={<ArrowUpOutlined style={{ color: 'white' }} />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={8}>
          <Card style={{ 
            background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
            border: 'none',
            borderRadius: '16px',
            boxShadow: '0 4px 12px rgba(239, 68, 68, 0.3)'
          }}>
            <Statistic
              title={<span style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '14px' }}>Tổng chi</span>}
              value={totalExpense}
              formatter={(value) => `${value.toLocaleString('vi-VN')} VND`}
              valueStyle={{ color: 'white', fontSize: '24px', fontWeight: '700' }}
              prefix={<ArrowDownOutlined style={{ color: 'white' }} />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={8}>
          <Card style={{ 
            background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
            border: 'none',
            borderRadius: '16px',
            boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
          }}>
            <Statistic
              title={<span style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '14px' }}>Tổng giao dịch</span>}
              value={filteredTransactions.length}
              valueStyle={{ color: 'white', fontSize: '24px', fontWeight: '700' }}
              prefix={<HistoryOutlined style={{ color: 'white' }} />}
            />
          </Card>
        </Col>
      </Row>

      {/* Filters */}
      <Card style={{ marginBottom: '24px', borderRadius: '16px' }}>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} sm={8} md={6}>
            <Text strong style={{ marginBottom: '8px', display: 'block' }}>Khoảng thời gian</Text>
            <RangePicker
              style={{ width: '100%' }}
              onChange={setDateRange}
              placeholder={['Từ ngày', 'Đến ngày']}
            />
          </Col>
          <Col xs={24} sm={8} md={6}>
            <Text strong style={{ marginBottom: '8px', display: 'block' }}>Loại giao dịch</Text>
            <Select
              style={{ width: '100%' }}
              value={transactionType}
              onChange={setTransactionType}
            >
              <Option value="ALL">Tất cả</Option>
              <Option value="TRANSFER">Chuyển tiền</Option>
              <Option value="DEPOSIT">Nạp tiền</Option>
              <Option value="WITHDRAWAL">Rút tiền</Option>
              <Option value="LOAN">Vay</Option>
            </Select>
          </Col>
          <Col xs={24} sm={8} md={6}>
            <Text strong style={{ marginBottom: '8px', display: 'block' }}>Tìm kiếm</Text>
            <Input
              placeholder="Mô tả, số tài khoản..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              prefix={<SearchOutlined />}
            />
          </Col>
          <Col xs={24} sm={24} md={6}>
            <Space>
              <Button 
                icon={<FilterOutlined />}
                onClick={() => {
                  setDateRange(null)
                  setTransactionType('ALL')
                  setSearchText('')
                }}
              >
                Xóa bộ lọc
              </Button>
            </Space>
          </Col>
        </Row>
      </Card>

      {/* Transactions Table */}
      <Card style={{ borderRadius: '16px' }}>
        <Table
          columns={columns}
          dataSource={filteredTransactions}
          loading={loading}
          rowKey="id"
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => 
              `${range[0]}-${range[1]} của ${total} giao dịch`,
          }}
          scroll={{ x: 800 }}
        />
      </Card>
    </div>
  )
}

export default TransactionHistory
