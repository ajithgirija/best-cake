import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, Cake } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { clsx } from 'clsx';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { cartCount } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className={clsx('navbar', isScrolled && 'navbar-scrolled')}>
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <Cake size={32} className="text-primary" />
          <span>Best Cake</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="navbar-desktop">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={clsx('nav-link', location.pathname === link.path && 'active')}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/cart" className="nav-cart-btn">
            <ShoppingCart size={24} />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <div className="navbar-mobile-controls">
          <Link to="/cart" className="nav-cart-btn mobile-cart">
            <ShoppingCart size={24} />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>
          <button className="navbar-toggle" onClick={toggleMenu} aria-label="Toggle menu">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Nav Overlay */}
        <nav className={clsx('navbar-mobile', isOpen && 'is-open')}>
          <div className="navbar-mobile-links">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={clsx('mobile-nav-link', location.pathname === link.path && 'active')}
                onClick={closeMenu}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
