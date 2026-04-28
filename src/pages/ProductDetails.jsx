import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, ShoppingCart, Star, Plus, Minus, CheckCircle, Info } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  useEffect(() => {
    const foundProduct = products.find(p => p.id === parseInt(id));
    if (foundProduct) {
      setProduct(foundProduct);
    } else {
      navigate('/products');
    }
  }, [id, navigate]);

  if (!product) return null;

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  return (
    <div className="product-details-page section-padding">
      <div className="container">
        <Link to="/products" className="back-link">
          <ChevronLeft size={20} /> Back to Products
        </Link>

        <div className="product-detail-grid">
          <div className="product-detail-image">
            <img src={product.image} alt={product.name} className="fade-in" />
            <div className="image-thumbnails">
              <img src={product.image} alt="Thumbnail 1" className="active" />
              {/* In a real app, we'd have multiple images in the product data */}
              <div className="thumbnail-placeholder"></div>
              <div className="thumbnail-placeholder"></div>
            </div>
          </div>

          <div className="product-detail-content fade-in">
            <div className="product-badge">{product.category}</div>
            <h1 className="h2">{product.name}</h1>
            
            <div className="product-rating">
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill={i < Math.floor(product.rating) ? "var(--color-primary)" : "none"} color="var(--color-primary)" />
                ))}
              </div>
              <span className="review-count">({product.reviews} customer reviews)</span>
            </div>

            <div className="product-price">${product.price.toFixed(2)}</div>

            <p className="short-desc">{product.description}</p>

            <div className="purchase-controls">
              <div className="quantity-selector">
                <button onClick={() => setQuantity(prev => Math.max(1, prev - 1))} aria-label="Decrease quantity">
                  <Minus size={18} />
                </button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(prev => prev + 1)} aria-label="Increase quantity">
                  <Plus size={18} />
                </button>
              </div>
              <button className="btn btn-primary add-to-cart-btn" onClick={handleAddToCart}>
                <ShoppingCart size={20} /> Add to Cart
              </button>
            </div>

            <div className="product-tabs">
              <div className="tabs-header">
                <button 
                  className={activeTab === 'description' ? 'active' : ''} 
                  onClick={() => setActiveTab('description')}
                >
                  Description
                </button>
                <button 
                  className={activeTab === 'ingredients' ? 'active' : ''} 
                  onClick={() => setActiveTab('ingredients')}
                >
                  Ingredients
                </button>
                <button 
                  className={activeTab === 'prep' ? 'active' : ''} 
                  onClick={() => setActiveTab('prep')}
                >
                  Preparation
                </button>
              </div>
              
              <div className="tab-content">
                {activeTab === 'description' && (
                  <div className="fade-in">
                    <p>{product.description}</p>
                    <ul className="info-list">
                      <li><CheckCircle size={16} className="text-primary" /> Homemade with love</li>
                      <li><CheckCircle size={16} className="text-primary" /> Organic ingredients</li>
                      <li><CheckCircle size={16} className="text-primary" /> No preservatives</li>
                    </ul>
                  </div>
                )}
                {activeTab === 'ingredients' && (
                  <div className="fade-in">
                    <p>Our products are made with the highest quality ingredients:</p>
                    <ul className="ingredients-list">
                      {product.ingredients.map((ing, idx) => (
                        <li key={idx}>{ing}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {activeTab === 'prep' && (
                  <div className="fade-in">
                    <div className="info-box">
                      <Info size={20} className="text-primary" />
                      <p>{product.prepNotes}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
