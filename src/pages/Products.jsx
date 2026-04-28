import React, { useState, useMemo } from 'react';
import { Search, ShoppingCart, Star } from 'lucide-react';
import { products, categories } from '../data/products';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { clsx } from 'clsx';
import './Products.css';

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const { addToCart } = useCart();

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            product.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="products-page section-padding">
      <div className="container">
        <div className="products-header">
          <h1 className="h2">Our Homemade Selection</h1>
          <p>Discover our range of cakes, pure honey, and crispy banana chips.</p>
        </div>

        <div className="products-controls">
          <div className="category-tabs">
            {categories.map(category => (
              <button
                key={category}
                className={clsx('category-tab', selectedCategory === category && 'active')}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="search-bar">
            <Search size={20} className="search-icon" />
            <input 
              type="text" 
              placeholder="Search products..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-4">
            {filteredProducts.map(product => (
              <div key={product.id} className="product-card fade-in">
                <Link to={`/product/${product.id}`} className="product-image">
                  <img src={product.image} alt={product.name} />
                  <span className="product-category">{product.category}</span>
                </Link>
                <div className="product-info">
                  <Link to={`/product/${product.id}`}>
                    <h3>{product.name}</h3>
                  </Link>
                  <div className="product-meta">
                    <span className="price">${product.price.toFixed(2)}</span>
                    <span className="rating"><Star size={14} fill="currentColor" /> {product.rating}</span>
                  </div>
                  <button 
                    className="btn btn-primary full-width"
                    onClick={() => addToCart(product)}
                  >
                    <ShoppingCart size={18} /> Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-results text-center section-padding">
            <h3>No products found</h3>
            <p>Try adjusting your search or category filter.</p>
            <button className="btn btn-secondary mt-md" onClick={() => {setSelectedCategory("All"); setSearchQuery("");}}>
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
