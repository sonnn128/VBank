# VBank - Digital Banking System

Ứng dụng ngân hàng số được xây dựng theo mô hình client-server với React (frontend) và Spring Boot (backend).

## Kiến trúc

- **Client**: React + Vite + Ant Design + Axios
- **Server**: Spring Boot RESTful API
- **Database**: MySQL 8.0
- **Containerization**: Docker + Docker Compose

## Cấu trúc thư mục

```
VBank/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services
│   │   ├── contexts/      # React contexts
│   │   └── utils/         # Utility functions
│   ├── Dockerfile
│   └── nginx.conf
├── server/                # Spring Boot backend
│   ├── src/main/java/
│   │   └── com/nnson128/bankservice/
│   │       ├── controller/    # REST controllers
│   │       ├── service/       # Business logic
│   │       ├── entity/        # JPA entities
│   │       ├── repository/    # Data access
│   │       └── configuration/ # Config classes
│   └── Dockerfile
├── compose.dev.yml        # Development services (MySQL, Redis)
├── docker-compose.yml     # Full application stack
├── init.sql              # Database initialization
└── README.md
```

## Tính năng

### Client (React)
- Đăng nhập/đăng xuất
- Dashboard tổng quan
- Quản lý tài khoản ngân hàng
- Chuyển tiền
- Xem gói vay và đăng ký vay
- Chi tiết giao dịch với bộ lọc

### Server (Spring Boot)
- RESTful API
- JWT Authentication
- CORS configuration
- MySQL integration
- Swagger documentation

## Cài đặt và chạy

### Yêu cầu
- Docker
- Docker Compose

### Chạy toàn bộ ứng dụng

```bash
# Clone repository
git clone <repository-url>
cd VBank

# Chạy toàn bộ ứng dụng
docker-compose up -d

# Xem logs
docker-compose logs -f
```

### Chạy chỉ services hỗ trợ (MySQL, Redis)

```bash
# Chạy chỉ database và cache
docker-compose -f compose.dev.yml up -d
```

### Truy cập ứng dụng

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8888
- **Swagger UI**: http://localhost:8888/swagger-ui.html
- **MySQL**: localhost:3306

### Tài khoản mặc định

- **Admin**: username: `admin`, password: `password`
- **User**: username: `user1`, password: `password`

## Development

### Chạy development mode

#### Backend (Spring Boot)
```bash
cd server
./mvnw spring-boot:run
```

#### Frontend (React)
```bash
cd client
npm install
npm run dev
```

### API Endpoints

#### Authentication
- `POST /auth/token` - Đăng nhập
- `POST /auth/logout` - Đăng xuất
- `POST /auth/introspect` - Xác thực token

#### Banking
- `GET /bank/getUser/{userId}` - Lấy thông tin tài khoản
- `POST /bank/create` - Tạo tài khoản mới
- `POST /bank/transfer` - Chuyển tiền

#### Loans
- `GET /loanOffers` - Lấy danh sách gói vay
- `POST /signupLoan` - Đăng ký vay

#### Transactions
- `GET /api/transaction-details/user/{userId}` - Lấy giao dịch của user

## Docker Commands

```bash
# Build images
docker-compose build

# Start services
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f [service-name]

# Rebuild and restart
docker-compose up -d --build

# Clean up
docker-compose down -v
```

## Cấu hình

### Environment Variables

#### Server
- `SPRING_DATASOURCE_URL`: Database URL
- `SPRING_DATASOURCE_USERNAME`: Database username
- `SPRING_DATASOURCE_PASSWORD`: Database password
- `JWT_SIGNER_KEY`: JWT signing key

#### Client
- `REACT_APP_API_URL`: Backend API URL (default: http://localhost:8888)

## Troubleshooting

### Common Issues

1. **Port conflicts**: Đảm bảo ports 3000, 8888, 3306 không bị sử dụng
2. **Database connection**: Kiểm tra MySQL container đã chạy chưa
3. **CORS errors**: Kiểm tra CORS configuration trong SecurityConfig
4. **Build errors**: Xóa node_modules và package-lock.json, chạy lại npm install

### Logs

```bash
# Xem logs của tất cả services
docker-compose logs

# Xem logs của service cụ thể
docker-compose logs server
docker-compose logs client
docker-compose logs mysql
```

## License

MIT License
