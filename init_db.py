"""
Database initialization script
Run this script to create the database and tables
"""
import sys
from app import create_app
from models import db, Order

def init_database():
    """Initialize the database and create tables"""
    try:
        app = create_app()
        
        with app.app_context():
            # Create all tables
            db.create_all()
            print("✓ Database tables created successfully!")
            print(f"✓ Database location: {app.config['SQLALCHEMY_DATABASE_URI']}")
            
            # Check if there are any existing orders
            order_count = Order.query.count()
            print(f"✓ Current orders in database: {order_count}")
            
            print("\nDatabase is ready to use!")
            return True
    except Exception as e:
        print(f"✗ Error initializing database: {e}", file=sys.stderr)
        return False

if __name__ == "__main__":
    success = init_database()
    sys.exit(0 if success else 1)
