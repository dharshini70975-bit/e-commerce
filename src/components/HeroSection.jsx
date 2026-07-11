import React from 'react';
import { useShop } from '../context/ShopContext';

export default function HeroSection() {
  const { setView, setSelectedCategory } = useShop();

  const handleShopCategory = (catId) => {
    setSelectedCategory(catId);
    setView('shop');
  };

  return (
    <div className="animate-fade-in">
      {/* Hero Head Banner */}
      <div className="hero-container">
        <div className="container hero-content">
          <div>
            <span className="hero-tag">AURA PREMIUM COLLECTION 2026</span>
            <h1 className="hero-title">
              Elevate Your <br />
              <span>Lifestyle</span> Aesthetic.
            </h1>
            <p className="hero-description">
              Discover Aura Shop, where minimal luxury meets high-fidelity design. Explore handpicked tech gadgets, premium leatherwear, solid 18K jewelry, and organic living essentials.
            </p>
            <div className="hero-buttons">
              <button className="btn-primary" onClick={() => handleShopCategory('all')}>
                <span>Shop Catalog</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>
              <button className="btn-secondary" onClick={() => handleShopCategory('jewelry')}>
                View Exclusive Collection
              </button>
            </div>
          </div>

          <div className="hero-image-wrapper">
            <div className="hero-glow"></div>
            <div className="hero-image-card">
              <img 
                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=90" 
                alt="Premium Wireless Headphones" 
              />
            </div>
            
            {/* Floating Card */}
            <div className="glass-panel hero-floating-card">
              <div className="feature-icon-wrapper" style={{ margin: 0, width: '40px', height: '40px' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"></polygon>
                  <line x1="12" y1="22" x2="12" y2="15.5"></line>
                  <polyline points="22 8.5 12 15.5 2 8.5"></polyline>
                  <polyline points="2 15.5 12 8.5 22 15.5"></polyline>
                  <line x1="12" y1="2" x2="12" y2="8.5"></line>
                </svg>
              </div>
              <div>
                <h4 style={{ fontSize: '15px', fontWeight: 700 }}>AuraSound Max</h4>
                <p style={{ fontSize: '12px', color: 'var(--accent-secondary)', fontWeight: 600 }}>Active ANC • 50h Playback</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Badges Grid */}
      <div className="section" style={{ paddingBottom: '40px' }}>
        <div className="container features-grid">
          <div className="glass-panel feature-card">
            <div className="feature-icon-wrapper">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="1" y="3" width="15" height="13"></rect>
                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
                <circle cx="5.5" cy="18.5" r="2.5"></circle>
                <circle cx="18.5" cy="18.5" r="2.5"></circle>
              </svg>
            </div>
            <h3 className="feature-title">Free Express Delivery</h3>
            <p className="feature-desc">Complimentary shipping on orders exceeding $150, fully insured.</p>
          </div>

          <div className="glass-panel feature-card">
            <div className="feature-icon-wrapper">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
            </div>
            <h3 className="feature-title">Secure Checkouts</h3>
            <p className="feature-desc">Your financial transactions are shielded using 256-bit SSL encryption.</p>
          </div>

          <div className="glass-panel feature-card">
            <div className="feature-icon-wrapper">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              </svg>
            </div>
            <h3 className="feature-title">Extended Warranty</h3>
            <p className="feature-desc">All premium gadgets include a standard 2-year warranty card.</p>
          </div>

          <div className="glass-panel feature-card">
            <div className="feature-icon-wrapper">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </div>
            <h3 className="feature-title">Curated Quality</h3>
            <p className="feature-desc">Ethically sourced materials and strict quality inspections.</p>
          </div>
        </div>
      </div>

      {/* Category Selection Grid */}
      <div className="section" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
        <div className="container">
          <h2 className="category-section-title">Shop Handpicked Categories</h2>
          <div className="categories-grid">
            <div className="category-card" onClick={() => handleShopCategory('electronics')}>
              <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80" alt="Electronics" />
              <div className="category-overlay">
                <h3 className="category-name">High-Tech Electronics</h3>
                <p className="category-count">4 items available</p>
              </div>
            </div>

            <div className="category-card" onClick={() => handleShopCategory('fashion')}>
              <img src="https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&auto=format&fit=crop&q=80" alt="Fashion" />
              <div className="category-overlay">
                <h3 className="category-name">Fashion & Apparel</h3>
                <p className="category-count">4 items available</p>
              </div>
            </div>

            <div className="category-card" onClick={() => handleShopCategory('jewelry')}>
              <img src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&auto=format&fit=crop&q=80" alt="Jewelry" />
              <div className="category-overlay">
                <h3 className="category-name">Fine Jewelry & Watches</h3>
                <p className="category-count">4 items available</p>
              </div>
            </div>

            <div className="category-card" onClick={() => handleShopCategory('home')}>
              <img src="https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&auto=format&fit=crop&q=80" alt="Home & Living" />
              <div className="category-overlay">
                <h3 className="category-name">Home & Living</h3>
                <p className="category-count">4 items available</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
