import React, { createContext, useState, useEffect, useContext } from 'react';
import { products, categories } from '../data/products';

const ShopContext = createContext();

export const useShop = () => useContext(ShopContext);

export const ShopProvider = ({ children }) => {
  // Navigation & View State
  const [currentView, setCurrentView] = useState('home'); // 'home', 'shop', 'wishlist', 'product-detail', 'checkout'
  const [selectedProductId, setSelectedProductId] = useState(null);

  // Search & Filtering State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 1000 });
  const [sortBy, setSortBy] = useState('default');
  const [minRating, setMinRating] = useState(0);

  // User Cart & Wishlist Persisted in LocalStorage
  const [cart, setCart] = useState(() => {
    const localCart = localStorage.getItem('aurashop_cart');
    return localCart ? JSON.parse(localCart) : [];
  });

  const [wishlist, setWishlist] = useState(() => {
    const localWishlist = localStorage.getItem('aurashop_wishlist');
    return localWishlist ? JSON.parse(localWishlist) : [];
  });

  const [orders, setOrders] = useState(() => {
    const localOrders = localStorage.getItem('aurashop_orders');
    return localOrders ? JSON.parse(localOrders) : [];
  });

  // Dark/Light Theme Persisted
  const [theme, setTheme] = useState(() => {
    const localTheme = localStorage.getItem('aurashop_theme');
    return localTheme ? localTheme : 'dark';
  });

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('aurashop_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('aurashop_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('aurashop_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('aurashop_theme', theme);
    const root = window.document.documentElement;
    root.setAttribute('data-theme', theme);
  }, [theme]);

  // Actions
  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const setView = (view) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const viewProductDetail = (productId) => {
    setSelectedProductId(productId);
    setView('product-detail');
  };

  const addToCart = (productId, quantity = 1, options = {}) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    setCart(prevCart => {
      const existingItemIndex = prevCart.findIndex(item => 
        item.product.id === productId && 
        JSON.stringify(item.options) === JSON.stringify(options)
      );

      if (existingItemIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingItemIndex].quantity += quantity;
        return newCart;
      } else {
        return [...prevCart, { product, quantity, options }];
      }
    });
  };

  const removeFromCart = (productId, options = {}) => {
    setCart(prevCart => prevCart.filter(item => 
      !(item.product.id === productId && JSON.stringify(item.options) === JSON.stringify(options))
    ));
  };

  const updateCartQuantity = (productId, quantity, options = {}) => {
    if (quantity <= 0) {
      removeFromCart(productId, options);
      return;
    }
    setCart(prevCart => prevCart.map(item => 
      (item.product.id === productId && JSON.stringify(item.options) === JSON.stringify(options))
        ? { ...item, quantity }
        : item
    ));
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (productId) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const placeOrder = (shippingInfo, paymentInfo, cartSummary) => {
    const newOrder = {
      id: 'AURA-' + Math.floor(Math.random() * 900000 + 100000),
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      shippingInfo,
      paymentInfo: {
        method: paymentInfo.method,
        cardLast4: paymentInfo.cardNumber ? paymentInfo.cardNumber.slice(-4) : '****'
      },
      items: [...cart],
      summary: cartSummary,
      status: 'Processing'
    };

    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    setView('orders');
    return newOrder;
  };

  // Get current active product details
  const activeProduct = products.find(p => p.id === selectedProductId) || products[0];

  // Derived filtered products list
  const filteredProducts = products.filter(product => {
    // Search Filter
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Category Filter
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;

    // Price Filter
    const actualPrice = product.discountPrice || product.price;
    const matchesPrice = actualPrice >= priceRange.min && actualPrice <= priceRange.max;

    // Rating Filter
    const matchesRating = product.rating >= minRating;

    return matchesSearch && matchesCategory && matchesPrice && matchesRating;
  }).sort((a, b) => {
    const priceA = a.discountPrice || a.price;
    const priceB = b.discountPrice || b.price;

    if (sortBy === 'price-low') return priceA - priceB;
    if (sortBy === 'price-high') return priceB - priceA;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0; // Default sorting (no order change)
  });

  return (
    <ShopContext.Provider value={{
      // Data
      products,
      categories,
      filteredProducts,
      activeProduct,
      orders,

      // Navigation / UI State
      currentView,
      setView,
      viewProductDetail,
      theme,
      toggleTheme,

      // Cart & Wishlist
      cart,
      wishlist,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      toggleWishlist,
      placeOrder,

      // Filter settings & modifiers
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
    }}>
      {children}
    </ShopContext.Provider>
  );
};
