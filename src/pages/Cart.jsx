// pages/Cart.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Cart = ({ cart, updateCart }) => {
  const navigate = useNavigate();

  const removeItem = (index) => {
    const newCart = cart.filter((_, i) => i !== index);
    updateCart(newCart);
  };

  const updateQuantity = (index, change) => {
    const newCart = cart.map((item, i) =>
      i === index
        ? { ...item, quantity: Math.max(1, (item.quantity || 1) + change) }
        : item
    );
    updateCart(newCart);
  };

  const clearCart = () => {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      updateCart([]);
    }
  };

  const proceedToCheckout = () => {
    if (cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    navigate('/checkout');
  };

  let subtotal = 0;
  const deliveryFee = 5.00;
  const taxRate = 0.06;

  cart.forEach(item => {
    subtotal += item.price * (item.quantity || 1);
  });

  const tax = subtotal * taxRate;
  const total = subtotal + deliveryFee + tax;

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h1>Your Shopping Cart</h1>
        <p>Review your items before checkout</p>
      </div>

      <div id="cart-content">
        {cart.length === 0 ? (
          <div className="empty-cart">
            <div className="empty-cart-icon">🛒</div>
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added any items to your cart yet.</p>
            <Link to="/" className="shop-btn">
              <i className="fas fa-utensils"></i> Start Shopping
            </Link>
          </div>
        ) : (
          <div className="cart-content">
            <div className="cart-items-section">
              <div className="cart-actions">
                <button className="clear-cart" onClick={clearCart}>
                  <i className="fas fa-trash-alt"></i> Clear Cart
                </button>
              </div>
              {cart.map((item, index) => (
                <div className="cart-item" key={index}>
                  <img src={item.image} alt={item.name} className="cart-item-image" />
                  <div className="cart-item-details">
                    <h3>{item.name}</h3>
                    <p>Fresh and delicious</p>
                  </div>
                  <div className="quantity-controls">
                    <button className="quantity-btn" onClick={() => updateQuantity(index, -1)}>-</button>
                    <span className="quantity">{item.quantity || 1}</span>
                    <button className="quantity-btn" onClick={() => updateQuantity(index, 1)}>+</button>
                  </div>
                  <div className="item-price">RM {(item.price * (item.quantity || 1)).toFixed(2)}</div>
                  <button className="remove-btn" onClick={() => removeItem(index)}>
                    <i className="fas fa-trash"></i> Remove
                  </button>
                </div>
              ))}
            </div>
            
            <div className="order-summary">
              <h2>Order Summary</h2>
              <div className="summary-row">
                <span>Subtotal ({cart.reduce((acc, item) => acc + (item.quantity || 1), 0)} items)</span>
                <span>RM {subtotal.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Delivery Fee</span>
                <span>RM {deliveryFee.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Tax (6%)</span>
                <span>RM {tax.toFixed(2)}</span>
              </div>
              <div className="summary-row total">
                <span>Total</span>
                <span>RM {total.toFixed(2)}</span>
              </div>
              
              <div className="delivery-info">
                <i className="fas fa-shipping-fast"></i> 
                Estimated delivery: 30-45 minutes
              </div>
              
              <button className="checkout-btn" onClick={proceedToCheckout}>
                <i className="fas fa-lock"></i> Proceed to Checkout
              </button>
              
              <div className="continue-shopping">
                <Link to="/">   
                  <i className="fas fa-arrow-left"></i> Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;