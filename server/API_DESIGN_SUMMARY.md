# RESTful API Design Summary - VBank System

## Tổng quan
Đã thiết kế lại toàn bộ backend API theo chuẩn RESTful với prefix `/api/v1` cho tất cả các endpoints.

## Cấu trúc API

### 1. User Management API (`/api/v1/users`)
- `GET /api/v1/users` - Lấy danh sách users (có phân trang, chỉ admin)
- `GET /api/v1/users/{id}` - Lấy thông tin user theo ID
- `POST /api/v1/users` - Tạo user mới
- `PUT /api/v1/users/{id}` - Cập nhật user
- `DELETE /api/v1/users/{id}` - Xóa user (chỉ admin)
- `GET /api/v1/users/search` - Tìm kiếm users (chỉ admin)
- `POST /api/v1/users/generate` - Tạo users test (chỉ admin)
- `GET /api/v1/users/statistics/registration-by-day` - Thống kê đăng ký theo ngày (chỉ admin)
- `GET /api/v1/users/username/{username}/fullname` - Lấy tên đầy đủ theo username
- `GET /api/v1/users/username/{username}` - Lấy thông tin user theo username
- `PUT /api/v1/users/username/{username}/password` - Đổi mật khẩu
- `GET /api/v1/users/username/{username}/email` - Lấy email cho quên mật khẩu
- `PATCH /api/v1/users/{id}/status` - Cập nhật trạng thái user (chỉ admin)

### 2. Account Management API (`/api/v1/accounts`)
- `GET /api/v1/accounts/{id}` - Lấy thông tin tài khoản theo ID
- `POST /api/v1/accounts` - Tạo tài khoản mới
- `POST /api/v1/accounts/transfer` - Chuyển tiền giữa các tài khoản
- `GET /api/v1/accounts/account-number/{accountNumber}` - Lấy thông tin tài khoản theo số tài khoản
- `GET /api/v1/accounts/account-number/{accountNumber}/user-name` - Lấy tên chủ tài khoản

### 3. Authentication API (`/api/v1/auth`)
- `POST /api/v1/auth/token` - Đăng nhập và lấy token
- `POST /api/v1/auth/introspect` - Kiểm tra token
- `POST /api/v1/auth/logout` - Đăng xuất

### 4. Transaction Management API (`/api/v1/transactions`)
- `GET /api/v1/transactions` - Lấy danh sách giao dịch (có phân trang, chỉ admin)
- `GET /api/v1/transactions/stats` - Thống kê giao dịch theo ngày và số tài khoản
- `GET /api/v1/transactions/summary` - Tổng kết giao dịch theo ngân hàng
- `GET /api/v1/transactions/monthly-summary` - Tổng kết giao dịch theo tháng

### 5. Loan Management API (`/api/v1/loans`)
- `GET /api/v1/loans` - Lấy danh sách khoản vay
- `POST /api/v1/loans` - Tạo khoản vay mới

### 6. Fast Loan API (`/api/v1/fast-loans`)
- `POST /api/v1/fast-loans` - Tạo khoản vay nhanh

### 7. Loan Offer API (`/api/v1/loan-offers`)
- `GET /api/v1/loan-offers` - Lấy danh sách gói vay
- `POST /api/v1/loan-offers` - Tạo gói vay mới
- `GET /api/v1/loan-offers/{id}` - Lấy thông tin gói vay theo ID
- `PUT /api/v1/loan-offers/{id}` - Cập nhật gói vay
- `DELETE /api/v1/loan-offers/{id}` - Xóa gói vay

### 8. Payment API (`/api/v1/payments`)
- `GET /api/v1/payments/vn-pay` - Tạo thanh toán VNPay
- `GET /api/v1/payments/vn-pay-callback` - Xử lý callback từ VNPay

## Nguyên tắc thiết kế

### 1. RESTful Principles
- Sử dụng HTTP methods đúng mục đích (GET, POST, PUT, DELETE, PATCH)
- URLs có cấu trúc rõ ràng và có ý nghĩa
- Sử dụng path parameters cho resource identification
- Sử dụng query parameters cho filtering và pagination

### 2. Response Format
Tất cả API đều sử dụng format response thống nhất:
```json
{
  "code": 200,
  "message": "Success message",
  "result": { ... }
}
```

### 3. Error Handling
- 400 Bad Request: Dữ liệu đầu vào không hợp lệ
- 401 Unauthorized: Chưa đăng nhập
- 403 Forbidden: Không có quyền truy cập
- 404 Not Found: Không tìm thấy resource
- 500 Internal Server Error: Lỗi server

### 4. Security
- Sử dụng JWT token cho authentication
- Phân quyền với @PreAuthorize
- Validation dữ liệu đầu vào với @Valid

### 5. Pagination
- Sử dụng Pageable cho các API trả về danh sách
- Parameters: page (default: 0), size (default: 10), sort

## Cải tiến so với thiết kế cũ

1. **URL Structure**: Thay đổi từ các endpoint rời rạc sang cấu trúc RESTful có tổ chức
2. **HTTP Methods**: Sử dụng đúng HTTP methods thay vì chỉ dùng GET/POST
3. **Response Format**: Chuẩn hóa response format cho tất cả API
4. **Error Handling**: Cải thiện xử lý lỗi với status codes phù hợp
5. **Documentation**: Thêm JavaDoc cho tất cả endpoints
6. **Consistency**: Đảm bảo tính nhất quán trong naming và structure

## Lợi ích

1. **Dễ sử dụng**: API có cấu trúc rõ ràng, dễ hiểu và sử dụng
2. **Scalable**: Dễ dàng mở rộng và thêm tính năng mới
3. **Maintainable**: Code dễ bảo trì và debug
4. **Standard**: Tuân thủ các chuẩn RESTful API
5. **Developer-friendly**: Có documentation đầy đủ và response format thống nhất
