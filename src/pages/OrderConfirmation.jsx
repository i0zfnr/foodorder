// pages/OrderConfirmation.jsx
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const OrderConfirmation = () => {
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const savedOrder = localStorage.getItem('currentOrder');
    if (savedOrder) {
      setOrder(JSON.parse(savedOrder));
      localStorage.removeItem('currentOrder'); // Clear after displaying
    }
  }, []);

  if (!order) {
    return (
      <div className="order-confirmation-container" style={{ maxWidth: '800px', margin: '50px auto', padding: '40px', textAlign: 'center', background: '#fff', borderRadius: '10px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
        <h2 style={{ color: '#e74c3c', fontSize: '2.5rem', marginBottom: '20px' }}>Order Not Found</h2>
        <p style={{ color: '#666', fontSize: '1.1rem', marginBottom: '30px' }}>
          It seems like there's no recent order to display.
        </p>
        <Link to="/" className="shop-btn" style={{ display: 'inline-block', padding: '12px 30px', background: '#e23744', color: 'white', borderRadius: '25px', textDecoration: 'none', fontWeight: 'bold', transition: 'all 0.3s' }}>
          <i className="fas fa-utensils"></i> Go to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="order-confirmation-container" style={{ maxWidth: '800px', margin: '50px auto', padding: '40px', textAlign: 'center', background: '#fff', borderRadius: '10px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
      <i className="fas fa-check-circle" style={{ fontSize: '5rem', color: '#28a745', marginBottom: '20px' }}></i>
      <h1 style={{ color: '#28a745', fontSize: '3rem', marginBottom: '15px' }}>Order Placed Successfully!</h1>
      <p style={{ color: '#666', fontSize: '1.2rem', marginBottom: '10px' }}>
        Thank you for your order, <strong>{order.customer.name}</strong>!
      </p>
      <p style={{ color: '#666', fontSize: '1.1rem', marginBottom: '20px' }}>
        Your order <strong>#{order.orderId}</strong> has been confirmed and will be delivered to <strong>{order.customer.address}</strong> soon.
      </p>

      <div style={{ borderTop: '1px solid #eee', paddingTop: '20px', marginTop: '30px', textAlign: 'left' }}>
        <h3 style={{ color: '#333', marginBottom: '15px' }}>Order Details:</h3>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {order.items.map((item, index) => (
            <li key={index} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px dotted #eee' }}>
              <span>{item.name} (x{item.quantity})</span>
              <span>RM {(item.price * item.quantity).toFixed(2)}</span>
            </li>
          ))}
          <li style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', fontWeight: 'bold', color: '#e23744' }}>
            <span>Total:</span>
            <span>RM {order.total}</span>
          </li>
        </ul>
      </div>

      <Link to="/" className="shop-btn" style={{ display: 'inline-block', marginTop: '40px', padding: '12px 30px', background: '#e23744', color: 'white', borderRadius: '25px', textDecoration: 'none', fontWeight: 'bold', transition: 'all 0.3s' }}>
        <i className="fas fa-home"></i> Back to Home
      </Link>
    </div>
  );
};

export default OrderConfirmation;