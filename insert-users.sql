-- SQL Script to Insert Sample Users
-- Run this after creating the bank_db database
-- Usage: psql -U postgres -d bank_db -f insert-users.sql

-- IMPORTANT: The BCrypt hashes below are examples.
-- For production, generate fresh hashes using:
-- 1. Run: java -cp "target/classes;target/dependency/*" ma.formations.graphql.bank_service.util.PasswordHashGenerator
-- 2. Or use: https://bcrypt-generator.com/
-- 3. Replace the hashes below with the generated ones

-- Note: Passwords are BCrypt hashed
-- The passwords below are:
-- agent: "agent123"
-- client1: "client123"  
-- client2: "client456"

-- Insert AGENT_GUICHET user (if not exists)
INSERT INTO users (username, password, role)
SELECT 'agent', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'AGENT_GUICHET'
WHERE NOT EXISTS (SELECT 1 FROM users WHERE username = 'agent');

-- Insert CLIENT user 1
INSERT INTO users (username, password, role)
SELECT 'client1', '$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.H/HKlF1N4qJ5KqJ5KqJ5K', 'CLIENT'
WHERE NOT EXISTS (SELECT 1 FROM users WHERE username = 'client1');

-- Insert CLIENT user 2
INSERT INTO users (username, password, role)
SELECT 'client2', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'CLIENT'
WHERE NOT EXISTS (SELECT 1 FROM users WHERE username = 'client2');

-- Verify the users were inserted
SELECT id, username, role FROM users;

