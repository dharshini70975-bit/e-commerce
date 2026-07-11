import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';

export default function CheckoutForm() {
  const { cart, placeOrder, setView } = useShop();

  // Stepper State
  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Review

  // Form Fields State
  const [shippingInfo, setShippingInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    zipCode: '',
    country: 'United States'
  });

  const [paymentInfo, setPaymentInfo] = useState({
    method: 'credit-card',
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });

  const [errors, setErrors] = useState({});

  // Calculations
  const subtotal = cart.reduce((total, item) => {
    const price = item.product.discountPrice || item.product.price;
    return total + (price * item.quantity);
  }, 0);
  const shipping = subtotal >= 150 ? 0 : 15.00;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleShippingChange = (e) => {
    setShippingInfo({ ...shippingInfo, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: null });
    }
  };

  const handlePaymentChange = (e) => {
    setPaymentInfo({ ...paymentInfo, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: null });
    }
  };

  const validateShipping = () => {
    const errs = {};
    if (!shippingInfo.firstName.trim()) errs.firstName = 'First name is required';
    if (!shippingInfo.lastName.trim()) errs.lastName = 'Last name is required';
    if (!shippingInfo.email.trim()) {
      errs.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(shippingInfo.email)) {
      errs.email = 'Invalid email address';
    }
    if (!shippingInfo.address.trim()) errs.address = 'Street address is required';
    if (!shippingInfo.city.trim()) errs.city = 'City is required';
    if (!shippingInfo.zipCode.trim()) errs.zipCode = 'ZIP / Postal code is required';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validatePayment = () => {
    const errs = {};
    if (paymentInfo.method === 'credit-card') {
      if (!paymentInfo.cardName.trim()) errs.cardName = 'Name on card is required';
      if (!paymentInfo.cardNumber.trim()) {
        errs.cardNumber = 'Card number is required';
      } else if (!/^\d{16}$/.test(paymentInfo.cardNumber.replace(/\s/g, ''))) {
        errs.cardNumber = 'Card number must be 16 digits';
      }
      if (!paymentInfo.expiry.trim()) {
        errs.expiry = 'Expiration date is required';
      } else if (!/^(0[1-9]|1[0-2])\/?([0-9]{2})$/.test(paymentInfo.expiry)) {
        errs.expiry = 'Must be MM/YY format';
      }
      if (!paymentInfo.cvv.trim()) {
        errs.cvv = 'CVV is required';
      } else if (!/^\d{3,4}$/.test(paymentInfo.cvv)) {
        errs.cvv = 'CVV must be 3 or 4 digits';
      }
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNextStep = () => {
    if (step === 1) {
      if (validateShipping()) setStep(2);
    } else if (step === 2) {
      if (validatePayment()) setStep(3);
    }
  };

  const handlePrevStep = () => {
    setStep(s => s - 1);
  };

  const handleSubmitOrder = () => {
    const summary = { subtotal, shipping, tax, total };
    placeOrder(shippingInfo, paymentInfo, summary);
  };

  if (cart.length === 0) {
    return (
      <div className="container checkout-layout animate-fade-in" style={{ justifyContent: 'center', display: 'flex' }}>
        <div className="glass-panel" style={{ padding: '80px 40px', textAlign: 'center', width: '100%', maxWidth: '600px' }}>
          <h2 style={{ marginBottom: '16px' }}>Checkout is Empty</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
            There are no products in your shopping cart to checkout.
          </p>
          <button className="btn-primary" onClick={() => setView('shop')}>
            Go to Shop
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container checkout-layout animate-fade-in">
      {/* Checkout Form Container */}
      <div>
        {/* Stepper Navigation */}
        <div className="checkout-steps-nav">
          <div className="checkout-step-line"></div>
          
          <div className={`checkout-step-indicator ${step === 1 ? 'active' : step > 1 ? 'completed' : ''}`}>
            <div className="checkout-step-circle">
              {step > 1 ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              ) : '1'}
            </div>
            <span className="checkout-step-label">Shipping</span>
          </div>

          <div className={`checkout-step-indicator ${step === 2 ? 'active' : step > 2 ? 'completed' : ''}`}>
            <div className="checkout-step-circle">
              {step > 2 ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              ) : '2'}
            </div>
            <span className="checkout-step-label">Payment</span>
          </div>

          <div className={`checkout-step-indicator ${step === 3 ? 'active' : ''}`}>
            <div className="checkout-step-circle">3</div>
            <span className="checkout-step-label">Review</span>
          </div>
        </div>

        {/* Step Forms */}
        <div className="glass-panel checkout-form-panel">
          {step === 1 && (
            <div>
              <h2 className="checkout-form-title">Shipping Address</h2>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">First Name *</label>
                  <input
                    type="text"
                    name="firstName"
                    className="form-input"
                    value={shippingInfo.firstName}
                    onChange={handleShippingChange}
                  />
                  {errors.firstName && <span style={{ color: '#ef4444', fontSize: '12px' }}>{errors.firstName}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">Last Name *</label>
                  <input
                    type="text"
                    name="lastName"
                    className="form-input"
                    value={shippingInfo.lastName}
                    onChange={handleShippingChange}
                  />
                  {errors.lastName && <span style={{ color: '#ef4444', fontSize: '12px' }}>{errors.lastName}</span>}
                </div>
                <div className="form-group span-2">
                  <label className="form-label">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    className="form-input"
                    value={shippingInfo.email}
                    onChange={handleShippingChange}
                  />
                  {errors.email && <span style={{ color: '#ef4444', fontSize: '12px' }}>{errors.email}</span>}
                </div>
                <div className="form-group span-2">
                  <label className="form-label">Street Address *</label>
                  <input
                    type="text"
                    name="address"
                    className="form-input"
                    placeholder="Apartment, suite, unit, building, etc."
                    value={shippingInfo.address}
                    onChange={handleShippingChange}
                  />
                  {errors.address && <span style={{ color: '#ef4444', fontSize: '12px' }}>{errors.address}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">City *</label>
                  <input
                    type="text"
                    name="city"
                    className="form-input"
                    value={shippingInfo.city}
                    onChange={handleShippingChange}
                  />
                  {errors.city && <span style={{ color: '#ef4444', fontSize: '12px' }}>{errors.city}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">ZIP / Postal Code *</label>
                  <input
                    type="text"
                    name="zipCode"
                    className="form-input"
                    value={shippingInfo.zipCode}
                    onChange={handleShippingChange}
                  />
                  {errors.zipCode && <span style={{ color: '#ef4444', fontSize: '12px' }}>{errors.zipCode}</span>}
                </div>
                <div className="form-group span-2">
                  <label className="form-label">Country *</label>
                  <select
                    name="country"
                    className="form-select"
                    value={shippingInfo.country}
                    onChange={handleShippingChange}
                  >
                    <option value="United States">United States</option>
                    <option value="Canada">Canada</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="Germany">Germany</option>
                    <option value="France">France</option>
                    <option value="Australia">Australia</option>
                    <option value="India">India</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="checkout-form-title">Payment Method</h2>
              
              <div style={{ display: 'flex', gap: '20px', marginBottom: '24px' }}>
                <label className="option-chip" style={{ flexGrow: 1, display: 'flex', gap: '10px', alignItems: 'center', cursor: 'pointer', border: paymentInfo.method === 'credit-card' ? '2px solid var(--accent-primary)' : '1px solid var(--border-color)' }}>
                  <input
                    type="radio"
                    name="method"
                    value="credit-card"
                    checked={paymentInfo.method === 'credit-card'}
                    onChange={handlePaymentChange}
                    style={{ accentColor: 'var(--accent-primary)' }}
                  />
                  <span>Credit / Debit Card</span>
                </label>
                <label className="option-chip" style={{ flexGrow: 1, display: 'flex', gap: '10px', alignItems: 'center', cursor: 'pointer', border: paymentInfo.method === 'paypal' ? '2px solid var(--accent-primary)' : '1px solid var(--border-color)' }}>
                  <input
                    type="radio"
                    name="method"
                    value="paypal"
                    checked={paymentInfo.method === 'paypal'}
                    onChange={handlePaymentChange}
                    style={{ accentColor: 'var(--accent-primary)' }}
                  />
                  <span>PayPal Express</span>
                </label>
              </div>

              {paymentInfo.method === 'credit-card' ? (
                <div className="form-grid">
                  <div className="form-group span-2">
                    <label className="form-label">Name on Card *</label>
                    <input
                      type="text"
                      name="cardName"
                      className="form-input"
                      value={paymentInfo.cardName}
                      onChange={handlePaymentChange}
                    />
                    {errors.cardName && <span style={{ color: '#ef4444', fontSize: '12px' }}>{errors.cardName}</span>}
                  </div>
                  <div className="form-group span-2">
                    <label className="form-label">Card Number *</label>
                    <input
                      type="text"
                      name="cardNumber"
                      className="form-input"
                      placeholder="16 digits card number"
                      maxLength="19"
                      value={paymentInfo.cardNumber}
                      onChange={handlePaymentChange}
                    />
                    {errors.cardNumber && <span style={{ color: '#ef4444', fontSize: '12px' }}>{errors.cardNumber}</span>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Expiration Date *</label>
                    <input
                      type="text"
                      name="expiry"
                      className="form-input"
                      placeholder="MM/YY"
                      maxLength="5"
                      value={paymentInfo.expiry}
                      onChange={handlePaymentChange}
                    />
                    {errors.expiry && <span style={{ color: '#ef4444', fontSize: '12px' }}>{errors.expiry}</span>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">CVV / Safety Code *</label>
                    <input
                      type="password"
                      name="cvv"
                      className="form-input"
                      placeholder="3 or 4 digits"
                      maxLength="4"
                      value={paymentInfo.cvv}
                      onChange={handlePaymentChange}
                    />
                    {errors.cvv && <span style={{ color: '#ef4444', fontSize: '12px' }}>{errors.cvv}</span>}
                  </div>
                </div>
              ) : (
                <div style={{ padding: '24px', textAlign: 'center', background: 'var(--bg-primary)', borderRadius: 'var(--border-radius-sm)', border: '1px dashed var(--border-color)' }}>
                  <p style={{ color: 'var(--text-secondary)' }}>
                    You will be redirected to PayPal safely after clicking submit to complete order payment.
                  </p>
                </div>
              )}
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="checkout-form-title">Order Details Review</h2>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ padding: '20px', background: 'var(--bg-primary)', borderRadius: 'var(--border-radius-sm)', border: '1px solid var(--border-color)' }}>
                  <h3 style={{ fontSize: '16px', marginBottom: '8px', textTransform: 'uppercase', color: 'var(--accent-primary)' }}>Shipping Destination</h3>
                  <p style={{ fontSize: '15px', fontWeight: 600 }}>{shippingInfo.firstName} {shippingInfo.lastName}</p>
                  <p style={{ color: 'var(--text-secondary)' }}>{shippingInfo.address}, {shippingInfo.city}, {shippingInfo.zipCode}</p>
                  <p style={{ color: 'var(--text-secondary)' }}>{shippingInfo.country} ({shippingInfo.email})</p>
                </div>

                <div style={{ padding: '20px', background: 'var(--bg-primary)', borderRadius: 'var(--border-radius-sm)', border: '1px solid var(--border-color)' }}>
                  <h3 style={{ fontSize: '16px', marginBottom: '8px', textTransform: 'uppercase', color: 'var(--accent-primary)' }}>Payment Details</h3>
                  {paymentInfo.method === 'credit-card' ? (
                    <p style={{ fontSize: '15px' }}>
                      Paying with Card: **** **** **** {paymentInfo.cardNumber.slice(-4)} (Name: {paymentInfo.cardName})
                    </p>
                  ) : (
                    <p style={{ fontSize: '15px' }}>Paying via PayPal account express checkout</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Stepper Buttons */}
          <div className="checkout-actions-row">
            {step > 1 ? (
              <button className="btn-secondary" onClick={handlePrevStep}>
                Go Back
              </button>
            ) : (
              <button className="btn-secondary" onClick={() => setView('shop')}>
                Cancel Checkout
              </button>
            )}

            {step < 3 ? (
              <button className="btn-primary" onClick={handleNextStep}>
                <span>Continue Details</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>
            ) : (
              <button className="btn-primary" style={{ background: 'var(--accent-secondary)' }} onClick={handleSubmitOrder}>
                <span>Submit & Pay Order</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Checkout Sidebar Summary */}
      <div className="glass-panel checkout-order-summary">
        <h2 className="checkout-summary-title">Order Items</h2>
        <div className="checkout-summary-items">
          {cart.map((item, index) => {
            const price = item.product.discountPrice || item.product.price;
            return (
              <div key={index} className="checkout-summary-item">
                <span className="checkout-summary-item-name">
                  {item.product.name} <strong style={{ color: 'var(--text-primary)' }}>x{item.quantity}</strong>
                </span>
                <span className="checkout-summary-item-price">
                  ${(price * item.quantity).toFixed(2)}
                </span>
              </div>
            );
          })}
        </div>

        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div className="checkout-summary-item">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="checkout-summary-item">
            <span>Shipping</span>
            <span>{shipping === 0 ? 'Free Delivery' : `$${shipping.toFixed(2)}`}</span>
          </div>
          <div className="checkout-summary-item">
            <span>Tax (8%)</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <div className="checkout-summary-item" style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text-primary)', marginTop: '8px' }}>
            <span>Total Sum</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
