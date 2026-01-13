-- Database: mydb
-- Create database and tables for Node.js MySQL API

-- Create database
CREATE DATABASE IF NOT EXISTS mydb;
USE mydb;

-- Users table
CREATE TABLE IF NOT EXISTS Users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20),
  address TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Products table
CREATE TABLE IF NOT EXISTS Products (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  description TEXT,
  stock INT DEFAULT 0,
  category VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert sample data for Users
INSERT INTO Users (name, email, phone, address) VALUES
('Nguyen Van A', 'nguyenvana@example.com', '0123456789', 'Ha Noi'),
('Tran Thi B', 'tranthib@example.com', '0987654321', 'Ho Chi Minh'),
('Le Van C', 'levanc@example.com', '0369852147', 'Da Nang');

-- Insert sample data for Products
INSERT INTO Products (name, price, description, stock, category) VALUES
('Laptop Dell XPS 13', 25000000, 'Laptop cao cấp với CPU Intel Core i7', 10, 'Electronics'),
('iPhone 15 Pro', 30000000, 'Điện thoại thông minh mới nhất của Apple', 15, 'Electronics'),
('Samsung Smart TV 55 inch', 15000000, 'TV thông minh màn hình lớn', 5, 'Electronics'),
('Nike Air Max', 3500000, 'Giày thể thao cao cấp', 20, 'Fashion'),
('Adidas Ultraboost', 4200000, 'Giày chạy bộ chuyên nghiệp', 12, 'Fashion');

-- View all data
SELECT * FROM Users;
SELECT * FROM Products;

