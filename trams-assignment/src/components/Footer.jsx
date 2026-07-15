import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer-container">
      {/* Top Subscribe Section */}
      <div className="subscribe-section">
        <h2 className="subscribe-title">
          Subscribe to<br />
          our newsletter
        </h2>
        <p className="subscribe-subtitle">To make your stay special and even more memorable</p>
        <button className="subscribe-btn">Subscribe Now</button>
      </div>

      <hr className="footer-divider" />

      {/* Bottom Links Section */}
      <div className="footer-links-grid">
        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li>Home</li>
            <li>Studio</li>
            <li>Service</li>
            <li>Blog</li>
          </ul>
        </div>
        
        <div className="footer-col">
          <h4>Terms & Policies</h4>
          <ul>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
            <li>Explore</li>
            <li>Accessibility</li>
          </ul>
        </div>
        
        <div className="footer-col">
          <h4>Follow Us</h4>
          <ul>
            <li>Instagram</li>
            <li>LinkedIn</li>
            <li>YouTube</li>
            <li>Twitter</li>
          </ul>
        </div>
        
        <div className="footer-col">
          <h4>Terms & Policies</h4>
          <ul>
            <li>1496W Fluton ste, STE<br/>2D Chicgo, IL 63867.</li>
            <li>(123) 456789000</li>
            <li>info@elementum.com</li>
          </ul>
        </div>
      </div>

      <div className="footer-copyright">
        <p>©2023 Elementum. All rights reserved</p>
      </div>
    </footer>
  );
}

export default Footer;