import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import '../styles/OrderHistory.css';
import { useCart } from '../context/CartContext';

function OrderHistory() {
  const { orders } = useCart();
  const totalOrders = orders.length;
  const totalRevenue = useMemo(
    () => orders.reduce((sum, order) => sum + order.total, 0),
    [orders]
  );

  return (
    <div className="orders-page">
      <div className="orders-header">
        <div>
          <h1>Order History</h1>
          <p>Review completed purchases, totals, and order details.</p>
        </div>
        <Link to="/" className="orders-home-link">Continue Shopping</Link>
      </div>

      <div className="orders-stats">
        <div className="orders-stat-card">
          <span>Total orders</span>
          <strong>{totalOrders}</strong>
        </div>
        <div className="orders-stat-card">
          <span>Total spent</span>
          <strong>${totalRevenue.toFixed(2)}</strong>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="orders-empty">
          <h2>No orders yet</h2>
          <p>Once you complete a checkout, your order will appear here.</p>
        </div>
      ) : (
        <div className="orders-list">
          {orders.slice().reverse().map((order) => (
            <article key={order.id} className="order-card">
              <div className="order-card-top">
                <div>
                  <h2>Order #{order.id}</h2>
                  <p>{new Date(order.createdAt).toLocaleString()}</p>
                </div>
                <span className="order-total">${order.total.toFixed(2)}</span>
              </div>
              <div className="order-details-row">
                <span>Status</span>
                <strong>{order.status}</strong>
              </div>
              <div className="order-details-row">
                <span>Shipping</span>
                <strong>{order.shipping.name}</strong>
              </div>
              <div className="order-details-row">
                <span>Payment</span>
                <strong>{order.paymentMethod === 'card' ? 'Card' : 'PayPal'}</strong>
              </div>
              <div className="order-items">
                <h3>Items</h3>
                {order.items.map(item => (
                  <div key={item.id} className="order-item">
                    <span>{item.quantity}x {item.name}</span>
                    <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                  </div>
                ))}
              </div>
              <Link to={`/orders/${order.id}`} className="order-detail-link">
                View order details
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default OrderHistory;
