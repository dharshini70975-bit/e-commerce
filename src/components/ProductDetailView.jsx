import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import ProductCard from './ProductCard';

export default function ProductDetailView() {
  const { 
    activeProduct, 
    products, 
    cart, 
    wishlist, 
    toggleWishlist, 
    addToCart, 
    setView 
  } = useShop();

  const [activeImage, setActiveImage] = useState(activeProduct.images[0] || activeProduct.image);
  const [activeTab, setActiveTab] = useState('description'); // 'description', 'specs', 'reviews'
  const [quantity, setQuantity] = useState(1);

  // Default options selections
  const [selectedColor, setSelectedColor] = useState('Default');
  const [selectedSize, setSelectedSize] = useState('Default');

  // Hardcode color/size options for interactive previewing
  const colorOptions = activeProduct.category === 'fashion' ? ['Jet Black', 'Tan Brown', 'Navy Blue'] :
                       activeProduct.category === 'electronics' ? ['Space Gray', 'Pearl White'] : ['Polished Gold', 'Platinum Silver'];

  const sizeOptions = activeProduct.category === 'fashion' ? ['S', 'M', 'L', 'XL'] :
                     activeProduct.category === 'home' ? ['Standard', 'Large'] : ['One Size'];

  const isWishlisted = wishlist.includes(activeProduct.id);
  const discountAmount = activeProduct.discountPrice ? (activeProduct.price - activeProduct.discountPrice).toFixed(2) : 0;
  const displayPrice = activeProduct.discountPrice || activeProduct.price;

  // Retrieve related products of same category
  const relatedProducts = products
    .filter(p => p.category === activeProduct.category && p.id !== activeProduct.id)
    .slice(0, 3);

  const incrementQty = () => setQuantity(q => q + 1);
  const decrementQty = () => setQuantity(q => q > 1 ? q - 1 : 1);

  const handleAddToCart = () => {
    if (!activeProduct.inStock) return;
    addToCart(activeProduct.id, quantity, { color: selectedColor, size: selectedSize });
    alert(`Successfully added ${quantity}x ${activeProduct.name} (Color: ${selectedColor}, Size: ${selectedSize}) to your shopping cart!`);
  };

  return (
    <div className="container animate-fade-in" style={{ paddingBottom: '80px' }}>
      {/* Back to Shop Nav */}
      <div style={{ marginTop: '120px', marginBottom: '24px' }}>
        <button 
          onClick={() => setView('shop')}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', cursor: 'pointer', fontWeight: 600 }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          Back to Shop Catalog
        </button>
      </div>

      <div className="detail-layout">
        {/* Gallery Panel */}
        <div className="detail-gallery">
          <div className="detail-main-img">
            <img src={activeImage} alt={activeProduct.name} />
          </div>
          {activeProduct.images && activeProduct.images.length > 0 && (
            <div className="detail-thumbnails">
              {activeProduct.images.map((img, index) => (
                <div 
                  key={index} 
                  className={`detail-thumb ${activeImage === img ? 'active' : ''}`}
                  onClick={() => setActiveImage(img)}
                >
                  <img src={img} alt={`Thumbnail ${index + 1}`} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Info & Options Panel */}
        <div className="detail-info">
          <div className="detail-badge-row">
            {activeProduct.badge && (
              <span className="detail-badge promo">{activeProduct.badge}</span>
            )}
            <span className="detail-badge stock">
              {activeProduct.inStock ? `In Stock (${activeProduct.stockCount} left)` : 'Out of Stock'}
            </span>
          </div>

          <h1 className="detail-title">{activeProduct.name}</h1>

          {/* Rating overview */}
          <div className="detail-rating-row">
            <div className="detail-stars">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
              <span>{activeProduct.rating}</span>
            </div>
            <span 
              className="detail-reviews-link"
              onClick={() => {
                setActiveTab('reviews');
                const el = document.getElementById('detail-tabs-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              {activeProduct.reviewsCount} customer reviews
            </span>
          </div>

          {/* Price display box */}
          <div className="detail-price-box">
            <span className={`price-current ${activeProduct.discountPrice ? 'discounted' : ''}`}>
              ${displayPrice.toFixed(2)}
            </span>
            {activeProduct.discountPrice && (
              <>
                <span className="price-original">${activeProduct.price.toFixed(2)}</span>
                <span className="price-save">Save ${discountAmount}</span>
              </>
            )}
          </div>

          <p className="detail-desc">{activeProduct.description}</p>

          {/* Interactive options selection */}
          <div className="detail-options">
            <div style={{ marginBottom: '20px' }}>
              <span className="option-group-title">Select Color</span>
              <div className="option-chips">
                {colorOptions.map(color => (
                  <button 
                    key={color} 
                    className={`option-chip ${selectedColor === color ? 'active' : ''}`}
                    onClick={() => setSelectedColor(color)}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="option-group-title">Select Size</span>
              <div className="option-chips">
                {sizeOptions.map(size => (
                  <button 
                    key={size} 
                    className={`option-chip ${selectedSize === size ? 'active' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="detail-purchase-row">
            <div className="quantity-selector">
              <button className="quantity-btn" onClick={decrementQty} aria-label="Decrease quantity">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </button>
              <span className="quantity-display">{quantity}</span>
              <button className="quantity-btn" onClick={incrementQty} aria-label="Increase quantity">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </button>
            </div>

            <button 
              className={`detail-add-cart-btn ${!activeProduct.inStock ? 'disabled' : ''}`}
              onClick={handleAddToCart}
              disabled={!activeProduct.inStock}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              {activeProduct.inStock ? 'Add to Shopping Cart' : 'Currently Out of Stock'}
            </button>

            <button 
              className={`detail-wishlist-btn ${isWishlisted ? 'active' : ''}`}
              onClick={() => toggleWishlist(activeProduct.id)}
              aria-label="Add to Wishlist"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill={isWishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Tabs description / specs / reviews */}
      <div id="detail-tabs-section" className="glass-panel" style={{ padding: '32px', marginBottom: '80px' }}>
        <div className="detail-tabs-nav">
          <button 
            className={`detail-tab-btn ${activeTab === 'description' ? 'active' : ''}`}
            onClick={() => setActiveTab('description')}
          >
            Product Features
          </button>
          <button 
            className={`detail-tab-btn ${activeTab === 'specs' ? 'active' : ''}`}
            onClick={() => setActiveTab('specs')}
          >
            Specifications
          </button>
          <button 
            className={`detail-tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
            onClick={() => setActiveTab('reviews')}
          >
            Customer Reviews ({activeProduct.reviewsCount})
          </button>
        </div>

        <div className="detail-tab-content">
          {activeTab === 'description' && (
            <ul style={{ listStyleType: 'none', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {activeProduct.features.map((feat, i) => (
                <li key={i} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-secondary)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: '2px' }}>
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  {feat}
                </li>
              ))}
            </ul>
          )}

          {activeTab === 'specs' && (
            <table className="detail-specs-table">
              <tbody>
                {Object.entries(activeProduct.specs).map(([key, val]) => (
                  <tr key={key}>
                    <td>{key}</td>
                    <td>{val}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTab === 'reviews' && (
            <div className="detail-reviews-list">
              {activeProduct.reviews.map(rev => (
                <div key={rev.id} className="review-item">
                  <div className="review-header">
                    <span className="review-author">{rev.author}</span>
                    <span className="review-date">{rev.date}</span>
                  </div>
                  <div className="detail-stars" style={{ marginBottom: '10px' }}>
                    {[...Array(5)].map((_, i) => (
                      <svg 
                        key={i} 
                        width="14" 
                        height="14" 
                        viewBox="0 0 24 24" 
                        fill={i < rev.rating ? 'currentColor' : 'none'} 
                        stroke="currentColor" 
                        strokeWidth="2"
                        style={{ color: i < rev.rating ? 'var(--accent-tertiary)' : 'var(--text-muted)' }}
                      >
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                      </svg>
                    ))}
                  </div>
                  <p className="review-content">{rev.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Related items */}
      {relatedProducts.length > 0 && (
        <div className="related-products-section">
          <h2 className="related-products-title">Related Aura Products</h2>
          <div className="products-grid">
            {relatedProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
