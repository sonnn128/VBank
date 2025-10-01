import React, { useState, useEffect } from 'react'
import { Form, Input, Button, Card, Typography, message, Select, DatePicker } from 'antd'
import { UserOutlined, LockOutlined, MailOutlined, PhoneOutlined, HomeOutlined } from '@ant-design/icons'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import dayjs from 'dayjs'

const { Title, Text } = Typography
const { Option } = Select

const Register = () => {
  const [loading, setLoading] = useState(false)
  const { register, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard')
    }
  }, [isAuthenticated, navigate])

  const onFinish = async (values) => {
    setLoading(true)
    try {
      // Format date for backend
      const formattedValues = {
        ...values,
        dob: values.dob ? values.dob.format('YYYY-MM-DD') : null
      }
      
      const result = await register(formattedValues)
      if (result.success) {
        message.success('Đăng ký thành công! Vui lòng đăng nhập.')
        navigate('/login')
      }
    } catch (error) {
      console.error('Register error:', error)
      message.error('Đăng ký thất bại')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px 0'
    }}>
      <Card
        style={{
          width: 500,
          maxWidth: '90vw',
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <Title level={2} style={{ color: '#1890ff' }}>
            VBank
          </Title>
          <p style={{ color: '#666' }}>Tạo tài khoản mới</p>
        </div>
        
        <Form
          name="register"
          onFinish={onFinish}
          autoComplete="off"
          size="large"
          layout="vertical"
        >
          <Form.Item
            label="Tên đăng nhập"
            name="username"
            rules={[
              { required: true, message: 'Vui lòng nhập tên đăng nhập!' },
              { min: 3, message: 'Tên đăng nhập phải có ít nhất 3 ký tự!' },
              { max: 50, message: 'Tên đăng nhập không được quá 50 ký tự!' }
            ]}
          >
            <Input
              prefix={<UserOutlined />}
              placeholder="Tên đăng nhập"
            />
          </Form.Item>

          <Form.Item
            label="Mật khẩu"
            name="password"
            rules={[
              { required: true, message: 'Vui lòng nhập mật khẩu!' },
              { min: 6, message: 'Mật khẩu phải có ít nhất 6 ký tự!' }
            ]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Mật khẩu"
            />
          </Form.Item>

          <Form.Item
            label="Xác nhận mật khẩu"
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
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Xác nhận mật khẩu"
            />
          </Form.Item>

          <Form.Item
            label="Họ"
            name="lastName"
            rules={[
              { max: 100, message: 'Họ không được quá 100 ký tự!' }
            ]}
          >
            <Input placeholder="Họ" />
          </Form.Item>

          <Form.Item
            label="Tên"
            name="firstName"
            rules={[
              { max: 100, message: 'Tên không được quá 100 ký tự!' }
            ]}
          >
            <Input placeholder="Tên" />
          </Form.Item>

          <Form.Item
            label="Email"
            name="email"
            rules={[
              { type: 'email', message: 'Email không hợp lệ!' },
              { max: 100, message: 'Email không được quá 100 ký tự!' }
            ]}
          >
            <Input
              prefix={<MailOutlined />}
              placeholder="Email"
            />
          </Form.Item>

          <Form.Item
            label="Số điện thoại"
            name="phone"
            rules={[
              { max: 15, message: 'Số điện thoại không được quá 15 ký tự!' },
              { pattern: /^[0-9+\-\s()]*$/, message: 'Số điện thoại chỉ được chứa số và ký tự +, -, (, ), khoảng trắng!' }
            ]}
          >
            <Input
              prefix={<PhoneOutlined />}
              placeholder="Số điện thoại"
            />
          </Form.Item>

          <Form.Item
            label="Ngày sinh"
            name="dob"
          >
            <DatePicker
              style={{ width: '100%' }}
              placeholder="Chọn ngày sinh"
              format="DD/MM/YYYY"
              disabledDate={(current) => current && current > dayjs().endOf('day')}
            />
          </Form.Item>

          <Form.Item
            label="Giới tính"
            name="gender"
          >
            <Select placeholder="Chọn giới tính">
              <Option value="MALE">Nam</Option>
              <Option value="FEMALE">Nữ</Option>
              <Option value="OTHER">Khác</Option>
            </Select>
          </Form.Item>

          <Form.Item
            label="Địa chỉ"
            name="address"
            rules={[
              { max: 500, message: 'Địa chỉ không được quá 500 ký tự!' }
            ]}
          >
            <Input.TextArea
              prefix={<HomeOutlined />}
              placeholder="Địa chỉ"
              rows={3}
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              style={{ width: '100%' }}
            >
              Đăng ký
            </Button>
          </Form.Item>

          <div style={{ textAlign: 'center' }}>
            <Text>
              Đã có tài khoản? <Link to="/login">Đăng nhập ngay</Link>
            </Text>
          </div>
        </Form>
      </Card>
    </div>
  )
}

export default Register
