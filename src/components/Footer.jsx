// components/Footer.jsx
import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Brand Section */}
        <div className="footer-brand">
          <h2>FoodExpress</h2>
          <p>Delicious food delivered to your doorstep. Order from the best restaurants in town and enjoy quick delivery right to your home or office.</p>
          
          {/* Contact Info Box */}
          <div className="contact-info">
            <div className="contact-item">
              <span className="contact-icon">📍</span>
              <span>123 Food Street, City, State 12345</span>
            </div>
            <div className="contact-item">
              <span className="contact-icon">📞</span>
              <span>+1 234 567 890</span>
            </div>
            <div className="contact-item">
              <span className="contact-icon">📧</span>
              <span>info@foodexpress.com</span>
            </div>
          </div>
        </div>

        {/* Quick Links Section */}
        <div className="quick-links">
          <div className="links-column">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li><a href="/"><span className="link-icon">🏠</span> Home</a></li>
              <li><a href="/menu"><span className="link-icon">📋</span> Menu</a></li> {/* Assuming a menu page */}
              <li><a href="/offers"><span className="link-icon">🎁</span> Offers</a></li> {/* Assuming an offers page */}
              <li><a href="/about"><span className="link-icon">👥</span> About Us</a></li> {/* Assuming an about page */}
              <li><a href="/contact"><span className="link-icon">📞</span> Contact</a></li> {/* Assuming a contact page */}
            </ul>
          </div>

          <div className="links-column">
            <h3>Categories</h3>
            <ul className="footer-links">
              <li><a href="/?category=burgers"><span className="link-icon">🍔</span> Burgers</a></li>
              <li><a href="/?category=pizza"><span className="link-icon">🍕</span> Pizza</a></li>
              <li><a href="/?category=asian"><span className="link-icon">🍜</span> Asian Food</a></li>
              <li><a href="/?category=desserts"><span className="link-icon">🍦</span> Desserts</a></li>
              <li><a href="/?category=beverages"><span className="link-icon">☕</span> Beverages</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="footer-container">
        <div className="newsletter">
          <h3>Subscribe to Our Newsletter</h3>
          <form className="newsletter-form" action="subscribe.php" method="POST"> {/* PHP backend for subscribe */}
            <input type="email" name="email" className="newsletter-input" placeholder="Enter your email address" required />
            <button type="submit" className="newsletter-btn">Subscribe</button>
          </form>
        </div>
      </div>

      {/* Social Media Links */}
      <div className="footer-container">
        <div className="social-links">
          <a href="#" className="social-link" title="Facebook"><i className="fab fa-facebook"></i></a>
          <a href="#" className="social-link" title="Instagram"><i className="fab fa-instagram"></i></a>
          <a href="#" className="social-link" title="Twitter"><i className="fab fa-twitter"></i></a>
          <a href="#" className="social-link" title="YouTube"><i className="fab fa-youtube"></i></a>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="footer-bottom">
        <p>&copy; 2023 FoodExpress. All rights reserved. | Designed with ❤️ for food lovers</p>
      </div>
    </footer>
  );
};

export default Footer;