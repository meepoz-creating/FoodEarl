"""
View all orders in the database
Run this script to see all orders stored in the database
"""
from app import create_app
from models import db, Order

def view_orders():
    """Display all orders from the database"""
    app = create_app()
    
    with app.app_context():
        orders = Order.query.order_by(Order.created_at.desc()).all()
        
        if not orders:
            print("No orders found in the database.")
            return
        
        print(f"\n{'='*70}")
        print(f"  FOOD ORDERS DATABASE - Total Orders: {len(orders)}")
        print(f"{'='*70}\n")
        
        for order in orders:
            print(f"Order ID: #{order.id}")
            print(f"  Customer: {order.name}")
            print(f"  Email: {order.email}")
            print(f"  Phone: {order.phone}")
            print(f"  Item: {order.item}")
            print(f"  Quantity: {order.qty}")
            print(f"  Address: {order.address}")
            print(f"  Status: {order.status}")
            print(f"  Created: {order.created_at.strftime('%Y-%m-%d %H:%M:%S')}")
            print("-" * 70)
        
        print(f"\nTotal Orders: {len(orders)}")
        print(f"Pending: {Order.query.filter_by(status='pending').count()}")
        print(f"Confirmed: {Order.query.filter_by(status='confirmed').count()}")
        print(f"Delivered: {Order.query.filter_by(status='delivered').count()}\n")

if __name__ == "__main__":
    view_orders()
