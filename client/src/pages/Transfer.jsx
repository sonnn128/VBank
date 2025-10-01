import React, { useState, useEffect } from 'react'
import { Form, Input, Button, Card, Typography, message, Select, InputNumber } from 'antd'
import { SwapOutlined } from '@ant-design/icons'
import { useAuth } from '../contexts/AuthContext'
import api from '../services/authService'

const { Title } = Typography
const { Option } = Select

const Transfer = () => {
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [accounts, setAccounts] = useState([])

  useEffect(() => {
    fetchAccounts()
  }, [])

  const fetchAccounts = async () => {
    try {
      const response = await api.get(`/bank/getUser/${user.id}`)
      setAccounts([response.data.result])
    } catch (error) {
      console.error('Error fetching accounts:', error)
    }
  }

  const onFinish = async (values) => {
    setLoading(true)
    try {
      const transferData = {
        fromAccountId: accounts[0]?.id,
        toAccountNumber: values.toAccountNumber,
        amount: values.amount,
        description: values.description || 'Chuyển tiền',
        userId: user.id
      }

      const response = await api.post('/bank/transfer', transferData)
      message.success('Chuyển tiền thành công!')
      
      // Reset form
      document.getElementById('transfer-form').reset()
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Chuyển tiền thất bại'
      message.error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <Title level={2}>Chuyển tiền</Title>
      
      <Card style={{ maxWidth: 600 }}>
        <Form
          id="transfer-form"
          name="transfer"
          onFinish={onFinish}
          layout="vertical"
          size="large"
        >
          <Form.Item
            label="Từ tài khoản"
            name="fromAccount"
            initialValue={accounts[0]?.accountNumber}
          >
            <Input disabled value={accounts[0]?.accountNumber} />
          </Form.Item>

          <Form.Item
            label="Số dư hiện tại"
            name="balance"
            initialValue={accounts[0]?.balance}
          >
            <Input disabled value={`${accounts[0]?.balance?.toLocaleString()} VND`} />
          </Form.Item>

          <Form.Item
            label="Đến tài khoản"
            name="toAccountNumber"
            rules={[
              { required: true, message: 'Vui lòng nhập số tài khoản nhận!' },
              { len: 20, message: 'Số tài khoản phải có 20 ký tự!' }
            ]}
          >
            <Input placeholder="Nhập số tài khoản nhận" />
          </Form.Item>

          <Form.Item
            label="Số tiền"
            name="amount"
            rules={[
              { required: true, message: 'Vui lòng nhập số tiền!' },
              { type: 'number', min: 1000, message: 'Số tiền tối thiểu là 1,000 VND!' }
            ]}
          >
            <InputNumber
              style={{ width: '100%' }}
              placeholder="Nhập số tiền"
              formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
              parser={value => value.replace(/\$\s?|(,*)/g, '')}
            />
          </Form.Item>

          <Form.Item
            label="Nội dung chuyển tiền"
            name="description"
          >
            <Input.TextArea 
              placeholder="Nhập nội dung chuyển tiền"
              rows={3}
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              icon={<SwapOutlined />}
              style={{ width: '100%' }}
            >
              Chuyển tiền
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  )
}

export default Transfer
