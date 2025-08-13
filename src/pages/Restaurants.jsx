import React from "react";
import { Link } from "react-router-dom";
import './Restaurants.css';
import Footer from "./Footer";

function Restaurants() {
  return (
    <>
      <nav className="navbar">
        <ul className="nav-list">
          <li>
            <div className="logo-container">
              <img src="/image/hat2.png" alt="Logo" className="logo" />
              <span className="logo-text">RestFood</span>
            </div>
          </li>
          <li><Link to="/" className="nav-link"><button className="nav-button">HOME</button></Link></li>
          <li><Link to="/cart" className="nav-link"><button className="nav-button">Menu</button></Link></li>
          <li><Link to="/orders" className="nav-link"><button className="nav-button">Cart</button></Link></li>
          <li><Link to="/restaurants" className="nav-link"><button className="nav-button">Contact</button></Link></li>
          <li><Link to="/checkout" className="nav-link"><button className="nav-button">Login</button></Link></li>
        </ul>
      </nav>

      <div className="contact-container">
        <h1>Contact Us</h1>
        <div className="divider"></div>

        <div className="contact-wrapper">
          <div className="contact-info">
            <h2>QuickBite - Vishrambag, Sangli</h2>
            <p><strong>Address:</strong> Near XYZ Landmark, Vishrambag, Sangli, Maharashtra</p>
            <p><strong>Phone:</strong> +91-9876543210</p>
            <p><strong>Email:</strong> support@quickbite.in</p>
            <p><strong>Hours:</strong> 10:00 AM – 11:00 PM (Mon–Sun)</p>
          </div>

          <div className="contact-form">
            <form>
              <input type="text" placeholder="Your Name" required />
              <input type="email" placeholder="Your Email" required />
              <textarea placeholder="Your Message" rows="5" required></textarea>
              <button type="submit">Send Message</button>
            </form>
          </div>
        </div>

        <div className="map-container">
          <h3>Find Us on Google Maps</h3>
          <iframe
            title="QuickBite Sangli Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.1582642713247!2d74.58158241530097!3d16.854124988395725!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc11c46c479e7cb%3A0x8f127a1b6a2e6c72!2sHaldiram%20Hotel%2C%20Sangli!5e0!3m2!1sen!2sin!4v1722534679281!5m2!1sen!2sin"
            width="100%"
            height="350"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
          />
        </div>
      </div>
      <Footer/>
    </>
  );
}

export default Restaurants;
