import React from 'react';
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        {/* Figma design nalli iro thara ondu chikka icon mattu hesaru */}
        <span className="logo-icon">e</span> Elementum
      </div>
      
      <ul className="nav-links">
        <li>Home</li>
        <li>Studio</li>
        <li>Services</li>
        <li>Contact</li>
        <li>FAQs</li>
      </ul>

      <div className="menu-icon">
        &#9776; {/* Idu simple menu (hamburger) icon */}
      </div>
    </nav>
  );
}

export default Navbar;