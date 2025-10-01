# Hướng dẫn Test Ứng dụng VBank - Môi trường Dev

## 📋 Tổng quan
VBank là một hệ thống ngân hàng số với các tính năng:
- Quản lý tài khoản ngân hàng
- Chuyển tiền
- Vay nhanh (Fast Loan)
- Thanh toán VNPay
- Quản lý người dùng

## 🚀 Cách 1: Chạy với Docker Compose (Khuyến nghị)

### Bước 1: Khởi động môi trường dev
```bash
# Di chuyển đến thư mục gốc của project
cd D:\spring\VBank

# Khởi động MySQL cho môi trường dev
docker-compose -f compose.dev.yml up -d

# Kiểm tra trạng thái
docker-compose -f compose.dev.yml ps
```

### Bước 2: Chạy Server Spring Boot
```bash
# Di chuyển đến thư mục server
cd server

# Chạy ứng dụng Spring Boot
mvn spring-boot:run
```

### Bước 3: Chạy Client React (Terminal mới)
```bash
# Di chuyển đến thư mục client
cd client

# Cài đặt dependencies
npm install

# Chạy ứng dụng React
npm run dev
```

## 🛠️ Cách 2: Chạy toàn bộ với Docker

### Khởi động tất cả services
```bash
cd D:\spring\VBank
docker-compose up -d --build
```

## 📊 Kiểm tra Services

### 1. MySQL Database
- **URL**: `localhost:3306`
- **Database**: `vbank`
- **Username**: `vbank`
- **Password**: `vbank`
- **Root Password**: `root`

### 2. Spring Boot Server
- **URL**: `http://localhost:8888`
- **API Documentation**: `http://localhost:8888/swagger-ui.html`
- **Health Check**: `http://localhost:8888/actuator/health`

### 3. React Client
- **URL**: `http://localhost:3000` (nếu chạy với npm)
- **URL**: `http://localhost:3000` (nếu chạy với Docker)

## 🧪 Test API Endpoints

### 1. Authentication APIs

#### Đăng ký tài khoản
```bash
curl -X POST http://localhost:8888/api/users/create \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "password123",
    "firstName": "Test",
    "lastName": "User",
    "email": "test@example.com",
    "phone": "0123456789"
  }'
```

#### Đăng nhập
```bash
curl -X POST http://localhost:8888/auth/token \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "password": "admin"
  }'
```

### 2. Account Bank APIs

#### Tạo tài khoản ngân hàng
```bash
# Lấy token từ đăng nhập trước
TOKEN="your_jwt_token_here"

curl -X POST http://localhost:8888/bank/create \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "accountNumber": "1234567890",
    "accountName": "SAVINGS",
    "balance": 1000000
  }'
```

#### Xem thông tin tài khoản
```bash
curl -X GET http://localhost:8888/bank/info/1234567890 \
  -H "Authorization: Bearer $TOKEN"
```

### 3. Transfer APIs

#### Chuyển tiền
```bash
curl -X POST http://localhost:8888/bank/transfer \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "fromAccountNumber": "1234567890",
    "toAccountNumber": "0987654321",
    "amount": 100000,
    "description": "Chuyen tien test"
  }'
```

### 4. Loan APIs

#### Xem danh sách gói vay
```bash
curl -X GET http://localhost:8888/loanOffers
```

#### Đăng ký vay nhanh
```bash
curl -X POST http://localhost:8888/fastLoan/apply \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "amount": 5000000,
    "purpose": "Mua xe",
    "duration": 12
  }'
```

### 5. Payment APIs

#### Tạo thanh toán VNPay
```bash
curl -X POST "http://localhost:8888/api/v1/vn-pay/create?amount=100000&bankNumber=1234567890" \
  -H "Authorization: Bearer $TOKEN"
```

## 🔍 Test với Swagger UI

1. Mở trình duyệt và truy cập: `http://localhost:8888/swagger-ui.html`
2. Sử dụng "Authorize" để nhập JWT token
3. Test các API endpoints trực tiếp từ giao diện

## 🐛 Debug và Troubleshooting

### 1. Kiểm tra logs
```bash
# Xem logs của MySQL
docker-compose -f compose.dev.yml logs mysql

# Xem logs của server (nếu chạy với Docker)
docker-compose logs server
```

### 2. Kiểm tra kết nối database
```bash
# Kết nối MySQL từ command line
docker exec -it vbank-mysql-dev mysql -u vbank -p vbank
```

### 3. Reset database
```bash
# Xóa volumes và tạo lại
docker-compose -f compose.dev.yml down -v
docker-compose -f compose.dev.yml up -d
```

## 📱 Test Frontend

### 1. Đăng nhập
- Username: `admin`
- Password: `admin`

### 2. Các tính năng cần test
- ✅ Tạo tài khoản ngân hàng
- ✅ Xem thông tin tài khoản
- ✅ Chuyển tiền giữa các tài khoản
- ✅ Xem lịch sử giao dịch
- ✅ Đăng ký vay nhanh
- ✅ Thanh toán VNPay

## 🔧 Cấu hình môi trường

### Database Configuration
```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/vbank
    username: vbank
    password: vbank
```

### JWT Configuration
```yaml
jwt:
  signerKey: "T8n9uQUag43p2EysKjWcCZwvU32GcvIDAyRmZQSIjFRlJy7KjnsFGOmfUA15cK1c"
```

### VNPay Configuration
```yaml
vnpay:
  pay-url: "https://sandbox.vnpayment.vn/paymentv2/vpcpay.html"
  tmn-code: "URN6Y0NI"
  secret-key: "VO4YRYOI8M5LPG30KD9NBS2SM2O2QGHE"
  return-url: "http://localhost:8888/api/v1/vn-pay-callback"
```

## 📝 Test Cases

### 1. Authentication Flow
- [ ] Đăng ký user mới
- [ ] Đăng nhập với admin
- [ ] Đăng nhập với user thường
- [ ] Test JWT token validation

### 2. Account Management
- [ ] Tạo tài khoản ngân hàng
- [ ] Xem thông tin tài khoản
- [ ] Cập nhật thông tin tài khoản

### 3. Transfer Operations
- [ ] Chuyển tiền thành công
- [ ] Chuyển tiền với số dư không đủ
- [ ] Chuyển tiền với tài khoản không tồn tại

### 4. Loan Operations
- [ ] Xem danh sách gói vay
- [ ] Đăng ký vay nhanh
- [ ] Xem lịch sử vay

### 5. Payment Operations
- [ ] Tạo thanh toán VNPay
- [ ] Xử lý callback từ VNPay

## 🚨 Lưu ý quan trọng

1. **Database**: Đảm bảo MySQL đang chạy trước khi start server
2. **Ports**: Kiểm tra các port 3306, 8888, 3000 không bị conflict
3. **JWT Token**: Lưu token sau khi đăng nhập để test các API protected
4. **VNPay**: Chỉ test được trên môi trường sandbox
5. **CORS**: Frontend và backend phải chạy trên cùng domain hoặc cấu hình CORS đúng

## 📞 Support

Nếu gặp vấn đề, kiểm tra:
1. Logs của từng service
2. Kết nối database
3. Cấu hình ports và networks
4. JWT token validity
