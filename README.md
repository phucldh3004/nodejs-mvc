# Node.js MySQL Backend với MVC Pattern

Backend API được xây dựng với Node.js, Express và MySQL theo mô hình MVC (Model-View-Controller).

## 🚀 Tính năng

- ✅ Cấu trúc MVC rõ ràng và dễ mở rộng
- ✅ RESTful API với CRUD operations
- ✅ MySQL database integration
- ✅ Error handling middleware
- ✅ Request validation
- ✅ Environment configuration với dotenv

## 📋 Yêu cầu

- Node.js >= 14.x
- MySQL >= 5.7
- npm hoặc yarn

## 🔧 Cài đặt

1. Clone repository:
```bash
git clone <repository-url>
cd nodejs-sql
```

2. Cài đặt dependencies:
```bash
npm install
```

3. Tạo file `.env`:
```bash
cp .env.example .env
```

4. Cấu hình database trong file `.env`:
```env
DB_HOST=localhost
DB_PORT=3307
DB_USER=root
DB_PASSWORD=123456
DB_NAME=mydb
```

5. Tạo database và tables (ví dụ):
```sql
CREATE DATABASE mydb;
USE mydb;

CREATE TABLE Users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE Products (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🏃 Chạy ứng dụng

### Development mode (với nodemon):
```bash
npm run dev
```

### Production mode:
```bash
npm start
```

Server sẽ chạy tại: `http://localhost:8888`

## 📚 API Documentation

### Users API

#### Lấy tất cả users
```http
GET /api/users
```

#### Lấy user theo ID
```http
GET /api/users/:id
```

#### Tạo user mới
```http
POST /api/users
Content-Type: application/json

{
  "name": "Nguyen Van A",
  "email": "nguyenvana@example.com"
}
```

#### Cập nhật user
```http
PUT /api/users/:id
Content-Type: application/json

{
  "name": "Nguyen Van B",
  "email": "nguyenvanb@example.com"
}
```

#### Xóa user
```http
DELETE /api/users/:id
```

### Products API

#### Lấy tất cả products
```http
GET /api/products
```

#### Lấy product theo ID
```http
GET /api/products/:id
```

#### Tìm kiếm products
```http
GET /api/products/search?name=laptop
```

#### Tạo product mới
```http
POST /api/products
Content-Type: application/json

{
  "name": "Laptop Dell",
  "price": 15000000,
  "description": "Laptop Dell XPS 13"
}
```

#### Cập nhật product
```http
PUT /api/products/:id
Content-Type: application/json

{
  "name": "Laptop Dell Updated",
  "price": 16000000
}
```

#### Xóa product
```http
DELETE /api/products/:id
```

## 📁 Cấu trúc project

```
nodejs-sql/
├── config/              # Cấu hình ứng dụng
│   └── viewEngine.js
├── routes/              # Định nghĩa routes
│   ├── web.js
│   ├── userRoutes.js
│   └── productRoutes.js
├── src/
│   ├── config/          # Database config
│   │   └── database.js
│   ├── models/          # MODEL - Database layer
│   │   ├── index.js
│   │   ├── userModel.js
│   │   └── productModel.js
│   ├── controllers/     # CONTROLLER - Business logic
│   │   ├── index.js
│   │   ├── userController.js
│   │   └── productController.js
│   ├── services/        # Business logic phức tạp
│   │   └── userService.js
│   └── middleware/      # Middleware functions
│       ├── errorHandler.js
│       └── validator.js
├── views/               # VIEW layer (templates)
├── public/              # Static files
├── server.js            # Entry point
├── package.json
├── .env.example
└── README.md
```

Xem chi tiết về cấu trúc MVC trong file [MVC_STRUCTURE.md](./MVC_STRUCTURE.md)

## 🔑 Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message",
  "error": "Error details"
}
```

## 🛠️ Technologies

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MySQL2** - MySQL client
- **dotenv** - Environment variables
- **Nodemon** - Development auto-reload

## 📝 TODO

- [ ] Thêm authentication (JWT)
- [ ] Thêm authorization (role-based)
- [ ] Thêm pagination cho list APIs
- [ ] Thêm logging system
- [ ] Thêm unit tests
- [ ] Thêm API documentation (Swagger)

## 👥 Mở rộng

Để thêm resource mới (ví dụ: Orders), làm theo các bước:

1. Tạo model: `src/models/orderModel.js`
2. Tạo controller: `src/controllers/orderController.js`
3. Tạo routes: `routes/orderRoutes.js`
4. Import và sử dụng trong `routes/web.js`

## 📄 License

MIT

## 👨‍💻 Author

Your Name

# nodejs-mvc
