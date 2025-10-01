-- Create database if not exists
CREATE DATABASE IF NOT EXISTS vbank CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Use the database
USE vbank;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    email VARCHAR(100),
    phone VARCHAR(20),
    dob DATE,
    role ENUM('USER', 'ADMIN') DEFAULT 'USER',
    is_disabled BOOLEAN DEFAULT FALSE,
    gender ENUM('MALE', 'FEMALE', 'OTHER'),
    address TEXT,
    loan_id BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_username (username),
    INDEX idx_email (email)
);

-- Create accounts table
CREATE TABLE IF NOT EXISTS accounts (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    account_number VARCHAR(20) UNIQUE NOT NULL,
    balance DECIMAL(15,2) DEFAULT 0.00,
    account_type ENUM('SAVINGS', 'CHECKING', 'BUSINESS') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_account_number (account_number)
);

-- Create loan_offers table
CREATE TABLE IF NOT EXISTS loan_offers (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    interest_rate DECIMAL(5,2) NOT NULL,
    max_amount DECIMAL(15,2) NOT NULL,
    term_months INT NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create loans table
CREATE TABLE IF NOT EXISTS loans (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    loan_offer_id BIGINT NOT NULL,
    amount DECIMAL(15,2) NOT NULL,
    interest_rate DECIMAL(5,2) NOT NULL,
    term_months INT NOT NULL,
    status ENUM('PENDING', 'APPROVED', 'REJECTED', 'PAID') DEFAULT 'PENDING',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (loan_offer_id) REFERENCES loan_offers(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_loan_offer_id (loan_offer_id)
);

-- Create transaction_details table
CREATE TABLE IF NOT EXISTS transaction_details (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    account_id BIGINT,
    amount DECIMAL(15,2) NOT NULL,
    transaction_type ENUM('INCOME', 'EXPENSE') NOT NULL,
    description TEXT,
    reference_number VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (account_id) REFERENCES accounts(id) ON DELETE SET NULL,
    INDEX idx_user_id (user_id),
    INDEX idx_account_id (account_id),
    INDEX idx_created_at (created_at)
);

-- Create fast_loans table
CREATE TABLE IF NOT EXISTS fast_loans (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    amount DECIMAL(15,2) NOT NULL,
    interest_rate DECIMAL(5,2) NOT NULL,
    term_days INT NOT NULL,
    status ENUM('PENDING', 'APPROVED', 'REJECTED', 'PAID') DEFAULT 'PENDING',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id)
);

-- Create invalidated_tokens table
CREATE TABLE IF NOT EXISTS invalidated_tokens (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    token_id VARCHAR(100) UNIQUE NOT NULL,
    expiry_time TIMESTAMP NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_token_id (token_id),
    INDEX idx_expiry_time (expiry_time)
);

-- Insert sample data
INSERT INTO users (username, password, first_name, last_name, email, phone, role, gender) VALUES
('admin', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVEFDi', 'Admin', 'User', 'admin@vbank.com', '0123456789', 'ADMIN', 'MALE'),
('user1', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVEFDi', 'John', 'Doe', 'john@example.com', '0987654321', 'USER', 'MALE'),
('user2', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVEFDi', 'Jane', 'Smith', 'jane@example.com', '0123456788', 'USER', 'FEMALE');

-- Insert sample accounts
INSERT INTO accounts (user_id, account_number, balance, account_type) VALUES
(1, '12345678901234567890', 1000000.00, 'SAVINGS'),
(2, '12345678901234567891', 500000.00, 'CHECKING'),
(3, '12345678901234567892', 750000.00, 'SAVINGS');

-- Insert sample loan offers
INSERT INTO loan_offers (name, description, interest_rate, max_amount, term_months) VALUES
('Vay cá nhân', 'Gói vay cá nhân với lãi suất ưu đãi', 12.5, 100000000.00, 24),
('Vay mua nhà', 'Gói vay mua nhà với lãi suất thấp', 8.5, 5000000000.00, 240),
('Vay kinh doanh', 'Gói vay kinh doanh cho doanh nghiệp', 15.0, 2000000000.00, 60);

-- Insert sample transactions
INSERT INTO transaction_details (user_id, account_id, amount, transaction_type, description) VALUES
(1, 1, 1000000.00, 'INCOME', 'Tiền gửi ban đầu'),
(2, 2, 500000.00, 'INCOME', 'Tiền gửi ban đầu'),
(3, 3, 750000.00, 'INCOME', 'Tiền gửi ban đầu'),
(1, 1, 100000.00, 'EXPENSE', 'Chuyển tiền'),
(2, 2, 50000.00, 'EXPENSE', 'Rút tiền ATM');
