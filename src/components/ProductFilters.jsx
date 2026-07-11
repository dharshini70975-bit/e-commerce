import React from 'react';
import { useShop } from '../context/ShopContext';

export default function ProductFilters() {
  const {
    categories,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    priceRange,
    setPriceRange,
    sortBy,
    setSortBy,
    minRating,
    setMinRating
  } = useShop();

  const handlePriceChange = (e) => {
    setPriceRange({ min: priceRange.min, max: parseInt(e.target.value, 10) });
  };

  const handleMinRating = (rating) => {
    if (minRating === rating) {
      setMinRating(0); // Toggle filter off if clicked again
    } else {
      setMinRating(rating);
    }
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setPriceRange({ min: 0, max: 1000 });
    setMinRating(0);
    setSortBy('default');
  };

  return (
    <div className="glass-panel filters-panel animate-fade-in">
      {/* Search Input Filter */}
      <div>
        <h4 className="filter-section-head">Search</h4>
        <div className="filter-search-box">
          <input
            type="text"
            className="filter-search-input"
            placeholder="Type keyword..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <svg className="filter-search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
        </div>
      </div>

      {/* Sorting Filter */}
      <div>
        <h4 className="filter-section-head">Sort By</h4>
        <select 
          className="form-select" 
          value={sortBy} 
          onChange={(e) => setSortBy(e.target.value)}
          style={{ width: '100%' }}
        >
          <option value="default">Featured Collection</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Rating: Highest First</option>
        </select>
      </div>

      {/* Categories Filter */}
      <div>
        <h4 className="filter-section-head">Categories</h4>
        <div className="filter-category-list">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className={`filter-category-btn ${selectedCategory === cat.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat.id)}
            >
              <span>{cat.name}</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </div>
          ))}
        </div>
      </div>

      {/* Price Range Filter */}
      <div>
        <h4 className="filter-section-head">Max Price</h4>
        <div className="filter-price-slider">
          <input
            type="range"
            min="10"
            max="1000"
            step="10"
            className="price-input-range"
            value={priceRange.max}
            onChange={handlePriceChange}
          />
          <div className="price-inputs">
            <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>$0</span>
            <span style={{ fontSize: '15px', fontWeight: 700, color: 'var(--accent-primary)' }}>
              ${priceRange.max}
            </span>
          </div>
        </div>
      </div>

      {/* Minimum Rating Filter */}
      <div>
        <h4 className="filter-section-head">Customer Rating</h4>
        <div className="filter-stars-list">
          {[4, 3, 2].map((stars) => (
            <div
              key={stars}
              className={`filter-stars-row ${minRating === stars ? 'active' : ''}`}
              onClick={() => handleMinRating(stars)}
            >
              <div style={{ display: 'flex', gap: '3px' }}>
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill={i < stars ? 'currentColor' : 'none'}
                    stroke="currentColor"
                    strokeWidth="2"
                    style={{ color: i < stars ? 'var(--accent-tertiary)' : 'var(--text-muted)' }}
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                  </svg>
                ))}
              </div>
              <span style={{ fontSize: '13px', fontWeight: 500 }}>& Up</span>
            </div>
          ))}
        </div>
      </div>

      {/* Reset Filter Button */}
      <button className="filter-reset-btn" onClick={handleResetFilters}>
        Reset All Filters
      </button>
    </div>
  );
}
