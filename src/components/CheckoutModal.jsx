import React from 'react';

function CheckoutModal({
  step,
  formData,
  onChange,
  onNext,
  onBack,
  onClose,
  onConfirm,
  isProcessing,
  orderTotal,
  cartItems,
}) {
  const paymentLabel = formData.paymentMethod === 'card' ? 'Card payment' : 'PayPal';

  return (
    <div className="checkout-modal-overlay" role="dialog" aria-modal="true" aria-label="Checkout modal">
      <div className="checkout-modal">
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close checkout modal">
          ✕
        </button>

        <div className="checkout-modal-header">
          <h2>Checkout</h2>
          <p className="checkout-step-label">Step {step} of 3</p>
        </div>

        <div className="checkout-modal-body">
          {step === 1 && (
            <div className="checkout-section">
              <h3>Shipping details</h3>
              <label>
                Full name
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={onChange}
                  placeholder="Jane Doe"
                />
              </label>
              <label>
                Email address
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={onChange}
                  placeholder="jane@example.com"
                />
              </label>
              <label>
                Shipping address
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={onChange}
                  placeholder="123 Market St, Springfield"
                  rows="3"
                />
              </label>
            </div>
          )}

          {step === 2 && (
            <div className="checkout-section">
              <h3>Payment method</h3>
              <label className="payment-option">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="card"
                  checked={formData.paymentMethod === 'card'}
                  onChange={onChange}
                />
                <span>Credit / Debit Card</span>
              </label>
              <label className="payment-option">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="paypal"
                  checked={formData.paymentMethod === 'paypal'}
                  onChange={onChange}
                />
                <span>PayPal</span>
              </label>
              <p className="checkout-note">This is a demo checkout flow; no real payment is processed.</p>
            </div>
          )}

          {step === 3 && (
            <div className="checkout-section">
              <h3>Order review</h3>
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
                <strong>{paymentLabel}</strong>
              </div>
              <div className="review-row">
                <span>Items</span>
                <strong>{cartItems} product{cartItems === 1 ? '' : 's'}</strong>
              </div>
              <div className="review-row review-total">
                <span>Total</span>
                <strong>${orderTotal.toFixed(2)}</strong>
              </div>
            </div>
          )}
        </div>

        <div className="checkout-modal-actions">
          <button type="button" className="modal-secondary-btn" onClick={onBack} disabled={step === 1 || isProcessing}>
            Back
          </button>
          {step < 3 ? (
            <button type="button" className="modal-primary-btn" onClick={onNext}>
              Continue
            </button>
          ) : (
            <button type="button" className="modal-primary-btn" onClick={onConfirm} disabled={isProcessing}>
              {isProcessing ? 'Processing...' : 'Confirm Order'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default CheckoutModal;
