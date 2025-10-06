import React, { useState, useEffect, useCallback } from 'react'
import { Form, Input, Button, Card, Typography, message, Select, InputNumber, Row, Col, Space, Divider } from 'antd'
import { SwapOutlined, WalletOutlined, UserOutlined, SendOutlined, InfoCircleOutlined } from '@ant-design/icons'
import { useAppSelector } from '../store/hooks'
import api from '../services/authService'

const { Title, Text } = Typography
const { Option } = Select

const Transfer = () => {
  const { user } = useAppSelector((state) => state.auth)
  const [loading, setLoading] = useState(false)
  const [accounts, setAccounts] = useState([])
  const [selectedAccount, setSelectedAccount] = useState(null)
  const [recipientInfo, setRecipientInfo] = useState(null)
  const [fetchingRecipient, setFetchingRecipient] = useState(false)

  useEffect(() => {
    fetchAccounts()
  }, [])

  const fetchAccounts = async () => {
    try {
      const response = await api.get(`/api/v1/accounts/user/${user.id}`)
      const accountsData = response.data.result || []
      setAccounts(accountsData)
      // Set first account as default selected
      if (accountsData.length > 0) {
        setSelectedAccount(accountsData[0])
      }
    } catch (error) {
      console.error('Error fetching accounts:', error)
      message.error('Không thể tải thông tin tài khoản')
    }
  }

  const fetchRecipientInfo = async (accountNumber) => {
    if (!accountNumber || accountNumber.length !== 10) {
      setRecipientInfo(null)
      return
    }

    try {
      setFetchingRecipient(true)
      // Try to get account info by account number
      const response = await api.get(`/api/v1/accounts/account-number/${accountNumber}`)
      console.log('Recipient info response:', response.data)
      if (response.data.result) {
        setRecipientInfo(response.data.result)
      } else {
        setRecipientInfo(null)
      }
    } catch (error) {
      console.error('Error fetching recipient info:', error)
      setRecipientInfo(null)
    } finally {
      setFetchingRecipient(false)
    }
  }

  // Debounced function to fetch recipient info
  const debouncedFetchRecipient = useCallback(
    (() => {
      let timeoutId
      return (accountNumber) => {
        clearTimeout(timeoutId)
        timeoutId = setTimeout(() => {
          fetchRecipientInfo(accountNumber)
        }, 500)
      }
    })(),
    []
  )

  const onFinish = async (values) => {
    setLoading(true)
    try {
      console.log('Transfer form values:', values)
      console.log('Available accounts:', accounts)
      console.log('Current user:', user)
      
      // Get the selected account
      const sourceAccount = selectedAccount
      if (!sourceAccount) {
        message.error('Vui lòng chọn tài khoản nguồn!')
        setLoading(false)
        return
      }

      console.log('Source account:', sourceAccount)

      // Validate amount against balance
      const currentBalance = sourceAccount.balance || 0
      if (values.amount > currentBalance) {
        message.error(`Số tiền chuyển không được vượt quá số dư hiện tại (${currentBalance.toLocaleString()} VND)!`)
        setLoading(false)
        return
      }

      // Validate not transferring to same account
      if (sourceAccount.accountNumber === values.toAccountNumber) {
        message.error('Không thể chuyển tiền từ tài khoản này sang chính nó!')
        setLoading(false)
        return
      }

      const transferData = {
        from: sourceAccount.accountNumber,
        to: values.toAccountNumber,
        amount: values.amount,
        description: values.description || 'Chuyển tiền'
      }

      console.log('Transfer data:', transferData)

      await api.post('/api/v1/accounts/transfer', transferData)
      message.success('Chuyển tiền thành công!')
      
      // Refresh accounts data
      await fetchAccounts()
      
      // Reset form
      document.getElementById('transfer-form').reset()
    } catch (error) {
      console.error('Transfer error:', error)
      const errorMessage = error.response?.data?.message || 'Chuyển tiền thất bại'
      message.error(errorMessage)
    } finally {
      setLoading(false)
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
        <Title level={1} style={{ 
          color: '#1a202c',
          fontSize: '32px',
          fontWeight: '700',
          letterSpacing: '-0.01em',
          fontFamily: "'Inter', 'SF Pro Display', sans-serif",
          marginBottom: '8px'
        }}>
          Chuyển tiền
        </Title>
        <Text style={{
          color: '#6b7280',
          fontSize: '18px',
          fontWeight: '400',
          fontFamily: "'Inter', sans-serif"
        }}>
          Chuyển tiền nhanh chóng và an toàn
        </Text>
      </div>

      <Row gutter={[32, 32]}>
        {/* Left Column - Account Info */}
        <Col xs={24} lg={10}>
          <Card style={{ 
            borderRadius: '24px',
            boxShadow: '0 25px 50px rgba(0, 0, 0, 0.15)',
            border: 'none',
            background: 'rgba(255, 255, 255, 0.98)',
            backdropFilter: 'blur(20px)',
            height: '100%'
          }}>
            <div style={{ padding: '8px 0 24px 0', textAlign: 'center' }}>
              <WalletOutlined style={{ 
                fontSize: '48px', 
                color: '#3b82f6',
                marginBottom: '16px'
              }} />
              <Title level={3} style={{ 
                color: '#1a202c',
                fontSize: '24px',
                fontWeight: '600',
                fontFamily: "'Inter', 'SF Pro Display', sans-serif",
                margin: 0
              }}>
                Tài khoản nguồn
              </Title>
            </div>

            {accounts.length === 0 ? (
              <div style={{ 
                textAlign: 'center', 
                padding: '40px 20px',
                background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
                borderRadius: '16px',
                border: '1px solid #f59e0b'
              }}>
                <WalletOutlined style={{ fontSize: '48px', color: '#f59e0b', marginBottom: '16px' }} />
                <Title level={4} style={{ 
                  color: '#92400e',
                  fontSize: '20px',
                  fontWeight: '600',
                  fontFamily: "'Inter', 'SF Pro Display', sans-serif",
                  margin: '0 0 8px 0'
                }}>
                  Chưa có tài khoản nào
                </Title>
                <Text style={{
                  color: '#92400e',
                  fontSize: '16px',
                  fontFamily: "'Inter', sans-serif",
                  marginBottom: '20px',
                  display: 'block'
                }}>
                  Vui lòng tạo tài khoản trước khi chuyển tiền
                </Text>
                <Button
                  type="primary"
                  size="large"
                  onClick={() => window.location.href = '/account-bank'}
                  style={{
                    height: '48px',
                    borderRadius: '12px',
                    fontSize: '16px',
                    fontWeight: '600',
                    fontFamily: "'Inter', sans-serif",
                    background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                    border: 'none',
                    boxShadow: '0 4px 12px rgba(245, 158, 11, 0.3)',
                  }}
                >
                  Tạo tài khoản ngay
                </Button>
              </div>
            ) : (
              <div>
                {/* Account Selection */}
                <div style={{ marginBottom: '24px' }}>
                  <Text style={{
                    fontSize: '16px',
                    fontWeight: '600',
                    color: '#1a202c',
                    fontFamily: "'Inter', sans-serif",
                    marginBottom: '12px',
                    display: 'block'
                  }}>
                    Chọn tài khoản nguồn
                  </Text>
                  <Select
                    placeholder="Chọn tài khoản để chuyển tiền"
                    value={selectedAccount?.id}
                    onChange={(value) => {
                      const account = accounts.find(acc => acc.id === value)
                      setSelectedAccount(account)
                    }}
                    style={{
                      width: '100%',
                      height: '56px',
                      borderRadius: '16px',
                      border: '2px solid #e5e7eb',
                      fontSize: '16px',
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: '400',
                      transition: 'all 0.2s ease',
                    }}
                    styles={{
                      dropdown: {
                        borderRadius: '16px',
                        border: '2px solid #e5e7eb',
                        boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)',
                      }
                    }}
                    suffixIcon={<WalletOutlined style={{ color: '#6b7280' }} />}
                  >
                    {accounts.map((account) => (
                      <Option key={account.id} value={account.id}>
                        <div style={{ 
                          display: 'flex', 
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          fontFamily: "'Inter', sans-serif",
                          fontWeight: '500',
                          padding: '4px 0'
                        }}>
                          <div style={{ 
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px'
                          }}>
                            <div style={{ 
                              fontSize: '15px', 
                              fontWeight: '600'
                            }}>
                              {account.accountName} Account
                            </div>
                            <div style={{ 
                              fontSize: '13px', 
                              color: '#6b7280'
                            }}>
                              {account.accountNumber}
                            </div>
                          </div>
                          <div style={{ 
                            fontSize: '13px', 
                            fontWeight: '700', 
                            color: '#10b981',
                            marginLeft: '8px'
                          }}>
                            {account.balance?.toLocaleString()} VND
                          </div>
                        </div>
                      </Option>
                    ))}
                  </Select>
                </div>

                {/* Account Info Display */}
                {selectedAccount && (
                  <div style={{ 
                    background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                    borderRadius: '16px',
                    padding: '24px',
                    color: 'white'
                  }}>
                    <Space direction="vertical" size="large" style={{ width: '100%' }}>
                      <div>
                        <Text style={{ 
                          color: 'rgba(255, 255, 255, 0.9)', 
                          fontSize: '14px',
                          fontWeight: '500',
                          fontFamily: "'Inter', sans-serif"
                        }}>
                          Số tài khoản
                        </Text>
                        <div style={{ 
                          fontSize: '20px',
                          fontWeight: '700',
                          fontFamily: "'Inter', 'SF Pro Display', sans-serif",
                          marginTop: '4px'
                        }}>
                          {selectedAccount.accountNumber}
                        </div>
                        <div style={{ 
                          fontSize: '14px',
                          fontFamily: "'Inter', sans-serif",
                          opacity: 0.8,
                          marginTop: '4px'
                        }}>
                          {selectedAccount.accountName} Account
                        </div>
                      </div>
                      
                      <Divider style={{ borderColor: 'rgba(255, 255, 255, 0.2)', margin: '16px 0' }} />
                      
                      <div>
                        <Text style={{ 
                          color: 'rgba(255, 255, 255, 0.9)', 
                          fontSize: '14px',
                          fontWeight: '500',
                          fontFamily: "'Inter', sans-serif"
                        }}>
                          Số dư hiện tại
                        </Text>
                        <div style={{ 
                          fontSize: '24px',
                          fontWeight: '700',
                          fontFamily: "'Inter', 'SF Pro Display', sans-serif",
                          marginTop: '4px'
                        }}>
                          {selectedAccount.balance ? `${selectedAccount.balance.toLocaleString()} VND` : '0 VND'}
                        </div>
                      </div>
                    </Space>
                  </div>
                )}
              </div>
            )}
          </Card>
        </Col>

        {/* Right Column - Transfer Form */}
        <Col xs={24} lg={14}>
          <Card style={{ 
            borderRadius: '24px',
            boxShadow: '0 25px 50px rgba(0, 0, 0, 0.15)',
            border: 'none',
            background: 'rgba(255, 255, 255, 0.98)',
            backdropFilter: 'blur(20px)',
            height: '100%'
          }}>
            <div style={{ padding: '8px 0 24px 0', textAlign: 'center' }}>
              <SwapOutlined style={{ 
                fontSize: '48px', 
                color: '#3b82f6',
                marginBottom: '16px'
              }} />
              <Title level={3} style={{ 
                color: '#1a202c',
                fontSize: '24px',
                fontWeight: '600',
                fontFamily: "'Inter', 'SF Pro Display', sans-serif",
                margin: 0
              }}>
                Thông tin chuyển tiền
              </Title>
            </div>

            {accounts.length === 0 ? (
              <div style={{ 
                textAlign: 'center', 
                padding: '40px 20px',
                background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
                borderRadius: '16px',
                border: '1px solid #f59e0b'
              }}>
                <WalletOutlined style={{ fontSize: '48px', color: '#f59e0b', marginBottom: '16px' }} />
                <Title level={4} style={{ 
                  color: '#92400e',
                  fontSize: '20px',
                  fontWeight: '600',
                  fontFamily: "'Inter', 'SF Pro Display', sans-serif",
                  margin: '0 0 8px 0'
                }}>
                  Chưa có tài khoản nào
                </Title>
                <Text style={{
                  color: '#92400e',
                  fontSize: '16px',
                  fontFamily: "'Inter', sans-serif",
                  marginBottom: '20px',
                  display: 'block'
                }}>
                  Vui lòng tạo tài khoản trước khi chuyển tiền
                </Text>
                <Button
                  type="primary"
                  size="large"
                  onClick={() => window.location.href = '/account-bank'}
                  style={{
                    height: '48px',
                    borderRadius: '12px',
                    fontSize: '16px',
                    fontWeight: '600',
                    fontFamily: "'Inter', sans-serif",
                    background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                    border: 'none',
                    boxShadow: '0 4px 12px rgba(245, 158, 11, 0.3)',
                  }}
                >
                  Tạo tài khoản ngay
                </Button>
              </div>
            ) : (
              <Form
                id="transfer-form"
                name="transfer"
                onFinish={onFinish}
                layout="vertical"
                size="large"
              >
                <Form.Item
                  label="Đến tài khoản"
                  name="toAccountNumber"
                  rules={[
                    { required: true, message: 'Vui lòng nhập số tài khoản nhận!' },
                    { len: 10, message: 'Số tài khoản phải có 10 ký tự!' },
                    {
                      validator: (_, value) => {
                        if (value && selectedAccount && value === selectedAccount.accountNumber) {
                          return Promise.reject(new Error('Không thể chuyển tiền từ tài khoản này sang chính nó!'))
                        }
                        return Promise.resolve()
                      }
                    }
                  ]}
                >
                  <Input 
                    placeholder="Nhập số tài khoản nhận (10 ký tự)"
                    prefix={<UserOutlined style={{ color: '#6b7280' }} />}
                    suffix={fetchingRecipient ? <div style={{ color: '#3b82f6' }}>...</div> : null}
                    style={{
                      height: '56px',
                      borderRadius: '16px',
                      border: '2px solid #e5e7eb',
                      fontSize: '16px',
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: '400',
                      transition: 'all 0.2s ease',
                    }}
                    onChange={(e) => {
                      const value = e.target.value
                      if (value.length === 10) {
                        debouncedFetchRecipient(value)
                      } else {
                        setRecipientInfo(null)
                      }
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#3b82f6';
                      e.target.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#e5e7eb';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </Form.Item>

                {/* Recipient Info Display */}
                {recipientInfo && (
                  <div style={{
                    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                    borderRadius: '16px',
                    padding: '20px',
                    marginBottom: '24px',
                    color: 'white'
                  }}>
                    <Space direction="vertical" size="small" style={{ width: '100%' }}>
                      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                        <InfoCircleOutlined style={{ marginRight: '8px', fontSize: '16px' }} />
                        <Text style={{ 
                          color: 'rgba(255, 255, 255, 0.9)', 
                          fontSize: '14px',
                          fontWeight: '500',
                          fontFamily: "'Inter', sans-serif"
                        }}>
                          Thông tin người nhận
                        </Text>
                      </div>
                      <div style={{ 
                        fontSize: '18px',
                        fontWeight: '600',
                        fontFamily: "'Inter', 'SF Pro Display', sans-serif"
                      }}>
                        {recipientInfo.user?.firstName && recipientInfo.user?.lastName 
                          ? `${recipientInfo.user.firstName} ${recipientInfo.user.lastName}`
                          : recipientInfo.user?.username || 'Thông tin không khả dụng'
                        }
                      </div>
                      <div style={{ 
                        fontSize: '14px',
                        fontFamily: "'Inter', sans-serif",
                        opacity: 0.8
                      }}>
                        Loại tài khoản: {recipientInfo.accountType || 'N/A'}
                      </div>
                    </Space>
                  </div>
                )}

                <Form.Item
                  label="Số tiền"
                  name="amount"
                  rules={[
                    { required: true, message: 'Vui lòng nhập số tiền!' },
                    { type: 'number', min: 1000, message: 'Số tiền tối thiểu là 1,000 VND!' }
                  ]}
                >
                  <InputNumber
                    style={{ 
                      width: '100%',
                      height: '56px',
                      borderRadius: '16px',
                      border: '2px solid #e5e7eb',
                      fontSize: '16px',
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: '400',
                      transition: 'all 0.2s ease',
                    }}
                    placeholder="Nhập số tiền"
                    prefix={<WalletOutlined style={{ color: '#6b7280' }} />}
                    formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                    parser={value => value.replace(/\$\s?|(,*)/g, '')}
                    min={1000}
                    max={selectedAccount?.balance || 0}
                  />
                </Form.Item>

                <Form.Item
                  label="Nội dung chuyển tiền"
                  name="description"
                >
                  <Input.TextArea 
                    placeholder="Nhập nội dung chuyển tiền (tùy chọn)"
                    rows={3}
                    style={{
                      borderRadius: '16px',
                      border: '2px solid #e5e7eb',
                      fontSize: '16px',
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: '400',
                      transition: 'all 0.2s ease',
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#3b82f6';
                      e.target.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#e5e7eb';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </Form.Item>

                <Form.Item>
                  <Button
                    type="primary"
                    htmlType="submit"
                    loading={loading}
                    icon={<SendOutlined />}
                    size="large"
                    style={{ 
                      width: '100%',
                      height: '56px',
                      borderRadius: '16px',
                      fontSize: '18px',
                      fontWeight: '600',
                      fontFamily: "'Inter', sans-serif",
                      background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                      border: 'none',
                      boxShadow: '0 8px 20px rgba(59, 130, 246, 0.4)',
                      transition: 'all 0.2s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'translateY(-2px)';
                      e.target.style.boxShadow = '0 12px 24px rgba(59, 130, 246, 0.5)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = '0 8px 20px rgba(59, 130, 246, 0.4)';
                    }}
                  >
                    Chuyển tiền
                  </Button>
                </Form.Item>
              </Form>
            )}
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default Transfer