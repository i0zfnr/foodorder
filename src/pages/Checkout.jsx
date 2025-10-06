// pages/Checkout.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Checkout = ({ cart, updateCart }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    postcode: '',
    instructions: '',
    payment: 'cash',
    cardNumber: '',
    expiry: '',
    cvv: '',
    cardName: '',
  });
  const [showCardDetails, setShowCardDetails] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (cart.length === 0) {
      // Optionally redirect to cart or home if cart is empty
      // navigate('/cart');
    }
  }, [cart, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePaymentChange = (e) => {
    const { value } = e.target;
    setFormData(prev => ({ ...prev, payment: value }));
    setShowCardDetails(value === 'card');
  };

  const validateForm = () => {
    setErrorMessage(''); // Clear previous errors

    if (!formData.name.trim()) {
      setErrorMessage('Please enter your full name');
      return false;
    }
    if (!formData.phone.trim() || !/^\d{10,}$/.test(formData.phone.replace(/\D/g, ''))) {
      setErrorMessage('Please enter a valid phone number');
      return false;
    }
    if (!formData.email.trim() || !/^\S+@\S+\.\S+$/.test(formData.email)) {
      setErrorMessage('Please enter a valid email address');
      return false;
    }
    if (!formData.address.trim()) {
      setErrorMessage('Please enter your delivery address');
      return false;
    }
    if (!formData.city.trim()) {
      setErrorMessage('Please enter your city');
      return false;
    }
    if (!formData.postcode.trim()) {
      setErrorMessage('Please enter your postcode');
      return false;
    }

    if (formData.payment === 'card') {
      if (!formData.cardNumber.replace(/\s/g, '') || formData.cardNumber.replace(/\s/g, '').length < 16) {
        setErrorMessage('Please enter a valid card number');
        return false;
      }
      if (!formData.expiry || !/^\d{2}\/\d{2}$/.test(formData.expiry)) {
        setErrorMessage('Please enter a valid expiry date (MM/YY)');
        return false;
      }
      if (!formData.cvv || formData.cvv.length < 3) {
        setErrorMessage('Please enter a valid CVV');
        return false;
      }
      if (!formData.cardName.trim()) {
        setErrorMessage('Please enter the name on your card');
        return false;
      }
    }
    return true;
  };

  const processOrder = async () => {
    if (cart.length === 0) {
      setErrorMessage('Your cart is empty. Please add items before placing an order.');
      return;
    }

    setIsProcessing(true);
    setErrorMessage('');

    // Simulate API call
    setTimeout(() => {
      const order = {
        customer: {
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          address: formData.address,
          city: formData.city,
          postcode: formData.postcode,
          instructions: formData.instructions,
        },
        payment: formData.payment,
        items: cart,
        subtotal: subtotal.toFixed(2),
        deliveryFee: deliveryFee.toFixed(2),
        tax: tax.toFixed(2),
        total: total.toFixed(2),
        orderDate: new Date().toISOString(),
        orderId: 'FE' + Date.now(),
      };

      localStorage.setItem('currentOrder', JSON.stringify(order));
      updateCart([]); // Clear cart
      setIsProcessing(false);
      navigate('/order-confirmation');
    }, 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      processOrder();
    }
  };

  let subtotal = 0;
  cart.forEach(item => {
    subtotal += item.price * (item.quantity || 1);
  });
  const deliveryFee = 5.00;
  const taxRate = 0.06;
  const tax = subtotal * taxRate;
  const total = subtotal + deliveryFee + tax;

  return (
    <div className="checkout-container">
      <div className="checkout-header">
        <h1>Checkout</h1>
        <p>Complete your order with delivery information</p>
      </div>

      <div className="checkout-content">
        <div className="checkout-form-section">
          <form id="checkout-form" className="checkout-form" onSubmit={handleSubmit}>
            {errorMessage && (
              <div className="error-message">
                <i className="fas fa-exclamation-circle"></i>
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Customer Information */}
            <div className="form-section">
              <h2><i className="fas fa-user"></i> Customer Information</h2>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} required />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
              </div>
            </div>

            {/* Delivery Information */}
            <div className="form-section">
              <h2><i className="fas fa-truck"></i> Delivery Information</h2>
              <div className="form-group">
                <label htmlFor="address">Delivery Address *</label>
                <textarea id="address" name="address" rows="3" value={formData.address} onChange={handleChange} required></textarea>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="city">City *</label>
                  <input type="text" id="city" name="city" value={formData.city} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label htmlFor="postcode">Postcode *</label>
                  <input type="text" id="postcode" name="postcode" value={formData.postcode} onChange={handleChange} required />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="instructions">Delivery Instructions (Optional)</label>
                <textarea id="instructions" name="instructions" rows="2" value={formData.instructions} onChange={handleChange} placeholder="e.g., Leave at front door, call upon arrival"></textarea>
              </div>
            </div>

            {/* Payment Method */}
            <div className="form-section">
              <h2><i className="fas fa-credit-card"></i> Payment Method</h2>
              <div className="payment-methods">
                <div className="payment-method">
                  <input type="radio" id="cash" name="payment" value="cash" checked={formData.payment === 'cash'} onChange={handlePaymentChange} />
                  <label htmlFor="cash">
                    <i className="fas fa-money-bill-wave payment-icon"></i>
                    <span>Cash on Delivery</span>
                  </label>
                </div>
                <div className="payment-method">
                  <input type="radio" id="card" name="payment" value="card" checked={formData.payment === 'card'} onChange={handlePaymentChange} />
                  <label htmlFor="card">
                    <i className="fas fa-credit-card payment-icon"></i>
                    <span>Credit/Debit Card</span>
                  </label>
                </div>
                <div className="payment-method">
                  <input type="radio" id="online" name="payment" value="online" checked={formData.payment === 'online'} onChange={handlePaymentChange} />
                  <label htmlFor="online">
                    <i className="fas fa-mobile-alt payment-icon"></i>
                    <span>Online Payment</span>
                  </label>
                </div>
              </div>

              {/* Card Details (Hidden by default) */}
              {showCardDetails && (
                <div id="card-details" className="card-details">
                  <div className="form-group">
                    <label htmlFor="card-number">Card Number</label>
                    <input type="text" id="card-number" name="cardNumber" value={formData.cardNumber} onChange={handleChange} placeholder="1234 5678 9012 3456" required={showCardDetails} />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="expiry">Expiry Date</label>
                      <input type="text" id="expiry" name="expiry" value={formData.expiry} onChange={handleChange} placeholder="MM/YY" required={showCardDetails} />
                    </div>
                    <div className="form-group">
                      <label htmlFor="cvv">CVV</label>
                      <input type="text" id="cvv" name="cvv" value={formData.cvv} onChange={handleChange} placeholder="123" required={showCardDetails} />
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="card-name">Name on Card</label>
                    <input type="text" id="card-name" name="cardName" value={formData.cardName} onChange={handleChange} required={showCardDetails} />
                  </div>
                </div>
              )}
            </div>

            {/* Order Button */}
            <div className="form-actions">
              <button type="submit" className="place-order-btn" disabled={isProcessing}>
                {isProcessing ? (
                  <><i className="fas fa-spinner fa-spin"></i> Processing...</>
                ) : (
                  <><i className="fas fa-lock"></i> Place Order</>
                )}
              </button>
              <Link to="/cart" className="back-to-cart">
                <i className="fas fa-arrow-left"></i> Back to Cart
              </Link>
            </div>
          </form>
        </div>

        {/* Order Summary */}
        <div className="order-summary-section">
          <div className="order-summary-card">
            <h2>Order Summary</h2>
            <div id="checkout-items" className="checkout-items">
              {cart.length === 0 ? (
                <div className="empty-checkout">
                  <div className="empty-checkout-icon">🛒</div>
                  <h2>Your cart is empty</h2>
                  <p>Add some delicious food to your cart first!</p>
                  <Link to="/" className="shop-btn">
                    <i className="fas fa-utensils"></i> Start Shopping
                  </Link>
                </div>
              ) : (
                cart.map((item, index) => (
                  <div className="checkout-item" key={index}>
                    <img src={item.image} alt={item.name} className="checkout-item-image" />
                    <div className="checkout-item-details">
                      <h4>{item.name}</h4>
                      <div className="checkout-item-quantity">Quantity: {item.quantity || 1}</div>
                    </div>
                    <div className="checkout-item-price">RM {(item.price * (item.quantity || 1)).toFixed(2)}</div>
                  </div>
                ))
              )}
            </div>
            <div className="order-totals">
              <div className="summary-row">
                <span>Subtotal</span>
                <span id="subtotal">RM {subtotal.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Delivery Fee</span>
                <span id="delivery-fee">RM {deliveryFee.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Tax (6%)</span>
                <span id="tax">RM {tax.toFixed(2)}</span>
              </div>
              <div className="summary-row total">
                <span>Total</span>
                <span id="total">RM {total.toFixed(2)}</span>
              </div>
            </div>
            <div className="delivery-info">
              <i className="fas fa-shipping-fast"></i>
              <span>Estimated delivery: 30-45 minutes</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;