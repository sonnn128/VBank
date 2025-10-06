import React, { useState, useEffect } from 'react'
import { Card, Typography, Button, message, Modal, Form, Row, Col, Space, Tag, Divider, Select } from 'antd'
import { BankOutlined, PlusOutlined } from '@ant-design/icons'
import { useAppSelector } from '../store/hooks'
import api from '../services/authService'

const { Title, Text } = Typography
const { Option } = Select

const AccountBank = () => {
  const { user } = useAppSelector((state) => state.auth)
  const [accounts, setAccounts] = useState([])
  const [loading, setLoading] = useState(true)
  const [isModalVisible, setIsModalVisible] = useState(false)
  const [form] = Form.useForm()
  const [accountTypes, setAccountTypes] = useState([])

  useEffect(() => {
    fetchAccounts()
  }, [])

  useEffect(() => {
    fetchAccountTypes()
  }, [accounts])

  const fetchAccounts = async () => {
    try {
      setLoading(true)
      const response = await api.get(`/api/v1/accounts/user/${user.id}`)
      console.log('Accounts response:', response.data)
      setAccounts(response.data.result || [])
    } catch (error) {
      console.error('Error fetching accounts:', error)
      setAccounts([])
    } finally {
      setLoading(false)
    }
  }

  const fetchAccountTypes = async () => {
    try {
      const response = await api.get('/api/v1/accounts/types')
      const allTypes = response.data.result
      
      // Filter out account types that user already has
      const existingAccountTypes = accounts.map(acc => acc.accountName)
      const availableTypes = allTypes.filter(type => !existingAccountTypes.includes(type))
      
      setAccountTypes(availableTypes)
    } catch (error) {
      console.error('Error fetching account types:', error)
      // Fallback to hardcoded types if API fails
      setAccountTypes(['VCB', 'VPB', 'BID', 'MBB'])
    }
  }

  const handleCreateAccount = async (values) => {
    try {
      const accountData = {
        accountName: values.accountName,
        balance: 0
      }

      await api.post(`/api/v1/accounts?userId=${user.id}`, accountData)
      message.success('Tạo tài khoản thành công!')
      setIsModalVisible(false)
      form.resetFields()
      fetchAccounts()
    } catch (error) {
      console.error('Create account error:', error)
      const errorMessage = error.response?.data?.message || error.message || 'Tạo tài khoản thất bại'
      message.error({
        content: errorMessage,
        duration: 5,
        style: {
          marginTop: '20px',
        },
      })
    }
  }

  return (
    <div style={{ 
      padding: '32px',
      background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
      minHeight: '100vh',
      fontFamily: "'Inter', 'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    }}>
      {/* Header Section */}
      <div style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div>
            <Title level={1} style={{ 
              color: '#1a202c',
              fontSize: '32px',
              fontWeight: '700',
              letterSpacing: '-0.01em',
              fontFamily: "'Inter', 'SF Pro Display', sans-serif",
              margin: 0
            }}>
              Tài khoản ngân hàng
            </Title>
            <Text style={{
              color: '#6b7280',
              fontSize: '18px',
              fontWeight: '400',
              fontFamily: "'Inter', sans-serif"
            }}>
              Quản lý tài khoản ngân hàng của bạn
            </Text>
          </div>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            size="large"
            onClick={() => setIsModalVisible(true)}
            style={{
              height: '48px',
              borderRadius: '12px',
              fontSize: '16px',
              fontWeight: '600',
              fontFamily: "'Inter', sans-serif",
              background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
              border: 'none',
              boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)',
            }}
          >
            Tạo tài khoản mới
          </Button>
        </div>
      </div>

      <Row gutter={[24, 24]}>
        {accounts.map((account) => (
          <Col xs={24} sm={12} lg={8} key={account.id}>
            <Card
              loading={loading}
              style={{
                borderRadius: '20px',
                boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)',
                border: 'none',
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(20px)',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 12px 35px rgba(0, 0, 0, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.1)';
              }}
            >
              <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                <div style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 16px',
                  boxShadow: '0 8px 20px rgba(59, 130, 246, 0.3)',
                }}>
                  <BankOutlined style={{ fontSize: '28px', color: 'white' }} />
                </div>
                <Title level={4} style={{ 
                  color: '#1a202c',
                  fontSize: '20px',
                  fontWeight: '600',
                  fontFamily: "'Inter', 'SF Pro Display', sans-serif",
                  margin: 0
                }}>
                  {account.accountName} Account
                </Title>
                <Text style={{
                  color: '#6b7280',
                  fontSize: '14px',
                  fontFamily: "'Inter', sans-serif"
                }}>
                  {account.accountNumber}
                </Text>
              </div>

              <Divider style={{ margin: '16px 0' }} />

              <Space direction="vertical" size="large" style={{ width: '100%' }}>
                <div>
                  <Text style={{ 
                    color: '#6b7280',
                    fontSize: '14px',
                    fontWeight: '500',
                    fontFamily: "'Inter', sans-serif"
                  }}>
                    Số dư hiện tại
                  </Text>
                  <div style={{ 
                    fontSize: '24px',
                    fontWeight: '700',
                    color: '#1a202c',
                    fontFamily: "'Inter', 'SF Pro Display', sans-serif",
                    marginTop: '4px'
                  }}>
                    {account.balance?.toLocaleString()} VND
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <Text style={{ 
                      color: '#6b7280',
                      fontSize: '12px',
                      fontFamily: "'Inter', sans-serif"
                    }}>
                      Ngày tạo
                    </Text>
                    <div style={{ 
                      fontSize: '14px',
                      fontWeight: '500',
                      color: '#1a202c',
                      fontFamily: "'Inter', sans-serif",
                      marginTop: '2px'
                    }}>
                      {new Date(account.createdAt).toLocaleDateString('vi-VN')}
                    </div>
                  </div>
                  <Tag color="blue" style={{ 
                    borderRadius: '8px',
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: '500'
                  }}>
                    {account.accountName}
                  </Tag>
                </div>
              </Space>
            </Card>
          </Col>
        ))}
      </Row>

      <Modal
        title={
          <div style={{ 
            fontSize: '20px',
            fontWeight: '600',
            fontFamily: "'Inter', 'SF Pro Display', sans-serif",
            color: '#1a202c'
          }}>
            Tạo tài khoản mới
          </div>
        }
        open={isModalVisible}
        onCancel={() => {
          setIsModalVisible(false)
          form.resetFields()
        }}
        footer={null}
        style={{
          fontFamily: "'Inter', sans-serif"
        }}
        styles={{
          body: { padding: '32px' }
        }}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleCreateAccount}
          size="large"
        >
          <Form.Item
            label={<span style={{ 
              fontSize: '16px',
              fontWeight: '600',
              color: '#1a202c',
              fontFamily: "'Inter', sans-serif"
            }}>Loại tài khoản</span>}
            name="accountName"
            rules={[{ required: true, message: 'Vui lòng chọn loại tài khoản!' }]}
          >
            <Select
              placeholder="Chọn loại tài khoản"
              style={{
                height: '48px',
                borderRadius: '12px',
                border: '2px solid #e5e7eb',
                fontSize: '16px',
                fontFamily: "'Inter', sans-serif",
                fontWeight: '400',
                transition: 'all 0.2s ease',
              }}
              styles={{
                dropdown: {
                  borderRadius: '12px',
                  border: '2px solid #e5e7eb',
                  boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)',
                }
              }}
              suffixIcon={<BankOutlined style={{ color: '#6b7280' }} />}
            >
              {accountTypes.map((type) => (
                <Option key={type} value={type}>
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center',
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: '500'
                  }}>
                    <BankOutlined style={{ marginRight: '8px', color: '#3b82f6' }} />
                    {type}
                  </div>
                </Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item style={{ marginTop: '24px' }}>
            <Button 
              type="primary" 
              htmlType="submit" 
              size="large"
              style={{ 
                width: '100%',
                height: '48px',
                borderRadius: '12px',
                fontSize: '16px',
                fontWeight: '600',
                fontFamily: "'Inter', sans-serif",
                background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                border: 'none',
                boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)',
              }}
            >
              Tạo tài khoản
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}

export default AccountBank
