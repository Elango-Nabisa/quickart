import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import '../styles/CartPage.css';
import { useCart } from '../context/CartContext';

function CartPage() {
  const { cart, updateQuantity, removeFromCart, getTotalPrice } = useCart();
  const orderTotal = useMemo(() => getTotalPrice(), [getTotalPrice, cart]);

  const formatPrice = (price) => {
    const value = typeof price === 'number'
      ? price
      : parseFloat(String(price).replace(/[^0-9.-]+/g, ''));
    return Number.isNaN(value) ? '0.00' : value.toFixed(2);
  };

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>
      {cart.length === 0 ? (
        <div className="empty-cart-page">
          <p>Your cart is empty</p>
          <Link to="/">Continue Shopping</Link>
        </div>
      ) : (
        <div className="cart-page-content">
          <div className="cart-items-list">
            {cart.map((item) => (
              <div key={item.id} className="cart-page-item">
                <img src={item.image || item.imageUrl} alt={item.name} loading="lazy" />
                <div>
                  <h4>{item.name}</h4>
                  <p>${formatPrice(item.price)}</p>
                  <div className="item-quantity-controls">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <button type="button" className="remove-item-btn" onClick={() => removeFromCart(item.id)}>
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="cart-summary">
            <div className="cart-total">
              <span>Total:</span>
              <span>${orderTotal.toFixed(2)}</span>
            </div>
            <Link to="/checkout" className="checkout-btn">
              Checkout
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartPage;
