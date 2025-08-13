import React from "react";
import "./Footer.css";
import { Link } from "react-router-dom";
const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">

        {/* About Section */}
        <div className="footer-section about">
          <h2>FoodExpress</h2>
          <p>Your favorite meals delivered fast, hot, and fresh.</p>
        </div>

        {/* Quick Links */}
        <div className="footer-section links">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/menu" style={{"color":"#ccc"}}>Menu</Link></li>
            <li><Link to="/track-order "style={{"color":"#ccc"}}>Order Tracking</Link></li>
            <li><Link to="/offers"style={{"color":"#ccc"}}>Offers</Link></li>
            <li><Link to="/support"style={{"color":"#ccc"}}>Support</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-section contact">
          <h3>Contact</h3>
          <p>Email: support@foodexpress.com</p>
          <p>Phone: +1 (800) 123-4567</p>
          <p>123 Food Street, Flavor City</p>
        </div>

        {/* Social Media */}
        <div className="footer-section social">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <a href="#"><img src="/image/face1.png" alt="Facebook" /> <span style={{"color":"#ccc"}}>Facebook</span></a>
            <a href="#"><img src="/image/twiteer.png" alt="Twitter" /> <span style={{"color":"#ccc"}}>Twitter</span></a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        &copy; {new Date().getFullYear()} FoodExpress. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
