import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../styles/CartSidebar.css';

function CartSidebar() {
  const {
    isCartOpen,
    toggleCart,
    cart,
    updateQuantity,
    removeFromCart,
    getTotalPrice
  } = useCart();

  const formatPrice = (price) => {
    const value = typeof price === 'number'
      ? price
      : parseFloat(String(price).replace(/[^0-9.-]+/g, ''));
    return Number.isNaN(value) ? '0.00' : value.toFixed(2);
  };

  return (
    <div className={`cart-sidebar${isCartOpen ? ' open' : ''}`}>
      <div className="cart-header">
        <h2>Your Cart</h2>
        <button type="button" onClick={toggleCart} className="close-btn">✕</button>
      </div>
      <div className="cart-items">
        {cart.length === 0 ? (
          <p className="empty-cart">Your cart is empty</p>
        ) : (
          cart.map(item => (
            <div key={item.id} className="cart-item">
              <img
                src={item.image || item.imageUrl}
                alt={item.name}
                className="cart-item-image"
                loading="lazy"
              />
              <div className="cart-item-details">
                <h4 className="cart-item-name">{item.name}</h4>
                <p className="cart-item-price">${formatPrice(item.price)}</p>
              </div>
              <div className="cart-item-quantity">
                <button
                type="button"
                className="quantity-btn"
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
              >
                -
              </button>
              <span className="quantity-display">{item.quantity}</span>
              <button
                type="button"
                className="quantity-btn"
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
              >
                +
              </button>
              </div>
              <button
                type="button"
                className="remove-btn"
                onClick={() => removeFromCart(item.id)}
                aria-label="Remove item"
              >
                ✕
              </button>
            </div>
          ))
        )}
      </div>
      {cart.length > 0 && (
        <div className="cart-footer">
          <div className="cart-total">
            <span>Total:</span>
            <span>${getTotalPrice().toFixed(2)}</span>
          </div>
          <Link to="/checkout" className="checkout-sidebar-btn" onClick={toggleCart}>
            View / Checkout
          </Link>
        </div>
      )}
    </div>
  );
}

export default CartSidebar;
