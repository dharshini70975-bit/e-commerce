import React, { useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';

export default function Navbar({ onOpenCart }) {
  const { 
    currentView, 
    setView, 
    cart, 
    wishlist, 
    theme, 
    toggleTheme 
  } = useShop();

  const [isScrolled, setIsScrolled] = useState(false);

  // Cart total items count
  const cartTotalItems = cart.reduce((total, item) => total + item.quantity, 0);

  // Wishlist items count
  const wishlistCount = wishlist.length;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`navbar-wrapper ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container navbar">
        {/* Brand Logo */}
        <div className="nav-brand" onClick={() => setView('home')}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '4px', verticalAlign: 'middle', filter: 'drop-shadow(0 0 8px var(--accent-primary))' }}>
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <path d="M16 10a4 4 0 0 1-8 0"></path>
          </svg>
          <span>AURA SHOP</span>
        </div>

        {/* Navigation Links */}
        <div className="nav-links">
          <span 
            className={`nav-link ${currentView === 'home' ? 'active' : ''}`}
            onClick={() => setView('home')}
          >
            Home
          </span>
          <span 
            className={`nav-link ${currentView === 'shop' ? 'active' : ''}`}
            onClick={() => setView('shop')}
          >
            Shop
          </span>
          <span 
            className={`nav-link ${currentView === 'wishlist' ? 'active' : ''}`}
            onClick={() => setView('wishlist')}
          >
            Wishlist
          </span>
          <span 
            className={`nav-link ${currentView === 'orders' ? 'active' : ''}`}
            onClick={() => setView('orders')}
          >
            My Orders
          </span>
        </div>

        {/* Quick actions (Theme Toggle, Wishlist, Cart) */}
        <div className="nav-actions">
          {/* Light/Dark Toggle */}
          <button 
            className="nav-btn" 
            onClick={toggleTheme} 
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? (
              // Sun Icon
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5"></circle>
                <line x1="12" y1="1" x2="12" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="23"></line>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                <line x1="1" y1="12" x2="3" y2="12"></line>
                <line x1="21" y1="12" x2="23" y2="12"></line>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
              </svg>
            ) : (
              // Moon Icon
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
              </svg>
            )}
          </button>

          {/* Wishlist Link */}
          <button 
            className="nav-btn" 
            onClick={() => setView('wishlist')} 
            title="Wishlist"
            aria-label="Wishlist"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
            {wishlistCount > 0 && <span className="nav-badge">{wishlistCount}</span>}
          </button>

          {/* Cart Trigger */}
          <button 
            className="nav-btn" 
            onClick={onOpenCart} 
            title="Open Cart"
            aria-label="Cart"
            style={{ background: 'var(--accent-gradient)', border: 'none', color: 'white' }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            {cartTotalItems > 0 && <span className="nav-badge" style={{ backgroundColor: 'var(--accent-secondary)' }}>{cartTotalItems}</span>}
          </button>
        </div>
      </div>
    </div>
  );
}
