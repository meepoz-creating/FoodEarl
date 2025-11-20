-- Sample SQL Queries for FoodHub Database
-- These queries can be run directly in SQLite or through a database browser

-- ============================================
-- BASIC QUERIES
-- ============================================

-- Get all orders (newest first)
SELECT * FROM orders ORDER BY created_at DESC;

-- Get all orders (oldest first)
SELECT * FROM orders ORDER BY created_at ASC;

-- Get total number of orders
SELECT COUNT(*) as total_orders FROM orders;

-- ============================================
-- FILTERING QUERIES
-- ============================================

-- Get pending orders
SELECT * FROM orders WHERE status = 'pending' ORDER BY created_at DESC;

-- Get confirmed orders
SELECT * FROM orders WHERE status = 'confirmed' ORDER BY created_at DESC;

-- Get delivered orders
SELECT * FROM orders WHERE status = 'delivered' ORDER BY created_at DESC;

-- Get orders by customer email
SELECT * FROM orders WHERE email = 'customer@example.com' ORDER BY created_at DESC;

-- Get orders by customer name (case-insensitive)
SELECT * FROM orders WHERE LOWER(name) LIKE LOWER('%john%') ORDER BY created_at DESC;

-- Get orders for a specific item
SELECT * FROM orders WHERE item = 'Pizza' ORDER BY created_at DESC;

-- ============================================
-- STATISTICS QUERIES
-- ============================================

-- Count orders by status
SELECT status, COUNT(*) as count FROM orders GROUP BY status;

-- Get total quantity ordered
SELECT SUM(qty) as total_quantity FROM orders;

-- Get average quantity per order
SELECT AVG(qty) as avg_quantity FROM orders;

-- Get most ordered items
SELECT item, SUM(qty) as total_ordered, COUNT(*) as order_count 
FROM orders 
GROUP BY item 
ORDER BY total_ordered DESC;

-- Get top customers by order count
SELECT name, email, COUNT(*) as order_count, SUM(qty) as total_items 
FROM orders 
GROUP BY email, name 
ORDER BY order_count DESC 
LIMIT 10;

-- ============================================
-- DATE/TIME QUERIES
-- ============================================

-- Get orders from last 24 hours
SELECT * FROM orders 
WHERE created_at >= datetime('now', '-1 day') 
ORDER BY created_at DESC;

-- Get orders from last 7 days
SELECT * FROM orders 
WHERE created_at >= datetime('now', '-7 days') 
ORDER BY created_at DESC;

-- Get orders from last 30 days
SELECT * FROM orders 
WHERE created_at >= datetime('now', '-30 days') 
ORDER BY created_at DESC;

-- Get orders by date (today)
SELECT * FROM orders 
WHERE DATE(created_at) = DATE('now') 
ORDER BY created_at DESC;

-- Get orders by date range
SELECT * FROM orders 
WHERE created_at BETWEEN '2024-01-01' AND '2024-12-31' 
ORDER BY created_at DESC;

-- ============================================
-- UPDATE QUERIES
-- ============================================

-- Update order status to confirmed
UPDATE orders SET status = 'confirmed' WHERE id = 1;

-- Update order status to delivered
UPDATE orders SET status = 'delivered' WHERE id = 1;

-- Update order quantity
UPDATE orders SET qty = 5 WHERE id = 1;

-- Update order address
UPDATE orders SET address = 'New Address 123' WHERE id = 1;

-- ============================================
-- DELETE QUERIES (Use with caution!)
-- ============================================

-- Delete a specific order
-- DELETE FROM orders WHERE id = 1;

-- Delete all delivered orders
-- DELETE FROM orders WHERE status = 'delivered';

-- Delete all orders (reset database)
-- DELETE FROM orders;

-- ============================================
-- ADVANCED QUERIES
-- ============================================

-- Get orders with total value (assuming price calculation)
SELECT 
    id,
    name,
    item,
    qty,
    status,
    created_at,
    (qty * 10) as estimated_total  -- Replace 10 with actual price
FROM orders 
ORDER BY created_at DESC;

-- Get pending orders older than 1 hour
SELECT * FROM orders 
WHERE status = 'pending' 
AND created_at < datetime('now', '-1 hour') 
ORDER BY created_at ASC;

-- Get customer order history with details
SELECT 
    name,
    email,
    item,
    qty,
    status,
    created_at
FROM orders 
WHERE email = 'customer@example.com' 
ORDER BY created_at DESC;

-- Get order statistics by day
SELECT 
    DATE(created_at) as order_date,
    COUNT(*) as orders_count,
    SUM(qty) as total_items,
    SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pending_count,
    SUM(CASE WHEN status = 'confirmed' THEN 1 ELSE 0 END) as confirmed_count,
    SUM(CASE WHEN status = 'delivered' THEN 1 ELSE 0 END) as delivered_count
FROM orders 
GROUP BY DATE(created_at) 
ORDER BY order_date DESC;

