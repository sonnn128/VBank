import React, { useState, useEffect } from 'react'
import { Card, Typography, Descriptions, Button, message, Modal, Form, Input } from 'antd'
import { BankOutlined, PlusOutlined } from '@ant-design/icons'
import { useAuth } from '../contexts/AuthContext'
import api from '../services/authService'

const { Title } = Typography

const AccountBank = () => {
  const { user } = useAuth()
  const [accounts, setAccounts] = useState([])
  const [loading, setLoading] = useState(true)
  const [isModalVisible, setIsModalVisible] = useState(false)
  const [form] = Form.useForm()

  useEffect(() => {
    fetchAccounts()
  }, [])

  const fetchAccounts = async () => {
    try {
      setLoading(true)
      const response = await api.get(`/bank/getUser/${user.id}`)
      setAccounts([response.data.result])
    } catch (error) {
      console.error('Error fetching accounts:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateAccount = async (values) => {
    try {
      const accountData = {
        userId: user.id,
        accountName: values.accountName,
        balance: 0
      }

      await api.post('/bank/create', accountData)
      message.success('Tạo tài khoản thành công!')
      setIsModalVisible(false)
      form.resetFields()
      fetchAccounts()
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Tạo tài khoản thất bại'
      message.error(errorMessage)
    }
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <Title level={2}>Tài khoản ngân hàng</Title>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setIsModalVisible(true)}
        >
          Tạo tài khoản mới
        </Button>
      </div>

      {accounts.map((account) => (
        <Card
          key={account.id}
          style={{ marginBottom: 16 }}
          loading={loading}
        >
          <Descriptions
            title={
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <BankOutlined style={{ marginRight: 8, color: '#1890ff' }} />
                Tài khoản {account.accountName}
              </div>
            }
            bordered
            column={2}
          >
            <Descriptions.Item label="Số tài khoản" span={2}>
              {account.accountNumber}
            </Descriptions.Item>
            <Descriptions.Item label="Số dư">
              {account.balance?.toLocaleString()} VND
            </Descriptions.Item>
            <Descriptions.Item label="Loại tài khoản">
              {account.accountName}
            </Descriptions.Item>
            <Descriptions.Item label="Ngày tạo">
              {new Date(account.createdAt).toLocaleDateString('vi-VN')}
            </Descriptions.Item>
            <Descriptions.Item label="Cập nhật lần cuối">
              {new Date(account.updatedAt).toLocaleDateString('vi-VN')}
            </Descriptions.Item>
          </Descriptions>
        </Card>
      ))}

      <Modal
        title="Tạo tài khoản mới"
        open={isModalVisible}
        onCancel={() => {
          setIsModalVisible(false)
          form.resetFields()
        }}
        footer={null}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleCreateAccount}
        >
          <Form.Item
            label="Loại tài khoản"
            name="accountName"
            rules={[{ required: true, message: 'Vui lòng chọn loại tài khoản!' }]}
          >
            <Input placeholder="Nhập loại tài khoản" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" style={{ width: '100%' }}>
              Tạo tài khoản
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}

export default AccountBank
