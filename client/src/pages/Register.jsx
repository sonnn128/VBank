import React, { useState, useEffect } from 'react'
import { Form, Input, Button, Card, Typography, message, Select, DatePicker } from 'antd'
import { UserOutlined, LockOutlined, MailOutlined, PhoneOutlined, HomeOutlined, BankOutlined } from '@ant-design/icons'
import { useNavigate, Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { registerUser, clearError } from '../store/authSlice'
import dayjs from 'dayjs'

const { Title, Text } = Typography
const { Option } = Select


const Register = () => {
  const dispatch = useAppDispatch()
  const { isAuthenticated, loading, error } = useAppSelector((state) => state.auth)
  const navigate = useNavigate()

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard')
    }
  }, [isAuthenticated, navigate])

  useEffect(() => {
    if (error) {
      message.error(error)
      dispatch(clearError())
    }
  }, [error, dispatch])

  const onFinish = async (values) => {
    try {
      // Format date for backend
      const formattedValues = {
        ...values,
        dob: values.dob ? values.dob.format('YYYY-MM-DD') : null
      }
      
      const result = await dispatch(registerUser(formattedValues))
      if (result.type === 'auth/registerUser/fulfilled') {
        message.success('Đăng ký thành công! Vui lòng đăng nhập.')
        navigate('/login')
      }
    } catch (error) {
      console.error('Register error:', error)
    }
  }

  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      background: '#ffffff',
      position: 'relative',
      overflow: 'hidden',
      fontFamily: "'Inter', 'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    }}>
      {/* Left Side - Branding */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '60px',
        background: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 50%, #0369a1 100%)',
        position: 'relative',
        zIndex: 1,
      }}>
        {/* Background Pattern */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `
            radial-gradient(circle at 20% 80%, rgba(14, 165, 233, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(2, 132, 199, 0.2) 0%, transparent 50%)
          `,
        }} />
        
        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '20px',
          padding: '40px',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          textAlign: 'center',
          maxWidth: '500px',
          position: 'relative',
          zIndex: 2,
        }}>
          <BankOutlined style={{
            fontSize: '80px',
            color: 'white',
            marginBottom: '24px',
            display: 'block',
          }} />
          <Title level={1} style={{
            color: 'white',
            marginBottom: '20px',
            fontSize: '56px',
            fontWeight: '800',
            letterSpacing: '-0.02em',
            fontFamily: "'Inter', 'SF Pro Display', sans-serif",
          }}>
            VBank
          </Title>
          <Text style={{
            color: 'rgba(255, 255, 255, 0.95)',
            fontSize: '20px',
            marginBottom: '40px',
            lineHeight: 1.6,
            fontWeight: '400',
            fontFamily: "'Inter', sans-serif",
          }}>
            Tạo tài khoản mới để bắt đầu
          </Text>
        </div>
      </div>

      {/* Right Side - Register Form */}
      <div style={{
        flex: 1,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '60px',
        background: '#ffffff',
        position: 'relative',
        zIndex: 1,
      }}>
        <Card
          style={{
            width: '100%',
            maxWidth: 480,
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
            borderRadius: '16px',
            border: '1px solid #e5e7eb',
            background: '#ffffff',
          }}
          styles={{ body: { padding: '48px' } }}
        >
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <Title level={2} style={{
              color: '#1a1a1a',
              marginBottom: '8px',
              fontSize: '28px',
              fontWeight: '700',
              letterSpacing: '-0.01em',
              fontFamily: "'Inter', 'SF Pro Display', sans-serif",
            }}>
              Đăng ký tài khoản
            </Title>
            <Text style={{
              color: '#6b7280',
              fontSize: '16px',
              fontWeight: '400',
              fontFamily: "'Inter', sans-serif",
            }}>
              Điền thông tin để tạo tài khoản mới
            </Text>
          </div>
        
        <Form
          name="register"
          onFinish={onFinish}
          autoComplete="off"
          size="large"
          layout="vertical"
          requiredMark={false}
        >
          <Form.Item
            label={
              <span style={{ 
                fontFamily: "'Inter', sans-serif",
                fontWeight: "500",
                color: "#374151"
              }}>
                Tên đăng nhập <span style={{ color: "#ef4444" }}>*</span>
              </span>
            }
            name="username"
            rules={[
              { required: true, message: 'Vui lòng nhập tên đăng nhập!' },
              { min: 3, message: 'Tên đăng nhập phải có ít nhất 3 ký tự!' },
              { max: 50, message: 'Tên đăng nhập không được quá 50 ký tự!' }
            ]}
            style={{ marginBottom: '20px' }}
          >
            <Input
              prefix={<UserOutlined style={{ color: '#6b7280' }} />}
              placeholder="Nhập tên đăng nhập"
              style={{
                height: '48px',
                borderRadius: '8px',
                border: '1px solid #d1d5db',
                fontSize: '16px',
                fontFamily: "'Inter', sans-serif",
                fontWeight: '400',
                transition: 'all 0.2s ease',
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#0ea5e9';
                e.target.style.boxShadow = '0 0 0 3px rgba(14, 165, 233, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#d1d5db';
                e.target.style.boxShadow = 'none';
              }}
            />
          </Form.Item>

          <Form.Item
            label={
              <span style={{ 
                fontFamily: "'Inter', sans-serif",
                fontWeight: "500",
                color: "#374151"
              }}>
                Mật khẩu <span style={{ color: "#ef4444" }}>*</span>
              </span>
            }
            name="password"
            rules={[
              { required: true, message: 'Vui lòng nhập mật khẩu!' },
              { min: 6, message: 'Mật khẩu phải có ít nhất 6 ký tự!' }
            ]}
            style={{ marginBottom: '20px' }}
          >
            <Input.Password
              prefix={<LockOutlined style={{ color: '#6b7280' }} />}
              placeholder="Nhập mật khẩu"
              style={{
                height: '48px',
                borderRadius: '8px',
                border: '1px solid #d1d5db',
                fontSize: '16px',
                fontFamily: "'Inter', sans-serif",
                fontWeight: '400',
                transition: 'all 0.2s ease',
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#0ea5e9';
                e.target.style.boxShadow = '0 0 0 3px rgba(14, 165, 233, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#d1d5db';
                e.target.style.boxShadow = 'none';
              }}
            />
          </Form.Item>

          <Form.Item
            label={
              <span style={{ 
                fontFamily: "'Inter', sans-serif",
                fontWeight: "500",
                color: "#374151"
              }}>
                Xác nhận mật khẩu <span style={{ color: "#ef4444" }}>*</span>
              </span>
            }
            name="confirmPassword"
            dependencies={['password']}
            rules={[
              { required: true, message: 'Vui lòng xác nhận mật khẩu!' },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('password') === value) {
                    return Promise.resolve()
                  }
                  return Promise.reject(new Error('Mật khẩu xác nhận không khớp!'))
                },
              }),
            ]}
            style={{ marginBottom: '20px' }}
          >
            <Input.Password
              prefix={<LockOutlined style={{ color: '#6b7280' }} />}
              placeholder="Nhập lại mật khẩu"
              style={{
                height: '48px',
                borderRadius: '8px',
                border: '1px solid #d1d5db',
                fontSize: '16px',
                fontFamily: "'Inter', sans-serif",
                fontWeight: '400',
                transition: 'all 0.2s ease',
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#0ea5e9';
                e.target.style.boxShadow = '0 0 0 3px rgba(14, 165, 233, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#d1d5db';
                e.target.style.boxShadow = 'none';
              }}
            />
          </Form.Item>

          <Form.Item
            label={
              <span style={{ 
                fontFamily: "'Inter', sans-serif",
                fontWeight: "500",
                color: "#374151"
              }}>
                Họ và tên <span style={{ color: "#ef4444" }}>*</span>
              </span>
            }
            name="firstName"
            rules={[
              { required: true, message: 'Vui lòng nhập họ tên!' },
              { max: 100, message: 'Họ tên không được quá 100 ký tự!' }
            ]}
            style={{ marginBottom: '20px' }}
          >
            <Input
              prefix={<UserOutlined style={{ color: '#6b7280' }} />}
              placeholder="Nhập họ và tên"
              style={{
                height: '48px',
                borderRadius: '8px',
                border: '1px solid #d1d5db',
                fontSize: '16px',
                fontFamily: "'Inter', sans-serif",
                fontWeight: '400',
                transition: 'all 0.2s ease',
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#0ea5e9';
                e.target.style.boxShadow = '0 0 0 3px rgba(14, 165, 233, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#d1d5db';
                e.target.style.boxShadow = 'none';
              }}
            />
          </Form.Item>

          <Form.Item
            label={
              <span style={{ 
                fontFamily: "'Inter', sans-serif",
                fontWeight: "500",
                color: "#374151"
              }}>
                Email <span style={{ color: "#ef4444" }}>*</span>
              </span>
            }
            name="email"
            rules={[
              { required: true, message: 'Vui lòng nhập email!' },
              { type: 'email', message: 'Email không hợp lệ!' },
              { max: 100, message: 'Email không được quá 100 ký tự!' }
            ]}
            style={{ marginBottom: '24px' }}
          >
            <Input
              prefix={<MailOutlined style={{ color: '#6b7280' }} />}
              placeholder="Nhập email"
              style={{
                height: '48px',
                borderRadius: '8px',
                border: '1px solid #d1d5db',
                fontSize: '16px',
                fontFamily: "'Inter', sans-serif",
                fontWeight: '400',
                transition: 'all 0.2s ease',
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#0ea5e9';
                e.target.style.boxShadow = '0 0 0 3px rgba(14, 165, 233, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#d1d5db';
                e.target.style.boxShadow = 'none';
              }}
            />
          </Form.Item>

          <Form.Item style={{ marginBottom: '20px' }}>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              style={{
                width: '100%',
                height: '48px',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: '600',
                fontFamily: "'Inter', sans-serif",
                background: '#0ea5e9',
                border: 'none',
                boxShadow: '0 4px 12px rgba(14, 165, 233, 0.3)',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.target.style.background = '#0284c7';
                e.target.style.boxShadow = '0 6px 16px rgba(14, 165, 233, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = '#0ea5e9';
                e.target.style.boxShadow = '0 4px 12px rgba(14, 165, 233, 0.3)';
              }}
            >
              Đăng ký tài khoản
            </Button>
          </Form.Item>

          <div style={{ textAlign: 'center' }}>
            <Text style={{ 
              color: '#6b7280', 
              fontSize: '14px', 
              fontFamily: "'Inter', sans-serif" 
            }}>
              Đã có tài khoản?{' '}
              <Link
                to="/login"
                style={{
                  color: '#0ea5e9',
                  fontWeight: '600',
                  textDecoration: 'none',
                  fontFamily: "'Inter', sans-serif",
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.target.style.color = '#0284c7';
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = '#0ea5e9';
                }}
              >
                Đăng nhập ngay
              </Link>
            </Text>
          </div>
        </Form>
      </Card>
      </div>
    </div>
  )
}

export default Register
