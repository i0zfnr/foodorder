// components/Header.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Header = ({ cart }) => {
  const totalItems = cart.reduce((total, item) => total + (item.quantity || 1), 0);

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <span className="logo-icon">🍔</span>
          <span>FoodExpress</span>
        </div>
        <Link to="/cart" className="cart-icon">
          <i className="fas fa-shopping-cart"></i>
          Cart (<span id="cart-count">{totalItems}</span>)
          <span className="cart-badge" id="cart-badge">{totalItems}</span>
        </Link>
      </div>
    </header>
  );
};

export default Header;