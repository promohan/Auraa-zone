import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaTwitter, FaWhatsapp } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer glass-panel">
      <div className="footer-container">
        <div className="footer-brand">
          <h2 className="footer-logo">AURAA <span>ZONE</span></h2>
          <p>Elevate your senses and completely escape reality at our premium therapeutic luxury family oasis.</p>
          <div className="social-icons">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaWhatsapp /></a>
          </div>
        </div>
        
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
          </ul>
        </div>

        <div className="footer-links">
          <h3>Our Services</h3>
          <ul>
            <li><Link to="/services">Thai Massage</Link></li>
            <li><Link to="/services">Swedish Massage</Link></li>
            <li><Link to="/services">Aroma Therapy</Link></li>
            <li><Link to="/services">Balinese Therapy</Link></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h3>Contact Info</h3>
          <p>#Sco 37, Sector 21c first floor, Chandigarh, near by axis bank</p>
          <p>Phone: +91 7087060555</p>
          <p>WhatsApp: +91 7087060555</p>
          <p>Email: jkumarchd08@gmail.com</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Auraa Zone Family Spa. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;