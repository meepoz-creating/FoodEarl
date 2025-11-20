from __future__ import annotations

import sqlite3
from pathlib import Path

from flask import Flask, jsonify, render_template, request, send_from_directory, session, redirect, url_for

from models import db, Order, User
from sqlalchemy.exc import DatabaseError


BASE_DIR = Path(__file__).resolve().parent
TEMPLATES_DIR = BASE_DIR / "templates"
STATIC_DIR = BASE_DIR / "static"
DATA_DIR = BASE_DIR / "data"
DATA_DIR.mkdir(exist_ok=True)


def create_app() -> Flask:
    app = Flask(__name__, template_folder=str(TEMPLATES_DIR), static_folder=str(STATIC_DIR))
    app.config["TEMPLATES_AUTO_RELOAD"] = True
    
    # Secret key for sessions
    app.config["SECRET_KEY"] = "your-secret-key-change-this-in-production"
    
    # Database configuration
    database_path = DATA_DIR / "food_orders.db"
    app.config["SQLALCHEMY_DATABASE_URI"] = f"sqlite:///{database_path}"
    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
    
    # Initialize database
    db.init_app(app)
    
    # Create tables if they don't exist
    with app.app_context():
        try:
            db.create_all()
        except DatabaseError as exc:
            # Automatically recover from a corrupted SQLite file
            if isinstance(getattr(exc, "orig", None), sqlite3.DatabaseError):
                app.logger.warning("SQLite database file is corrupted. Recreating %s", database_path)
                db.engine.dispose()
                if database_path.exists():
                    database_path.unlink()
                db.create_all()
            else:
                raise

    @app.get("/")
    def index():
        return render_template("index.html")

    @app.get("/login")
    def login_page():
        """Display login page"""
        if session.get("user_id"):
            return redirect(url_for("index"))
        return render_template("login.html")

    @app.post("/api/login")
    def login():
        """Handle login request"""
        try:
            payload = request.get_json(force=True)
        except Exception:
            return jsonify({"ok": False, "error": "Invalid JSON"}), 400

        username_or_email = payload.get("username")
        password = payload.get("password")

        if not username_or_email or not password:
            return jsonify({"ok": False, "error": "Username/email and password are required"}), 400

        # Try to find user by username or email
        user = User.query.filter(
            (User.username == username_or_email) | (User.email == username_or_email)
        ).first()

        if user and user.check_password(password):
            session["user_id"] = user.id
            session["username"] = user.username
            return jsonify({"ok": True, "user": user.to_dict()})
        else:
            return jsonify({"ok": False, "error": "Invalid username/email or password"}), 401

    @app.get("/signup")
    def signup_page():
        """Display signup page"""
        if session.get("user_id"):
            return redirect(url_for("index"))
        return render_template("signup.html")

    @app.post("/api/signup")
    def signup():
        """Handle signup request"""
        try:
            payload = request.get_json(force=True)
        except Exception:
            return jsonify({"ok": False, "error": "Invalid JSON"}), 400

        username = payload.get("username")
        email = payload.get("email")
        password = payload.get("password")

        if not username or not email or not password:
            return jsonify({"ok": False, "error": "Username, email, and password are required"}), 400

        # Check if username or email already exists
        if User.query.filter_by(username=username).first():
            return jsonify({"ok": False, "error": "Username already taken"}), 400

        if User.query.filter_by(email=email).first():
            return jsonify({"ok": False, "error": "Email already registered"}), 400

        # Validate password length
        if len(password) < 6:
            return jsonify({"ok": False, "error": "Password must be at least 6 characters"}), 400

        try:
            # Create new user
            user = User(username=username, email=email)
            user.set_password(password)

            db.session.add(user)
            db.session.commit()

            # Log user in automatically after signup
            session["user_id"] = user.id
            session["username"] = user.username

            return jsonify({"ok": True, "user": user.to_dict()})
        except Exception as e:
            db.session.rollback()
            return jsonify({"ok": False, "error": str(e)}), 500

    @app.post("/api/logout")
    def logout():
        """Handle logout request"""
        session.clear()
        return jsonify({"ok": True})

    @app.get("/api/user")
    def get_current_user():
        """Get current logged-in user"""
        user_id = session.get("user_id")
        if not user_id:
            return jsonify({"ok": False, "error": "Not logged in"}), 401

        user = User.query.get(user_id)
        if not user:
            session.clear()
            return jsonify({"ok": False, "error": "User not found"}), 404

        return jsonify({"ok": True, "user": user.to_dict()})

    # Item price mapping
    ITEM_PRICES = {
        "Burger": 12.99,
        "Pizza": 14.99,
        "Sushi": 18.99,
        "Salad": 10.99,
    }

    @app.post("/api/orders")
    def create_order():
        try:
            payload = request.get_json(force=True)
        except Exception:
            return jsonify({"ok": False, "error": "Invalid JSON"}), 400

        required_fields = ["name", "email", "phone", "qty", "item", "address"]
        missing = [f for f in required_fields if not payload.get(f)]
        if missing:
            return jsonify({"ok": False, "error": f"Missing fields: {', '.join(missing)}"}), 400

        try:
            # Create new order in database
            order = Order(
                name=payload.get("name"),
                email=payload.get("email"),
                phone=payload.get("phone"),
                item=payload.get("item"),
                qty=int(payload.get("qty")),
                address=payload.get("address"),
                status="pending",
            )
            
            db.session.add(order)
            db.session.commit()
            
            # Return full order data including price
            order_dict = order.to_dict()
            order_dict["price"] = ITEM_PRICES.get(order.item, 0.00)
            
            return jsonify({"ok": True, "orderId": str(order.id), "order": order_dict})
        except Exception as e:
            db.session.rollback()
            return jsonify({"ok": False, "error": str(e)}), 500

    @app.get("/api/orders")
    def get_orders():
        try:
            # Get all orders from database, newest first
            orders = Order.query.order_by(Order.created_at.desc()).all()
            orders_data = []
            for order in orders:
                order_dict = order.to_dict()
                order_dict["price"] = ITEM_PRICES.get(order.item, 0.00)
                orders_data.append(order_dict)
            return jsonify({"ok": True, "orders": orders_data})
        except Exception as e:
            return jsonify({"ok": False, "error": str(e)}), 500

    @app.get("/api/orders/<order_id>")
    def get_order(order_id):
        try:
            # Convert order_id to integer for database query
            try:
                order_id_int = int(order_id)
            except ValueError:
                return jsonify({"ok": False, "error": "Invalid order ID"}), 400
            
            order = Order.query.get(order_id_int)
            if order is None:
                return jsonify({"ok": False, "error": "Order not found"}), 404
            
            order_dict = order.to_dict()
            order_dict["price"] = ITEM_PRICES.get(order.item, 0.00)
            return jsonify({"ok": True, "order": order_dict})
        except Exception as e:
            return jsonify({"ok": False, "error": str(e)}), 500

    @app.get("/receipt/<order_id>")
    def receipt_page(order_id):
        """Display receipt for a specific order"""
        try:
            order_id_int = int(order_id)
        except ValueError:
            return redirect(url_for("index"))
        
        order = Order.query.get(order_id_int)
        if order is None:
            return render_template("receipt.html", order=None)
        
        order_dict = order.to_dict()
        order_dict["price"] = ITEM_PRICES.get(order.item, 0.00)
        return render_template("receipt.html", order=order_dict)

    @app.get("/orders")
    def orders_page():
        """Display all orders (order history)"""
        orders = Order.query.order_by(Order.created_at.desc()).all()
        orders_data = []
        for order in orders:
            order_dict = order.to_dict()
            order_dict["price"] = ITEM_PRICES.get(order.item, 0.00)
            orders_data.append(order_dict)
        return render_template("orders.html", orders=orders_data)

    @app.get("/favicon.ico")
    def favicon():
        favicon_path = STATIC_DIR / "favicon.ico"
        if favicon_path.exists():
            return send_from_directory(str(STATIC_DIR), "favicon.ico", max_age=86400)
        return "", 204

    @app.get("/healthz")
    def healthz():
        return {"ok": True}

    return app


if __name__ == "__main__":
    app = create_app()
    app.run(host="127.0.0.1", port=5000, debug=True)


