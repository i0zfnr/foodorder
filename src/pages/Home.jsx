// pages/Home.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const getDefaultImage = (itemName) => {
  if (itemName.includes('Burger')) {
    return 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80';
  } else if (itemName.includes('Pizza')) {
    return 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80';
  } else if (itemName.includes('Fries')) {
    return 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80';
  } else if (itemName.includes('Salad')) {
    return 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80';
  } else if (itemName.includes('Spaghetti')) {
    return 'https://images.unsplash.com/photo-1559715745-e1b33a271c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80';
  } else if (itemName.includes('Milkshake')) {
    return 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80';
  } else {
    return 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80';
  }
};

const showAddToCartConfirmation = (itemName) => {
  const notification = document.createElement('div');
  notification.className = 'add-to-cart-notification';
  notification.innerHTML = `
    <div class="notification-content">
      <i class="fas fa-check-circle"></i>
      <span>${itemName} added to cart!</span>
    </div>
  `;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease-in';
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 300);
  }, 3000);
};

const Home = ({ cart, updateCart }) => {
  // Hardcoded products for demonstration. In a real app, fetch from API.
  const [products, setProducts] = useState([
    { id: 1, name: 'Cheese Burger', description: 'Juicy beef patty with melted cheese, fresh lettuce, and special sauce', price: 8.00, image_url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', category: 'burgers' },
    { id: 2, name: 'Chicken Pizza', description: 'Thin crust pizza with grilled chicken, mushrooms, and mozzarella', price: 15.00, image_url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', category: 'pizza' },
    { id: 3, name: 'French Fries', description: 'Crispy golden fries served with ketchup and mayonnaise', price: 5.00, image_url: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', category: 'sides' },
    { id: 4, name: 'Caesar Salad', description: 'Fresh romaine lettuce with croutons, parmesan, and caesar dressing', price: 12.00, image_url: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', category: 'healthy' },
    { id: 5, name: 'Spaghetti Carbonara', description: 'Classic Italian pasta with creamy sauce, bacon, and parmesan', price: 18.00, image_url: 'https://images.unsplash.com/photo-1559715745-e1b33a271c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', category: 'pasta' },
    { id: 6, name: 'Chocolate Milkshake', description: 'Rich and creamy chocolate milkshake topped with whipped cream', price: 9.00, image_url: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', category: 'beverages' },
  ]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const handleAddToCart = (name, price, image) => {
    const existingItemIndex = cart.findIndex(item => item.name === name);
    let newCart;

    if (existingItemIndex !== -1) {
      newCart = cart.map((item, index) =>
        index === existingItemIndex
          ? { ...item, quantity: (item.quantity || 1) + 1 }
          : item
      );
    } else {
      newCart = [
        ...cart,
        {
          name: name,
          price: parseFloat(price),
          quantity: 1,
          image: image || getDefaultImage(name),
        },
      ];
    }
    updateCart(newCart);
    showAddToCartConfirmation(name);
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      {/* Hero Banner */}
      <section className="hero-banner">
        <div className="hero-content">
          <h2>Delicious Food Delivered Fast</h2>
          <p>Order your favorite meals from the best restaurants</p>
        </div>
      </section>

      {/* Search Bar */}
      <section className="search-container">
        <div className="search-bar">
          <i className="fas fa-search search-icon"></i>
          <input
            type="text"
            id="search-input"
            placeholder="Search for restaurants or dishes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="button" id="search-btn" className="search-btn">
            <i className="fas fa-search"></i>
          </button>
        </div>
      </section>

      {/* Food Categories */}
      <section className="categories">
        <h3>Popular Categories</h3>
        <div className="category-list">
          <div
            className={`category-item ${activeCategory === 'all' ? 'active' : ''}`}
            onClick={() => setActiveCategory('all')}
          >
            <div className="category-icon">✨</div>
            <span>All</span>
          </div>
          <div
            className={`category-item ${activeCategory === 'burgers' ? 'active' : ''}`}
            onClick={() => setActiveCategory('burgers')}
          >
            <div className="category-icon">🍔</div>
            <span>Burgers</span>
          </div>
          <div
            className={`category-item ${activeCategory === 'pizza' ? 'active' : ''}`}
            onClick={() => setActiveCategory('pizza')}
          >
            <div className="category-icon">🍕</div>
            <span>Pizza</span>
          </div>
          <div
            className={`category-item ${activeCategory === 'asian' ? 'active' : ''}`}
            onClick={() => setActiveCategory('asian')}
          >
            <div className="category-icon">🍜</div>
            <span>Asian</span>
          </div>
          <div
            className={`category-item ${activeCategory === 'cafe' ? 'active' : ''}`}
            onClick={() => setActiveCategory('cafe')}
          >
            <div className="category-icon">☕</div>
            <span>Cafe</span>
          </div>
          <div
            className={`category-item ${activeCategory === 'desserts' ? 'active' : ''}`}
            onClick={() => setActiveCategory('desserts')}
          >
            <div className="category-icon">🍦</div>
            <span>Desserts</span>
          </div>
          <div
            className={`category-item ${activeCategory === 'healthy' ? 'active' : ''}`}
            onClick={() => setActiveCategory('healthy')}
          >
            <div className="category-icon">🥗</div>
            <span>Healthy</span>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="products-container">
        <h3>Featured Items</h3>
        <div className="products-grid" id="products-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div className="product-card" key={product.id} data-category={product.category}>
                <img
                  src={product.image_url || 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'}
                  alt={product.name}
                  className="product-image"
                />
                <div className="product-info">
                  <h4>{product.name}</h4>
                  <p className="product-description">{product.description}</p>
                  <div className="product-price">RM {product.price.toFixed(2)}</div>
                  <button
                    className="add-to-cart"
                    data-id={product.id}
                    data-name={product.name}
                    data-price={product.price}
                    data-image={product.image_url}
                    onClick={() => handleAddToCart(product.name, product.price, product.image_url)}
                  >
                    <i className="fas fa-plus"></i> Add to Cart
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="no-products">
              <p>No products available for this selection.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Home;