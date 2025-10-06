import React, { useState, useEffect } from 'react'
import { Card, Typography, Table, DatePicker, Select, Button, Row, Col, Statistic } from 'antd'
import { SwapOutlined, DollarOutlined } from '@ant-design/icons'
import { useAppSelector } from '../store/hooks'
import api from '../services/authService'
import dayjs from 'dayjs'

const { Title } = Typography
const { RangePicker } = DatePicker
const { Option } = Select

const TransactionDetails = () => {
  const { user } = useAppSelector((state) => state.auth)
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    dateRange: null,
    transactionType: null,
  })
  const [summary, setSummary] = useState({
    totalIncome: 0,
    totalExpense: 0,
    transactionCount: 0,
  })

  useEffect(() => {
    fetchTransactions()
  }, [filters])

  const fetchTransactions = async () => {
    try {
      setLoading(true)
      let url = `/api/v1/transactions`
      
      const params = new URLSearchParams()
      if (filters.dateRange && filters.dateRange.length === 2) {
        params.append('startDate', filters.dateRange[0].format('YYYY-MM-DD'))
        params.append('endDate', filters.dateRange[1].format('YYYY-MM-DD'))
      }
      if (filters.transactionType) {
        params.append('type', filters.transactionType)
      }
      
      if (params.toString()) {
        url += `?${params.toString()}`
      }

      const response = await api.get(url)
      const transactionData = response.data.result?.content || []
      setTransactions(transactionData)
      
      // Calculate summary
      const income = transactionData
        .filter(t => t.transactionType === 'INCOME')
        .reduce((sum, t) => sum + (t.amount || 0), 0)
      
      const expense = transactionData
        .filter(t => t.transactionType === 'EXPENSE')
        .reduce((sum, t) => sum + (t.amount || 0), 0)
      
      setSummary({
        totalIncome: income,
        totalExpense: expense,
        transactionCount: transactionData.length,
      })
    } catch (error) {
      console.error('Error fetching transactions:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }))
  }

  const handleResetFilters = () => {
    setFilters({
      dateRange: null,
      transactionType: null,
    })
  }

  const columns = [
    {
      title: 'Mô tả',
      dataIndex: 'description',
      key: 'description',
      render: (text) => (
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <SwapOutlined style={{ marginRight: 8, color: '#1890ff' }} />
          {text}
        </div>
      ),
    },
    {
      title: 'Số tiền',
      dataIndex: 'amount',
      key: 'amount',
      render: (amount, record) => (
        <span style={{ 
          color: record.transactionType === 'INCOME' ? '#52c41a' : '#ff4d4f',
          fontWeight: 'bold'
        }}>
          {record.transactionType === 'INCOME' ? '+' : '-'}
          {amount?.toLocaleString()} VND
        </span>
      ),
    },
    {
      title: 'Loại giao dịch',
      dataIndex: 'transactionType',
      key: 'transactionType',
      render: (type) => (
        <span style={{
          color: type === 'INCOME' ? '#52c41a' : '#ff4d4f',
          fontWeight: 'bold'
        }}>
          {type === 'INCOME' ? 'Thu' : 'Chi'}
        </span>
      ),
    },
    {
      title: 'Ngày giao dịch',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date) => dayjs(date).format('DD/MM/YYYY HH:mm'),
    },
  ]

  return (
    <div>
      <Title level={2}>Chi tiết giao dịch</Title>
      
      {/* Summary Cards */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic
              title="Tổng thu"
              value={summary.totalIncome}
              precision={0}
              valueStyle={{ color: '#52c41a' }}
              prefix={<DollarOutlined />}
              suffix="VND"
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic
              title="Tổng chi"
              value={summary.totalExpense}
              precision={0}
              valueStyle={{ color: '#ff4d4f' }}
              prefix={<DollarOutlined />}
              suffix="VND"
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic
              title="Số giao dịch"
              value={summary.transactionCount}
              prefix={<SwapOutlined />}
            />
          </Card>
        </Col>
      </Row>

      {/* Filters */}
      <Card style={{ marginBottom: 16 }}>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} sm={8}>
            <RangePicker
              style={{ width: '100%' }}
              placeholder={['Từ ngày', 'Đến ngày']}
              value={filters.dateRange}
              onChange={(dates) => handleFilterChange('dateRange', dates)}
            />
          </Col>
          <Col xs={24} sm={8}>
            <Select
              style={{ width: '100%' }}
              placeholder="Loại giao dịch"
              value={filters.transactionType}
              onChange={(value) => handleFilterChange('transactionType', value)}
              allowClear
            >
              <Option value="INCOME">Thu</Option>
              <Option value="EXPENSE">Chi</Option>
            </Select>
          </Col>
          <Col xs={24} sm={8}>
            <Button onClick={handleResetFilters}>
              Xóa bộ lọc
            </Button>
          </Col>
        </Row>
      </Card>

      {/* Transactions Table */}
      <Card>
        <Table
          columns={columns}
          dataSource={transactions}
          rowKey="id"
          loading={loading}
          pagination={{ pageSize: 10 }}
          locale={{ emptyText: 'Không có giao dịch nào' }}
        />
      </Card>
    </div>
  )
}

export default TransactionDetails
