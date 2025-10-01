import React, { useState, useEffect } from 'react'
import { Card, Typography, Table, Button, message, Tag, Modal, Form, InputNumber } from 'antd'
import { FileTextOutlined, DollarOutlined } from '@ant-design/icons'
import { useAuth } from '../contexts/AuthContext'
import api from '../services/authService'

const { Title } = Typography

const LoanOffers = () => {
  const { user } = useAuth()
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
      const response = await api.get('/loanOffers')
      setLoanOffers(response.data.result || [])
    } catch (error) {
      console.error('Error fetching loan offers:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleApplyLoan = async (values) => {
    try {
      const loanData = {
        userId: user.id,
        loanOfferId: selectedOffer.id,
        amount: values.amount,
        description: `Đăng ký vay ${selectedOffer.name}`
      }

      await api.post('/signupLoan', loanData)
      message.success('Đăng ký vay thành công!')
      setIsModalVisible(false)
      form.resetFields()
      setSelectedOffer(null)
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Đăng ký vay thất bại'
      message.error(errorMessage)
    }
  }

  const showApplyModal = (offer) => {
    setSelectedOffer(offer)
    setIsModalVisible(true)
  }

  const columns = [
    {
      title: 'Tên gói vay',
      dataIndex: 'name',
      key: 'name',
      render: (text) => (
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <FileTextOutlined style={{ marginRight: 8, color: '#1890ff' }} />
          {text}
        </div>
      ),
    },
    {
      title: 'Mô tả',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: 'Lãi suất (%)',
      dataIndex: 'interestRate',
      key: 'interestRate',
      render: (rate) => `${rate}%`,
    },
    {
      title: 'Số tiền tối đa',
      dataIndex: 'maxAmount',
      key: 'maxAmount',
      render: (amount) => `${amount?.toLocaleString()} VND`,
    },
    {
      title: 'Thời hạn (tháng)',
      dataIndex: 'termMonths',
      key: 'termMonths',
      render: (months) => `${months} tháng`,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'isActive',
      key: 'isActive',
      render: (isActive) => (
        <Tag color={isActive ? 'green' : 'red'}>
          {isActive ? 'Hoạt động' : 'Không hoạt động'}
        </Tag>
      ),
    },
    {
      title: 'Hành động',
      key: 'action',
      render: (_, record) => (
        <Button
          type="primary"
          icon={<DollarOutlined />}
          onClick={() => showApplyModal(record)}
          disabled={!record.isActive}
        >
          Đăng ký vay
        </Button>
      ),
    },
  ]

  return (
    <div>
      <Title level={2}>Gói vay</Title>
      
      <Card>
        <Table
          columns={columns}
          dataSource={loanOffers}
          rowKey="id"
          loading={loading}
          pagination={{ pageSize: 10 }}
          locale={{ emptyText: 'Không có gói vay nào' }}
        />
      </Card>

      <Modal
        title={`Đăng ký vay - ${selectedOffer?.name}`}
        open={isModalVisible}
        onCancel={() => {
          setIsModalVisible(false)
          form.resetFields()
          setSelectedOffer(null)
        }}
        footer={null}
        width={500}
      >
        {selectedOffer && (
          <div>
            <Card size="small" style={{ marginBottom: 16 }}>
              <p><strong>Lãi suất:</strong> {selectedOffer.interestRate}%</p>
              <p><strong>Số tiền tối đa:</strong> {selectedOffer.maxAmount?.toLocaleString()} VND</p>
              <p><strong>Thời hạn:</strong> {selectedOffer.termMonths} tháng</p>
            </Card>

            <Form
              form={form}
              layout="vertical"
              onFinish={handleApplyLoan}
            >
              <Form.Item
                label="Số tiền muốn vay"
                name="amount"
                rules={[
                  { required: true, message: 'Vui lòng nhập số tiền!' },
                  { type: 'number', min: 1000000, message: 'Số tiền tối thiểu là 1,000,000 VND!' },
                  { type: 'number', max: selectedOffer.maxAmount, message: `Số tiền tối đa là ${selectedOffer.maxAmount?.toLocaleString()} VND!` }
                ]}
              >
                <InputNumber
                  style={{ width: '100%' }}
                  placeholder="Nhập số tiền muốn vay"
                  formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                  parser={value => value.replace(/\$\s?|(,*)/g, '')}
                />
              </Form.Item>

              <Form.Item>
                <Button type="primary" htmlType="submit" style={{ width: '100%' }}>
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
