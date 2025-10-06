import React, { useEffect, memo } from "react";
import {
  Form,
  Input,
  Button,
  Card,
  Typography,
  message,
  Space,
  Divider,
} from "antd";
import {
  UserOutlined,
  LockOutlined,
  BankOutlined,
  SafetyOutlined,
} from "@ant-design/icons";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const { Title, Text, Paragraph } = Typography;

const Login = memo(() => {
  const { isAuthenticated, loading, error, login, clearError } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    console.log("🔍 Login - isAuthenticated:", isAuthenticated);
    console.log("🔍 Login - loading:", loading);
    console.log("🔍 Login - error:", error);
    
    if (isAuthenticated) {
      console.log("🚀 Login successful, navigating to dashboard...");
      // Use setTimeout to avoid potential race conditions
      setTimeout(() => {
        navigate("/dashboard", { replace: true });
      }, 100);
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    if (error) {
      console.log("❌ Login error:", error);
      message.error(error);
      clearError();
    }
  }, [error, clearError]);

  const onFinish = async (values) => {
    console.log("🚀 Login form submitted:", values);
    console.log("🔍 Login function:", typeof login);
    console.log("🔍 Loading state:", loading);
    console.log("🔍 useAuth hook:", { isAuthenticated, loading, error });
    
    if (loading) {
      console.log("⏳ Already loading, skipping...");
      return;
    }
    
    try {
      console.log("🔄 Calling login function...");
      const result = await login(values);
      console.log("📋 Login result:", result);
      
      if (result.type === 'auth/loginUser/fulfilled') {
        console.log("✅ Login successful!");
        message.success("Đăng nhập thành công!");
      } else if (result.type === 'auth/loginUser/rejected') {
        console.log("❌ Login failed:", result.payload);
        message.error(result.payload || "Đăng nhập thất bại!");
      }
    } catch (error) {
      console.error("💥 Login error:", error);
      message.error("Đăng nhập thất bại!");
    }
  };

  const onFinishFailed = (errorInfo) => {
    console.log("❌ Login form failed:", errorInfo);
  };

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#ffffff",
        position: "relative",
        overflow: "hidden",
        fontFamily: "'Inter', 'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      }}
    >
      {/* Left Side - Branding */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          padding: "60px",
          background: "linear-gradient(135deg, #0ea5e9 0%, #0284c7 50%, #0369a1 100%)",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Background Pattern */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `
            radial-gradient(circle at 20% 80%, rgba(14, 165, 233, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(2, 132, 199, 0.2) 0%, transparent 50%)
          `,
          }}
        />
        
        <div
          style={{
            background: "rgba(255, 255, 255, 0.1)",
            borderRadius: "20px",
            padding: "40px",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            textAlign: "center",
            maxWidth: "500px",
            position: "relative",
            zIndex: 2,
          }}
        >
          <BankOutlined
            style={{
              fontSize: "80px",
              color: "white",
              marginBottom: "24px",
              display: "block",
            }}
          />
          <Title
            level={1}
            style={{
              color: "white",
              marginBottom: "20px",
              fontSize: "56px",
              fontWeight: "800",
              letterSpacing: "-0.02em",
              fontFamily: "'Inter', 'SF Pro Display', sans-serif",
            }}
          >
            VBank
          </Title>
          <Paragraph
            style={{
              color: "rgba(255, 255, 255, 0.95)",
              fontSize: "20px",
              marginBottom: "40px",
              lineHeight: 1.6,
              fontWeight: "400",
              fontFamily: "'Inter', sans-serif",
            }}
          >
            Ngân hàng số hiện đại với công nghệ tiên tiến
          </Paragraph>
          <Space size="large" style={{ marginTop: "32px" }}>
            <div style={{ textAlign: "center" }}>
              <SafetyOutlined
                style={{
                  fontSize: "24px",
                  display: "block",
                  marginBottom: "8px",
                }}
              />
              <Text style={{ color: "rgba(255, 255, 255, 0.9)" }}>
                Bảo mật cao
              </Text>
            </div>
            <div style={{ textAlign: "center" }}>
              <BankOutlined
                style={{
                  fontSize: "24px",
                  display: "block",
                  marginBottom: "8px",
                }}
              />
              <Text style={{ color: "rgba(255, 255, 255, 0.9)" }}>
                Dịch vụ 24/7
              </Text>
            </div>
          </Space>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "60px",
          background: "#ffffff",
          position: "relative",
          zIndex: 1,
        }}
      >
        <Card
          style={{
            width: "100%",
            maxWidth: 440,
            boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
            borderRadius: "16px",
            border: "1px solid #e5e7eb",
            background: "#ffffff",
          }}
          styles={{ body: { padding: "48px" } }}
        >
          <div style={{ textAlign: "center", marginBottom: "32px" }}>
            <Title
              level={2}
              style={{
                color: "#1a1a1a",
                marginBottom: "8px",
                fontSize: "28px",
                fontWeight: "700",
                letterSpacing: "-0.01em",
                fontFamily: "'Inter', 'SF Pro Display', sans-serif",
              }}
            >
              Chào mừng trở lại
            </Title>
            <Text
              style={{
                color: "#6b7280",
                fontSize: "16px",
                fontWeight: "400",
                fontFamily: "'Inter', sans-serif",
              }}
            >
              Đăng nhập để tiếp tục sử dụng dịch vụ
            </Text>
          </div>

          <Form
            name="login"
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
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
                { required: true, message: "Vui lòng nhập tên đăng nhập!" },
                { min: 3, message: "Tên đăng nhập phải có ít nhất 3 ký tự!" },
              ]}
              style={{ marginBottom: "20px" }}
            >
              <Input
                prefix={<UserOutlined style={{ color: "#6b7280" }} />}
                placeholder="Nhập tên đăng nhập"
                style={{
                  height: "48px",
                  borderRadius: "8px",
                  border: "1px solid #d1d5db",
                  fontSize: "16px",
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: "400",
                  transition: "all 0.2s ease",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "#3b82f6";
                  e.target.style.boxShadow = "0 0 0 3px rgba(59, 130, 246, 0.1)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "#d1d5db";
                  e.target.style.boxShadow = "none";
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
                { required: true, message: "Vui lòng nhập mật khẩu!" },
                { min: 6, message: "Mật khẩu phải có ít nhất 6 ký tự!" },
              ]}
              style={{ marginBottom: "24px" }}
            >
              <Input.Password
                prefix={<LockOutlined style={{ color: "#6b7280" }} />}
                placeholder="Nhập mật khẩu"
                style={{
                  height: "48px",
                  borderRadius: "8px",
                  border: "1px solid #d1d5db",
                  fontSize: "16px",
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: "400",
                  transition: "all 0.2s ease",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "#3b82f6";
                  e.target.style.boxShadow = "0 0 0 3px rgba(59, 130, 246, 0.1)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "#d1d5db";
                  e.target.style.boxShadow = "none";
                }}
              />
            </Form.Item>

            <Form.Item style={{ marginBottom: "20px" }}>
              <Button
                type="primary"
                htmlType="submit"
                loading={loading}
                onClick={() => console.log("🔘 Login button clicked")}
                style={{
                  width: "100%",
                  height: "48px",
                  borderRadius: "8px",
                  fontSize: "16px",
                  fontWeight: "600",
                  fontFamily: "'Inter', sans-serif",
                  background: "#3b82f6",
                  border: "none",
                  boxShadow: "0 4px 12px rgba(59, 130, 246, 0.3)",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = "#2563eb";
                  e.target.style.boxShadow = "0 6px 16px rgba(59, 130, 246, 0.4)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = "#3b82f6";
                  e.target.style.boxShadow = "0 4px 12px rgba(59, 130, 246, 0.3)";
                }}
              >
                Đăng nhập
              </Button>
            </Form.Item>

            <Divider style={{ margin: "24px 0" }}>
              <Text style={{ color: "#9ca3af", fontSize: "14px", fontFamily: "'Inter', sans-serif" }}>hoặc</Text>
            </Divider>

            <div style={{ textAlign: "center" }}>
              <Text style={{ color: "#6b7280", fontSize: "14px", fontFamily: "'Inter', sans-serif" }}>
                Chưa có tài khoản?{" "}
                <Link
                  to="/register"
                  style={{
                    color: "#3b82f6",
                    fontWeight: "600",
                    textDecoration: "none",
                    fontFamily: "'Inter', sans-serif",
                    transition: "color 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.color = "#1d4ed8";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.color = "#3b82f6";
                  }}
                >
                  Đăng ký ngay
                </Link>
              </Text>
            </div>
          </Form>
        </Card>
      </div>
    </div>
  );
});

Login.displayName = 'Login'

export default Login;
