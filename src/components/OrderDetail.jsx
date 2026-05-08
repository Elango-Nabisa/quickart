import React from 'react';
import { Link, useParams } from 'react-router-dom';
import '../styles/OrderHistory.css';
import { useCart } from '../context/CartContext';

function OrderDetail() {
  const { id } = useParams();
  const { orders } = useCart();
  const order = orders.find((orderItem) => String(orderItem.id) === String(id));

  const formatPrice = (price) => {
    const value = typeof price === 'number'
      ? price
      : parseFloat(String(price).replace(/[^0-9.-]+/g, ''));
    return Number.isNaN(value) ? 0 : value;
  };

  if (!order) {
    return (
      <div className="orders-page">
        <div className="orders-header">
          <div>
            <h1>Order not found</h1>
            <p>We couldn’t find an order with that ID.</p>
          </div>
          <Link to="/orders" className="orders-home-link">Back to orders</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <div className="orders-header">
        <div>
          <h1>Order #{order.id}</h1>
          <p>{new Date(order.createdAt).toLocaleString()}</p>
        </div>
        <Link to="/orders" className="orders-home-link">Back to orders</Link>
      </div>

      <div className="order-card">
        <div className="order-card-top">
          <div>
            <h2>Order summary</h2>
            <p>{order.items.length} item{order.items.length === 1 ? '' : 's'}</p>
          </div>
          <span className="order-total">${formatPrice(order.total).toFixed(2)}</span>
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
          <span>Email</span>
          <strong>{order.shipping.email || 'N/A'}</strong>
        </div>
        <div className="order-details-row">
          <span>Shipping address</span>
          <strong style={{ whiteSpace: 'pre-wrap' }}>{order.shipping.address || 'N/A'}</strong>
        </div>
        <div className="order-details-row">
          <span>Payment</span>
          <strong>{order.paymentMethod === 'card' ? 'Card' : 'PayPal'}</strong>
        </div>

        <div className="order-items">
          <h3>Products</h3>
          {order.items.map((item) => (
            <div key={item.id} className="order-item">
              <span>{item.quantity}x {item.name}</span>
              <strong>${(formatPrice(item.price) * item.quantity).toFixed(2)}</strong>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default OrderDetail;
