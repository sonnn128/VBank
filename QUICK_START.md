# 🚀 VBank - Quick Start Guide

## ⚡ Khởi động nhanh (Windows)

### Cách 1: Tự động (Khuyến nghị)
```powershell
# Chạy script khởi động tự động
.\start-dev.ps1
```

### Cách 2: Thủ công
```powershell
# 1. Khởi động MySQL
docker-compose -f compose.dev.yml up -d

# 2. Chạy Spring Boot Server
cd server
mvn spring-boot:run

# 3. Chạy React Client (Terminal mới)
cd client
npm install
npm run dev
```

## 🧪 Test API
```powershell
# Chạy test tự động
.\test-api.ps1
```

## 🌐 Truy cập ứng dụng

| Service | URL | Mô tả |
|---------|-----|-------|
| **API Server** | http://localhost:8888 | Spring Boot API |
| **API Docs** | http://localhost:8888/swagger-ui.html | Swagger UI |
| **Frontend** | http://localhost:3000 | React Client |
| **Database** | localhost:3306 | MySQL |

## 🔑 Thông tin đăng nhập

- **Username**: `admin`
- **Password**: `admin`

## 📁 Cấu trúc project

```
VBank/
├── server/                 # Spring Boot Backend
├── client/                 # React Frontend  
├── compose.dev.yml         # Docker Compose cho dev
├── docker-compose.yml      # Docker Compose cho production
├── init.sql               # Database initialization
├── start-dev.ps1          # Script khởi động dev
├── test-api.ps1           # Script test API
└── TESTING_GUIDE.md       # Hướng dẫn test chi tiết
```

## 🛠️ Troubleshooting

### Port đã được sử dụng
```powershell
# Kiểm tra port đang sử dụng
netstat -ano | findstr :8888
netstat -ano | findstr :3000
netstat -ano | findstr :3306

# Dừng process sử dụng port
taskkill /PID <PID> /F
```

### Database connection error
```powershell
# Reset database
docker-compose -f compose.dev.yml down -v
docker-compose -f compose.dev.yml up -d
```

### Maven build error
```powershell
# Clean và rebuild
cd server
mvn clean install -DskipTests=true
```

## 📚 Tài liệu chi tiết

- [TESTING_GUIDE.md](./TESTING_GUIDE.md) - Hướng dẫn test chi tiết
- [API Documentation](http://localhost:8888/swagger-ui.html) - Swagger UI

## 🆘 Hỗ trợ

Nếu gặp vấn đề:
1. Kiểm tra logs của từng service
2. Đảm bảo Docker đang chạy
3. Kiểm tra ports không bị conflict
4. Xem [TESTING_GUIDE.md](./TESTING_GUIDE.md) để biết thêm chi tiết

