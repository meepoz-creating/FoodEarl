-- FoodHub Database Schema
-- SQLite Database Schema for Orders

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    item VARCHAR(100) NOT NULL,
    qty INTEGER NOT NULL,
    address TEXT NOT NULL,
    status VARCHAR(20) DEFAULT 'pending' NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Create index on created_at for faster sorting
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at DESC);

-- Create index on status for filtering
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);

-- Create index on email for customer lookups
CREATE INDEX IF NOT EXISTS idx_orders_email ON orders(email);

-- Sample queries for reference:

-- Get all orders (newest first)
-- SELECT * FROM orders ORDER BY created_at DESC;

-- Get pending orders
-- SELECT * FROM orders WHERE status = 'pending';

-- Get orders by customer email
-- SELECT * FROM orders WHERE email = 'customer@example.com';

-- Update order status
-- UPDATE orders SET status = 'confirmed' WHERE id = 1;

-- Count orders by status
-- SELECT status, COUNT(*) as count FROM orders GROUP BY status;

-- Get orders from last 24 hours
-- SELECT * FROM orders WHERE created_at >= datetime('now', '-1 day');

