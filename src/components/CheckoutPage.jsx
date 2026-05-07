import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/CheckoutPage.css';
import { useCart } from '../context/CartContext';

function CheckoutPage() {
  const navigate = useNavigate();
  const { cart, getTotalPrice, clearCart, addOrder } = useCart();
  const [step, setStep] = useState(1);
  const [status, setStatus] = useState('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    paymentMethod: 'card',
  });

  const orderTotal = useMemo(() => getTotalPrice(), [getTotalPrice, cart]);
  const itemCount = useMemo(() => cart.reduce((count, item) => count + item.quantity, 0), [cart]);
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim());
  const canContinue =
    step !== 1 ||
    (formData.name.trim() && emailValid && formData.address.trim());

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleNextStep = () => {
    if (!canContinue) return;
    setStep((current) => Math.min(3, current + 1));
  };

  const handleBackStep = () => {
    setStep((current) => Math.max(1, current - 1));
  };

  const handleConfirmOrder = () => {
    setStatus('processing');

    const order = {
      id: Date.now(),
      createdAt: new Date().toISOString(),
      status: 'completed',
      items: cart,
      total: orderTotal,
      shipping: {
        name: formData.name.trim() || 'Guest',
        email: formData.email.trim(),
        address: formData.address.trim(),
      },
      paymentMethod: formData.paymentMethod,
    };

    window.setTimeout(() => {
      addOrder(order);
      clearCart();
      setStatus('success');
      setStep(1);
      navigate(`/orders/${order.id}`);
    }, 1400);
  };

  return (
    <div className="checkout-page">
      <div className="checkout-page-header">
        <Link to="/cart" className="checkout-back-link">
          ← Back to cart
        </Link>
        <div>
          <h1>Checkout</h1>
          <p className="checkout-subtitle">Complete your order in three easy steps.</p>
        </div>
      </div>

      {cart.length === 0 ? (
        <div className="checkout-empty">
          {status === 'success' ? (
            <>
              <h2>Order Confirmed</h2>
              <p>Your order is complete. Thanks for shopping with QuickKart!</p>
              <Link to="/orders" className="checkout-button">
                View Order History
              </Link>
            </>
          ) : (
            <>
              <h2>Your cart is empty</h2>
              <p>Please add items to your cart before checking out.</p>
            </>
          )}
          <Link to="/" className="checkout-button">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="checkout-layout">
          <div className="checkout-form-panel">
            <div className="checkout-step-indicator">Step {step} of 3</div>
            <div className="checkout-form-card">
              {step === 1 && (
                <div className="checkout-section">
                  <h2>Shipping information</h2>
                  <label>
                    Full name
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleFieldChange}
                      placeholder="Jane Doe"
                    />
                  </label>
                  <label>
                    Email address
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleFieldChange}
                      placeholder="jane@example.com"
                    />
                  </label>
                  <label>
                    Shipping address
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleFieldChange}
                      placeholder="123 Market St, Springfield"
                      rows="4"
                    />
                  </label>
                </div>
              )}

              {step === 2 && (
                <div className="checkout-section">
                  <h2>Payment method</h2>
                  <label className="payment-option">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={formData.paymentMethod === 'card'}
                      onChange={handleFieldChange}
                    />
                    <span>Credit / Debit Card</span>
                  </label>
                  <label className="payment-option">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="paypal"
                      checked={formData.paymentMethod === 'paypal'}
                      onChange={handleFieldChange}
                    />
                    <span>PayPal</span>
                  </label>
                  <p className="checkout-note">This is a demo checkout flow; no actual payment is processed.</p>
                </div>
              )}

              {step === 3 && (
                <div className="checkout-section">
                  <h2>Review your order</h2>
                  <div className="review-row">
                    <span>Recipient</span>
                    <strong>{formData.name || 'Not provided'}</strong>
                  </div>
                  <div className="review-row">
                    <span>Email</span>
                    <strong>{formData.email || 'Not provided'}</strong>
                  </div>
                  <div className="review-row">
                    <span>Shipping address</span>
                    <strong>{formData.address || 'Not provided'}</strong>
                  </div>
                  <div className="review-row">
                    <span>Payment</span>
                    <strong>{formData.paymentMethod === 'card' ? 'Card' : 'PayPal'}</strong>
                  </div>
                  <div className="review-row">
                    <span>Items</span>
                    <strong>{itemCount} product{itemCount === 1 ? '' : 's'}</strong>
                  </div>
                  <div className="review-row review-total">
                    <span>Order total</span>
                    <strong>${orderTotal.toFixed(2)}</strong>
                  </div>
                </div>
              )}
            </div>

            <div className="checkout-actions">
              <button
                type="button"
                className="checkout-secondary-btn"
                onClick={handleBackStep}
                disabled={step === 1 || status === 'processing'}
              >
                Back
              </button>
              {step < 3 ? (
                <button
                  type="button"
                  className="checkout-button"
                  onClick={handleNextStep}
                  disabled={!canContinue}
                >
                  Continue
                </button>
              ) : (
                <button
                  type="button"
                  className="checkout-button"
                  onClick={handleConfirmOrder}
                  disabled={status === 'processing'}
                >
                  {status === 'processing' ? 'Processing...' : 'Confirm order'}
                </button>
              )}
            </div>
          </div>

          <aside className="checkout-summary-panel">
            <h3>Order summary</h3>
            <p>{itemCount} {itemCount === 1 ? 'item' : 'items'}</p>
            <div className="summary-row">
              <span>Subtotal</span>
              <strong>${orderTotal.toFixed(2)}</strong>
            </div>
            <p className="summary-note">Shipping and taxes calculated at checkout.</p>
          </aside>
        </div>
      )}
    </div>
  );
}

export default CheckoutPage;
