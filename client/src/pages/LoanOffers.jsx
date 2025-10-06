import React, { useState, useEffect } from 'react'
import { Card, Typography, Button, message, Tag, Modal, Form, InputNumber, Row, Col, Space, Divider } from 'antd'
import { DollarOutlined, CreditCardOutlined } from '@ant-design/icons'
import { useAppSelector } from '../store/hooks'
import api from '../services/authService'

const { Title, Text } = Typography

const LoanOffers = () => {
  const { user } = useAppSelector((state) => state.auth)
  const [loanOffers, setLoanOffers] = useState([])
  const [loading, setLoading] = useState(true)
  const [isModalVisible, setIsModalVisible] = useState(false)
  const [selectedOffer, setSelectedOffer] = useState(null)
  const [form] = Form.useForm()

  useEffect(() => {
    fetchLoanOffers()
  }, [])

  const fetchLoanOffers = async () => {
    try {
      setLoading(true)
      const response = await api.get('/api/v1/loan-offers')
      setLoanOffers(response.data.result || [])
    } catch (error) {
      console.error('Error fetching loan offers:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleApplyLoan = async (values) => {
    try {
      console.log('🔍 User object:', user)
      console.log('🔍 Selected offer:', selectedOffer)
      
      // Kiểm tra selectedOffer có tồn tại không
      if (!selectedOffer) {
        message.error('Vui lòng chọn gói vay!')
        return
      }
      
      // Kiểm tra selectedOffer.offerId có tồn tại không
      if (!selectedOffer.offerId) {
        console.error('❌ Selected offer ID is null or undefined:', selectedOffer)
        message.error('Lỗi: ID gói vay không hợp lệ!')
        return
      }
      
      const loanData = {
        userId: user.id,
        loanOfferId: selectedOffer.offerId,
        amount: values.amount,
        description: `Đăng ký vay ${selectedOffer.name}`
      }
      
      console.log('🔍 Loan data to send:', loanData)

      await api.post('/api/v1/loans', loanData)
      message.success('Đăng ký vay thành công!')
      setIsModalVisible(false)
      form.resetFields()
      setSelectedOffer(null)
    } catch (error) {
      console.error('❌ Loan application error:', error)
      const errorMessage = error.response?.data?.message || 'Đăng ký vay thất bại'
      message.error(errorMessage)
    }
  }

  const showApplyModal = (offer) => {
    setSelectedOffer(offer)
    setIsModalVisible(true)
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
          Gói vay
        </Title>
        <Text style={{
          color: '#6b7280',
          fontSize: '18px',
          fontWeight: '400',
          fontFamily: "'Inter', sans-serif"
        }}>
          Khám phá các gói vay phù hợp với nhu cầu của bạn
        </Text>
      </div>

      {/* Loan Offers Grid */}
      <Row gutter={[24, 24]}>
        {loanOffers.map((offer) => (
          <Col xs={24} sm={12} lg={8} key={offer.id}>
            <Card
              loading={loading}
              style={{
                borderRadius: '20px',
                boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)',
                border: 'none',
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(20px)',
                transition: 'all 0.3s ease',
                height: '100%',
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
                  <CreditCardOutlined style={{ fontSize: '28px', color: 'white' }} />
                </div>
                <Title level={4} style={{ 
                  color: '#1a202c',
                  fontSize: '20px',
                  fontWeight: '600',
                  fontFamily: "'Inter', 'SF Pro Display', sans-serif",
                  margin: 0
                }}>
                  {offer.name}
                </Title>
                <Text style={{
                  color: '#6b7280',
                  fontSize: '14px',
                  fontFamily: "'Inter', sans-serif"
                }}>
                  {offer.description}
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
                    Lãi suất
                  </Text>
                  <div style={{ 
                    fontSize: '24px',
                    fontWeight: '700',
                    color: '#1a202c',
                    fontFamily: "'Inter', 'SF Pro Display', sans-serif",
                    marginTop: '4px'
                  }}>
                    {offer.interestRate}%
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <Text style={{ 
                      color: '#6b7280',
                      fontSize: '12px',
                      fontFamily: "'Inter', sans-serif"
                    }}>
                      Số tiền tối đa
                    </Text>
                    <div style={{ 
                      fontSize: '16px',
                      fontWeight: '600',
                      color: '#1a202c',
                      fontFamily: "'Inter', sans-serif",
                      marginTop: '2px'
                    }}>
                      {offer.maxAmount?.toLocaleString()} VND
                    </div>
                  </div>
                  <div>
                    <Text style={{ 
                      color: '#6b7280',
                      fontSize: '12px',
                      fontFamily: "'Inter', sans-serif"
                    }}>
                      Thời hạn
                    </Text>
                    <div style={{ 
                      fontSize: '16px',
                      fontWeight: '600',
                      color: '#1a202c',
                      fontFamily: "'Inter', sans-serif",
                      marginTop: '2px'
                    }}>
                      {offer.termMonths} tháng
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Tag 
                    color={offer.isActive ? 'green' : 'red'} 
                    style={{ 
                      borderRadius: '8px',
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: '500'
                    }}
                  >
                    {offer.isActive ? 'Hoạt động' : 'Không hoạt động'}
                  </Tag>
                  <Button
                    type="primary"
                    onClick={() => showApplyModal(offer)}
                    disabled={!offer.isActive}
                    style={{
                      borderRadius: '12px',
                      fontSize: '14px',
                      fontWeight: '600',
                      fontFamily: "'Inter', sans-serif",
                      background: offer.isActive ? 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)' : '#d1d5db',
                      border: 'none',
                      boxShadow: offer.isActive ? '0 4px 12px rgba(59, 130, 246, 0.3)' : 'none',
                    }}
                  >
                    Đăng ký vay
                  </Button>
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
            color: '#1a202c',
            textAlign: 'center'
          }}>
            Đăng ký vay - {selectedOffer?.name}
          </div>
        }
        open={isModalVisible}
        onCancel={() => {
          setIsModalVisible(false)
          form.resetFields()
          setSelectedOffer(null)
        }}
        footer={null}
        width={600}
        style={{
          fontFamily: "'Inter', sans-serif"
        }}
        styles={{
          body: { padding: '32px' }
        }}
      >
        {selectedOffer && (
          <div>
            {/* Loan Offer Info */}
            <div style={{
              background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
              borderRadius: '16px',
              padding: '24px',
              marginBottom: '24px',
              color: 'white'
            }}>
              <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                <CreditCardOutlined style={{ fontSize: '32px', marginBottom: '8px' }} />
                <Title level={4} style={{ color: 'white', margin: 0, fontSize: '18px' }}>
                  {selectedOffer.name}
                </Title>
              </div>
              
              <Row gutter={[16, 16]}>
                <Col span={8}>
                  <div style={{ textAlign: 'center' }}>
                    <Text style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '12px' }}>Lãi suất</Text>
                    <div style={{ fontSize: '20px', fontWeight: '700', marginTop: '4px' }}>
                      {selectedOffer.interestRate}%
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div style={{ textAlign: 'center' }}>
                    <Text style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '12px' }}>Số tiền tối đa</Text>
                    <div style={{ fontSize: '16px', fontWeight: '600', marginTop: '4px' }}>
                      {selectedOffer.maxAmount?.toLocaleString()} VND
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div style={{ textAlign: 'center' }}>
                    <Text style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '12px' }}>Thời hạn</Text>
                    <div style={{ fontSize: '16px', fontWeight: '600', marginTop: '4px' }}>
                      {selectedOffer.termMonths} tháng
                    </div>
                  </div>
                </Col>
              </Row>
            </div>

            <Form
              form={form}
              layout="vertical"
              onFinish={handleApplyLoan}
              size="large"
            >
              <Form.Item
                label={<span style={{ 
                  fontSize: '16px',
                  fontWeight: '600',
                  color: '#1a202c',
                  fontFamily: "'Inter', sans-serif"
                }}>Số tiền muốn vay</span>}
                name="amount"
                rules={[
                  { required: true, message: 'Vui lòng nhập số tiền!' },
                  { type: 'number', min: 1000000, message: 'Số tiền tối thiểu là 1,000,000 VND!' },
                  { type: 'number', max: selectedOffer.maxAmount, message: `Số tiền tối đa là ${selectedOffer.maxAmount?.toLocaleString()} VND!` }
                ]}
              >
                <InputNumber
                  style={{ 
                    width: '100%',
                    height: '48px',
                    borderRadius: '12px',
                    border: '2px solid #e5e7eb',
                    fontSize: '16px',
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: '400',
                    transition: 'all 0.2s ease',
                  }}
                  placeholder="Nhập số tiền muốn vay"
                  prefix={<DollarOutlined style={{ color: '#6b7280' }} />}
                  formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                  parser={value => value.replace(/\$\s?|(,*)/g, '')}
                />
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
                  Đăng ký vay
                </Button>
              </Form.Item>
            </Form>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default LoanOffers
