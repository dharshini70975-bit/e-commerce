import React from 'react';
import { useShop } from '../context/ShopContext';

export default function CartDrawer({ isOpen, onClose }) {
  const { 
    cart, 
    updateCartQuantity, 
    removeFromCart, 
    setView,
    viewProductDetail 
  } = useShop();

  const handleCheckout = () => {
    onClose();
    setView('checkout');
  };

  const handleItemClick = (productId) => {
    onClose();
    viewProductDetail(productId);
  };

  // Calculations
  const subtotal = cart.reduce((total, item) => {
    const price = item.product.discountPrice || item.product.price;
    return total + (price * item.quantity);
  }, 0);

  const shipping = subtotal === 0 ? 0 : subtotal >= 150 ? 0 : 15.00;
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + shipping + tax;

  return (
    <div className={`cart-drawer-overlay ${isOpen ? 'active' : ''}`} onClick={onClose}>
      <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="cart-drawer-header">
          <h2 className="cart-drawer-title">Shopping Cart</h2>
          <button className="cart-close-btn" onClick={onClose} aria-label="Close cart">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        {/* Content list */}
        <div className="cart-drawer-content">
          {cart.length === 0 ? (
            <div className="cart-empty-message">
              <div className="feature-icon-wrapper" style={{ width: '80px', height: '80px', borderRadius: '50%' }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="21" r="1"></circle>
                  <circle cx="20" cy="21" r="1"></circle>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
              </div>
              <h3 className="cart-empty-title">Your Cart is Empty</h3>
              <p className="cart-empty-text">Browse our curated catalog and add premium items to get started.</p>
              <button 
                className="btn-primary" 
                style={{ padding: '12px 24px', marginTop: '10px' }}
                onClick={() => { onClose(); setView('shop'); }}
              >
                Go to Shop
              </button>
            </div>
          ) : (
            cart.map((item, index) => {
              const itemPrice = item.product.discountPrice || item.product.price;
              const displayOptions = [];
              if (item.options.color && item.options.color !== 'Default') displayOptions.push(`Color: ${item.options.color}`);
              if (item.options.size && item.options.size !== 'Default') displayOptions.push(`Size: ${item.options.size}`);

              return (
                <div key={index} className="cart-item">
                  <div className="cart-item-img">
                    <img src={item.product.image} alt={item.product.name} />
                  </div>
                  <div className="cart-item-info">
                    <h4 className="cart-item-title" onClick={() => handleItemClick(item.product.id)}>
                      {item.product.name}
                    </h4>
                    {displayOptions.length > 0 && (
                      <span className="cart-item-options">{displayOptions.join(' • ')}</span>
                    )}
                    
                    <div className="cart-item-actions">
                      <div className="cart-item-quantity">
                        <button 
                          className="cart-qty-btn" 
                          onClick={() => updateCartQuantity(item.product.id, item.quantity - 1, item.options)}
                          aria-label="Decrease quantity"
                        >
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                          </svg>
                        </button>
                        <span className="cart-qty-display">{item.quantity}</span>
                        <button 
                          className="cart-qty-btn" 
                          onClick={() => updateCartQuantity(item.product.id, item.quantity + 1, item.options)}
                          aria-label="Increase quantity"
                        >
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <line x1="12" y1="5" x2="12" y2="19"></line>
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                          </svg>
                        </button>
                      </div>

                      <span className="cart-item-price">${(itemPrice * item.quantity).toFixed(2)}</span>
                      
                      <button 
                        className="cart-item-remove-btn" 
                        onClick={() => removeFromCart(item.product.id, item.options)}
                        title="Remove item"
                        aria-label="Remove item"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="3 6 5 6 21 6"></polyline>
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                          <line x1="10" y1="11" x2="10" y2="17"></line>
                          <line x1="14" y1="11" x2="14" y2="17"></line>
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Summary (if not empty) */}
        {cart.length > 0 && (
          <div className="cart-drawer-footer">
            <div className="cart-summary-row">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="cart-summary-row">
              <span>Shipping</span>
              <span>{shipping === 0 ? 'Free Shipping' : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div className="cart-summary-row">
              <span>Estimated Tax (8%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="cart-summary-row total">
              <span>Total Estimate</span>
              <span>${total.toFixed(2)}</span>
            </div>
            
            <button className="cart-checkout-btn" onClick={handleCheckout}>
              <span>Proceed to Checkout</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
