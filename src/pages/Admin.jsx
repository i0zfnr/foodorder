// pages/Admin.jsx
import React from 'react';

const Admin = () => {
  return (
    <div className="admin-container" style={{ maxWidth: '800px', margin: '50px auto', padding: '20px', background: '#fff', borderRadius: '10px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
      <h1 style={{ textAlign: 'center', color: '#333', marginBottom: '30px' }}>📊 Admin Panel</h1>
      <nav style={{ textAlign: 'center' }}>
        <a href="/admin_orders.php" style={{ textDecoration: 'none', color: '#e23744', fontSize: '1.2em', margin: '0 15px', transition: 'color 0.3s' }}>View Orders</a>
        <span style={{ color: '#ccc' }}> | </span>
        <a href="/admin_products.php" style={{ textDecoration: 'none', color: '#e23744', fontSize: '1.2em', margin: '0 15px', transition: 'color 0.3s' }}>Manage Products</a>
      </nav>
      <p style={{ textAlign: 'center', marginTop: '30px', color: '#666' }}>
        These links will direct you to the PHP backend administration pages.
      </p>
    </div>
  );
};

export default Admin;