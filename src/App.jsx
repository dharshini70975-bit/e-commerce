import React, { useState } from 'react';
import { ShopProvider, useShop } from './context/ShopContext';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProductCard from './components/ProductCard';
import ProductFilters from './components/ProductFilters';
import ProductDetailView from './components/ProductDetailView';
import CartDrawer from './components/CartDrawer';
import WishlistPage from './components/WishlistPage';
import CheckoutForm from './components/CheckoutForm';
import OrdersPage from './components/OrdersPage';

function Storefront() {
  const { currentView, setView, filteredProducts, setSelectedCategory } = useShop();
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleOpenCart = () => setIsCartOpen(true);
  const handleCloseCart = () => setIsCartOpen(false);

  // Render view dispatcher
  const renderView = () => {
    switch (currentView) {
      case 'home':
        return (
          <>
            <HeroSection />
            {/* Featured Collection section */}
            <div className="section" style={{ paddingTop: '20px' }}>
              <div className="container">
                <h2 style={{ fontSize: '32px', marginBottom: '32px', textAlign: 'center' }}>Featured Premium Aura Products</h2>
                <div className="products-grid">
                  {filteredProducts.filter(p => p.featured).slice(0, 4).map(p => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
                <div style={{ textAlign: 'center', marginTop: '40px' }}>
                  <button 
                    className="btn-secondary" 
                    onClick={() => { setSelectedCategory('all'); setView('shop'); }}
                    style={{ padding: '14px 28px' }}
                  >
                    View All Products
                  </button>
                </div>
              </div>
            </div>
          </>
        );
      case 'shop':
        return (
          <div className="container shop-layout">
            {/* Left side filters panel */}
            <ProductFilters />

            {/* Right side products grid view */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h2 style={{ fontSize: '28px' }}>Store Products</h2>
                <span style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>
                  Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'result' : 'results'}
                </span>
              </div>

              {filteredProducts.length === 0 ? (
                <div className="glass-panel" style={{ padding: '80px 24px', textAlign: 'center' }}>
                  <h3 style={{ fontSize: '20px', marginBottom: '8px' }}>No Products Found</h3>
                  <p style={{ color: 'var(--text-secondary)' }}>
                    Try adjusting your filter settings, search queries, or price range.
                  </p>
                </div>
              ) : (
                <div className="products-grid">
                  {filteredProducts.map(p => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              )}
            </div>
          </div>
        );
      case 'product-detail':
        return <ProductDetailView />;
      case 'wishlist':
        return <WishlistPage />;
      case 'checkout':
        return <CheckoutForm />;
      case 'orders':
        return <OrdersPage />;
      default:
        return <HeroSection />;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Navbar header */}
      <Navbar onOpenCart={handleOpenCart} />

      {/* Main content body */}
      <main style={{ flexGrow: 1 }}>
        {renderView()}
      </main>

      {/* Slide-out cart drawer */}
      <CartDrawer isOpen={isCartOpen} onClose={handleCloseCart} />

      {/* Premium Dark Footer */}
      <footer style={{ background: '#090c15', color: '#9ca3af', borderTop: '1px solid var(--border-color)', padding: '64px 0 24px' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '40px', marginBottom: '48px' }}>
          <div>
            <h3 style={{ color: 'white', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-display)', fontWeight: 800 }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-primary)" strokeWidth="2.5">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <path d="M16 10a4 4 0 0 1-8 0"></path>
              </svg>
              AURA SHOP
            </h3>
            <p style={{ fontSize: '14px', lineHeight: 1.6, marginBottom: '24px' }}>
              Redefining e-commerce with rich aesthetics, handpicked quality items, and lightning-fast user interactions.
            </p>
          </div>

          <div>
            <h4 style={{ color: 'white', marginBottom: '16px', fontSize: '16px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Shop Catalog</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px' }}>
              <li><span style={{ cursor: 'pointer' }} onClick={() => { setSelectedCategory('electronics'); setView('shop'); }}>High-Tech Gadgets</span></li>
              <li><span style={{ cursor: 'pointer' }} onClick={() => { setSelectedCategory('fashion'); setView('shop'); }}>Fashion & Apparel</span></li>
              <li><span style={{ cursor: 'pointer' }} onClick={() => { setSelectedCategory('jewelry'); setView('shop'); }}>Fine Jewelry</span></li>
              <li><span style={{ cursor: 'pointer' }} onClick={() => { setSelectedCategory('home'); setView('shop'); }}>Home Decor & Living</span></li>
            </ul>
          </div>

          <div>
            <h4 style={{ color: 'white', marginBottom: '16px', fontSize: '16px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Support & Services</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px' }}>
              <li><span style={{ cursor: 'pointer' }} onClick={() => setView('orders')}>Track Orders</span></li>
              <li><span style={{ cursor: 'pointer' }} onClick={() => setView('wishlist')}>My Wishlist</span></li>
              <li><span style={{ cursor: 'pointer' }} onClick={() => setView('home')}>Terms of Service</span></li>
              <li><span style={{ cursor: 'pointer' }} onClick={() => setView('home')}>Privacy Policy</span></li>
            </ul>
          </div>

          <div>
            <h4 style={{ color: 'white', marginBottom: '16px', fontSize: '16px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Aura Newsletter</h4>
            <p style={{ fontSize: '13px', marginBottom: '16px', lineHeight: 1.5 }}>
              Subscribe to get exclusive first-looks at new capsule drops and limited seasonal discounts.
            </p>
            <form onSubmit={(e) => { e.preventDefault(); alert("Thank you for joining the Aura collection newsletter!"); e.target.reset(); }} style={{ display: 'flex', gap: '8px' }}>
              <input 
                type="email" 
                placeholder="Enter email address" 
                required 
                style={{ background: '#111726', border: '1px solid rgba(255, 255, 255, 0.08)', padding: '10px 14px', borderRadius: 'var(--border-radius-sm)', color: 'white', fontSize: '14px', flexGrow: 1 }} 
              />
              <button 
                type="submit" 
                style={{ background: 'var(--accent-gradient)', color: 'white', fontWeight: 600, padding: '0 16px', borderRadius: 'var(--border-radius-sm)', cursor: 'pointer' }}
              >
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Bottom copyright segment */}
        <div className="container" style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px' }}>
          <span>© 2026 Aura Shop Inc. All rights reserved.</span>
          <div style={{ display: 'flex', gap: '20px' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Designed with 
              <svg width="12" height="12" viewBox="0 0 24 24" fill="#ef4444" stroke="none">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
              for visual excellence.
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ShopProvider>
      <Storefront />
    </ShopProvider>
  );
}
