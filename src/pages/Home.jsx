import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, ShieldCheck, Truck, Clock } from 'lucide-react';
import { products, testimonials } from '../data/products';
import './Home.css';

const Home = () => {
  const featuredProducts = products.slice(0, 3);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-container">
          <div className="hero-content fade-in">
            <span className="hero-subtitle">Premium Homemade Goodness</span>
            <h1 className="h1">Fresh Homemade Goodness Delivered to You</h1>
            <p>From our kitchen to your table. Experience the warmth of traditional recipes made with the finest organic ingredients.</p>
            <div className="hero-btns">
              <Link to="/products" className="btn btn-primary">
                Shop Now <ArrowRight size={18} />
              </Link>
              <Link to="/about" className="btn btn-secondary">
                Our Story
              </Link>
            </div>
          </div>
          <div className="hero-image fade-in" style={{ animationDelay: '0.2s' }}>
            <img 
              src="https://images.unsplash.com/photo-1535141192574-5d4897c826a0?auto=format&fit=crop&q=80&w=800" 
              alt="Delicious homemade cake" 
              className="floating"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features section-padding">
        <div className="container grid grid-cols-4">
          <div className="feature-card">
            <ShieldCheck className="text-primary" size={32} />
            <h3>100% Organic</h3>
            <p>Only the finest natural ingredients used.</p>
          </div>
          <div className="feature-card">
            <Clock className="text-primary" size={32} />
            <h3>Freshly Baked</h3>
            <p>Made to order for maximum freshness.</p>
          </div>
          <div className="feature-card">
            <Truck className="text-primary" size={32} />
            <h3>Fast Delivery</h3>
            <p>Safe and swift delivery to your home.</p>
          </div>
          <div className="feature-card">
            <Star className="text-primary" size={32} />
            <h3>Top Quality</h3>
            <p>Traditional recipes you can trust.</p>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-products section-padding">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="h2">Our Best Sellers</h2>
            <p>Explore our most loved homemade treats.</p>
          </div>
          <div className="grid grid-cols-3">
            {featuredProducts.map(product => (
              <div key={product.id} className="featured-card">
                <div className="card-image">
                  <img src={product.image} alt={product.name} />
                  <span className="card-category">{product.category}</span>
                </div>
                <div className="card-info">
                  <h3>{product.name}</h3>
                  <div className="card-meta">
                    <span className="price">${product.price.toFixed(2)}</span>
                    <span className="rating"><Star size={14} fill="currentColor" /> {product.rating}</span>
                  </div>
                  <Link to={`/product/${product.id}`} className="btn btn-secondary full-width">
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-xl">
            <Link to="/products" className="btn btn-primary">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials section-padding">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="h2">What Our Customers Say</h2>
          </div>
          <div className="grid grid-cols-3">
            {testimonials.map(item => (
              <div key={item.id} className="testimonial-card">
                <div className="stars">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill={i < item.rating ? "var(--color-primary)" : "none"} color="var(--color-primary)" />
                  ))}
                </div>
                <p>"{item.text}"</p>
                <div className="user-info">
                  <img src={item.avatar} alt={item.name} />
                  <span>{item.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
