# 🚀 Quick Start Guide - SQL Database Setup

## ✅ Step-by-Step Setup (3 Simple Steps)

### Step 1: Install Dependencies
```bash
py -m pip install -r requirements.txt
```

### Step 2: Initialize Database
```bash
py init_db.py
```

**Expected Output:**
```
✓ Database tables created successfully!
✓ Database location: sqlite:///C:\Users\PC\Music\Web.py\data\food_orders.db
✓ Current orders in database: 0

Database is ready to use!
```

### Step 3: Run Your Application
```bash
py app.py
```

Then open: `http://127.0.0.1:5000`

---

## 📊 What Happens When You Order?

1. **User fills out the order form** on the website
2. **Form submits** to `/api/orders` endpoint
3. **Order is saved** to SQL database (`data/food_orders.db`)
4. **Order ID is returned** to the user

---

## 🗄️ Database Location

- **File:** `data/food_orders.db`
- **Type:** SQLite (no server needed!)
- **Tables:** `orders`

---

## 👀 View Your Orders

### Option 1: Using Python Script
```bash
py view_orders.py
```

### Option 2: Using API
Visit: `http://127.0.0.1:5000/api/orders`

### Option 3: Using SQLite Browser
1. Download DB Browser for SQLite: https://sqlitebrowser.org/
2. Open `data/food_orders.db`
3. Browse the `orders` table

---

## 📋 Database Table Structure

| Column | Type | Description |
|--------|------|-------------|
| `id` | INTEGER | Auto-incrementing order ID |
| `name` | VARCHAR(100) | Customer name |
| `email` | VARCHAR(100) | Customer email |
| `phone` | VARCHAR(20) | Customer phone |
| `item` | VARCHAR(100) | Ordered item |
| `qty` | INTEGER | Quantity |
| `address` | TEXT | Delivery address |
| `created_at` | DATETIME | Order timestamp |
| `status` | VARCHAR(20) | Order status (pending/confirmed/delivered) |

---

## 🔧 Troubleshooting

**Problem:** "ModuleNotFoundError: No module named 'flask_sqlalchemy'"
**Solution:** Run `py -m pip install Flask-SQLAlchemy`

**Problem:** "Database is locked"
**Solution:** Close any DB browsers and restart your Flask app

**Problem:** Database file not created
**Solution:** Make sure the `data` folder exists and has write permissions

---

## 📚 More Information

See `DATABASE_SETUP.md` for detailed documentation including:
- MySQL/PostgreSQL setup
- Advanced queries
- Database management
- Production deployment

---

**That's it! Your database is ready to store orders! 🎉**
