import React from 'react';
import { Link } from 'react-router-dom';
import { Cake, Camera, Globe, Send, Mail, Phone, MapPin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <Cake size={32} className="text-primary" />
            <span>Best Cake</span>
          </Link>
          <p className="footer-description">
            Fresh homemade goodness delivered to your doorstep. We specialize in artisanal cakes, pure raw honey, and crispy banana chips.
          </p>
          <div className="footer-socials">
            <a href="#" aria-label="Instagram"><Camera size={20} /></a>
            <a href="#" aria-label="Facebook"><Globe size={20} /></a>
            <a href="#" aria-label="Twitter"><Send size={20} /></a>
          </div>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h3>Contact Info</h3>
          <ul>
            <li><MapPin size={18} /> 123 Baker's Lane, Sweet City</li>
            <li><Phone size={18} /> +1 234 567 890</li>
            <li><Mail size={18} /> hello@bestcake.com</li>
          </ul>
        </div>

        <div className="footer-newsletter">
          <h3>Newsletter</h3>
          <p>Subscribe to get special offers and new product alerts.</p>
          <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Your email address" required />
            <button type="submit" className="btn btn-primary">Join</button>
          </form>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {currentYear} Best Cake. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
