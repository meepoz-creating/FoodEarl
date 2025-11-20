"""
Database models for the FoodHub application
"""
from datetime import datetime

from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash

db = SQLAlchemy()


class User(db.Model):
    """User model for authentication"""
    __tablename__ = "users"

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    username = db.Column(db.String(80), unique=True, nullable=False, index=True)
    email = db.Column(db.String(120), unique=True, nullable=False, index=True)
    password_hash = db.Column(db.String(255), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)

    def set_password(self, password):
        """Hash and set password"""
        self.password_hash = generate_password_hash(password)

    def check_password(self, password):
        """Check if provided password matches the hash"""
        return check_password_hash(self.password_hash, password)

    def to_dict(self):
        """Convert user to dictionary format (without password)"""
        return {
            "id": str(self.id),
            "username": self.username,
            "email": self.email,
            "createdAt": self.created_at.isoformat() + "Z",
        }

    def __repr__(self):
        return f"<User {self.id}: {self.username}>"


class Order(db.Model):
    """Order model for storing food orders"""
    __tablename__ = "orders"

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(100), nullable=False)
    phone = db.Column(db.String(20), nullable=False)
    item = db.Column(db.String(100), nullable=False)
    qty = db.Column(db.Integer, nullable=False)
    address = db.Column(db.Text, nullable=False)
    status = db.Column(db.String(20), default="pending", nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)

    def to_dict(self):
        """Convert order to dictionary format"""
        return {
            "id": str(self.id),
            "name": self.name,
            "email": self.email,
            "phone": self.phone,
            "item": self.item,
            "qty": self.qty,
            "address": self.address,
            "status": self.status,
            "createdAt": self.created_at.isoformat() + "Z",
        }

    def __repr__(self):
        return f"<Order {self.id}: {self.name} - {self.item}>"

