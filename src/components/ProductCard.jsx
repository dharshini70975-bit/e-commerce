import React from 'react';
import { useShop } from '../context/ShopContext';

export default function ProductCard({ product }) {
  const { wishlist, toggleWishlist, addToCart, viewProductDetail } = useShop();

  const isWishlisted = wishlist.includes(product.id);
  const discountAmount = product.discountPrice ? (product.price - product.discountPrice).toFixed(2) : 0;
  const displayPrice = product.discountPrice || product.price;

  const handleAddToCart = (e) => {
    e.stopPropagation(); // Avoid triggering card details click
    if (!product.inStock) return;
    // By default add with empty selection configurations
    addToCart(product.id, 1, {});
  };

  const handleWishlistToggle = (e) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <div className="product-card animate-fade-in" onClick={() => viewProductDetail(product.id)}>
      {/* Badge label */}
      {product.badge && <span className="product-card-badge">{product.badge}</span>}

      {/* Wishlist toggle */}
      <button 
        className={`product-card-wishlist ${isWishlisted ? 'active' : ''}`}
        onClick={handleWishlistToggle}
        aria-label="Add to Wishlist"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill={isWishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
        </svg>
      </button>

      {/* Product Image Container */}
      <div className="product-image-container">
        <img src={product.image} alt={product.name} loading="lazy" />
        <div className="product-quick-view">
          <span className="btn-secondary" style={{ padding: '10px 18px', fontSize: '13px', borderRadius: 'var(--border-radius-sm)' }}>
            Quick Details
          </span>
        </div>
      </div>

      {/* Information detail */}
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        
        <h3 className="product-name-title" onClick={() => viewProductDetail(product.id)}>
          {product.name}
        </h3>

        {/* Rating detail */}
        <div className="product-meta">
          <div className="product-stars">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none" style={{ color: 'var(--accent-tertiary)' }}>
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
            <span>{product.rating}</span>
          </div>
          <span className="product-reviews-count">({product.reviewsCount} reviews)</span>
        </div>

        {/* Price and Add action */}
        <div className="product-card-footer">
          <div className="product-price-wrapper">
            {product.discountPrice && (
              <span className="product-original-price">${product.price.toFixed(2)}</span>
            )}
            <span className={`product-price ${product.discountPrice ? 'discounted' : ''}`}>
              ${displayPrice.toFixed(2)}
            </span>
          </div>

          <button 
            className="product-add-btn" 
            onClick={handleAddToCart}
            disabled={!product.inStock}
            title={product.inStock ? "Add to Cart" : "Out of Stock"}
            style={!product.inStock ? { opacity: 0.5, cursor: 'not-allowed' } : {}}
            aria-label="Add to Cart"
          >
            {product.inStock ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ transform: 'rotate(45deg)' }}>
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
