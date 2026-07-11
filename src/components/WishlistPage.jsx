import React from 'react';
import { useShop } from '../context/ShopContext';
import ProductCard from './ProductCard';

export default function WishlistPage() {
  const { wishlist, products, setView } = useShop();

  const wishlistedProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="container wishlist-layout animate-fade-in">
      <div className="wishlist-title-row">
        <h1 className="wishlist-title">My Wishlist</h1>
        <span style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>
          {wishlistedProducts.length} {wishlistedProducts.length === 1 ? 'item' : 'items'} saved
        </span>
      </div>

      {wishlistedProducts.length === 0 ? (
        <div className="glass-panel" style={{ padding: '80px 24px', textAlign: 'center' }}>
          <div className="feature-icon-wrapper" style={{ width: '80px', height: '80px', borderRadius: '50%', color: 'var(--accent-primary)', marginBottom: '24px' }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </div>
          <h2 style={{ fontSize: '24px', marginBottom: '12px' }}>Your Wishlist is Empty</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '400px', margin: '0 auto 32px' }}>
            Tap the heart icon on any Aura product card to save your favorite items here for later checks or gifts.
          </p>
          <button className="btn-primary" onClick={() => setView('shop')}>
            Explore Shop Catalog
          </button>
        </div>
      ) : (
        <div className="products-grid">
          {wishlistedProducts.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
