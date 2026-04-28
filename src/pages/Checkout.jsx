import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ChevronLeft, CheckCircle, Package, CreditCard, Truck } from 'lucide-react';
import './Checkout.css';

const Checkout = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [isOrdered, setIsOrdered] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    notes: ''
  });

  const deliveryFee = 5.00;
  const total = cartTotal + deliveryFee;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate order processing
    setTimeout(() => {
      setIsOrdered(true);
      clearCart();
    }, 1500);
  };

  if (cart.length === 0 && !isOrdered) {
    navigate('/products');
    return null;
  }

  if (isOrdered) {
    return (
      <div className="checkout-page section-padding">
        <div className="container text-center order-success fade-in">
          <div className="success-icon">
            <CheckCircle size={80} />
          </div>
          <h1 className="h2">Order Confirmed!</h1>
          <p>Thank you for your order, {formData.name}! We've received your request and will start preparing your fresh treats right away.</p>
          <div className="order-details-box mt-xl">
            <p><strong>Order ID:</strong> #BC-{Math.floor(Math.random() * 100000)}</p>
            <p><strong>Estimated Delivery:</strong> Within 2 hours</p>
          </div>
          <Link to="/" className="btn btn-primary mt-xl">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page section-padding">
      <div className="container">
        <Link to="/cart" className="back-link">
          <ChevronLeft size={20} /> Back to Cart
        </Link>
        <h1 className="h2 mb-xl">Checkout</h1>

        <div className="checkout-grid">
          <div className="checkout-form-container">
            <form onSubmit={handleSubmit} className="checkout-form">
              <h3>Shipping Details</h3>
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input 
                  type="text" id="name" name="name" 
                  value={formData.name} onChange={handleInputChange} 
                  placeholder="John Doe" required 
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input 
                    type="tel" id="phone" name="phone" 
                    value={formData.phone} onChange={handleInputChange} 
                    placeholder="+1 234 567 890" required 
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="city">City</label>
                  <input 
                    type="text" id="city" name="city" 
                    value={formData.city} onChange={handleInputChange} 
                    placeholder="Sweet City" required 
                  />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="address">Delivery Address</label>
                <textarea 
                  id="address" name="address" 
                  value={formData.address} onChange={handleInputChange} 
                  placeholder="Street name, Building No, Landmark" required 
                ></textarea>
              </div>
              <div className="form-group">
                <label htmlFor="notes">Order Notes (Optional)</label>
                <textarea 
                  id="notes" name="notes" 
                  value={formData.notes} onChange={handleInputChange} 
                  placeholder="Special instructions for delivery..."
                ></textarea>
              </div>

              <div className="payment-method mt-lg">
                <h3>Payment Method</h3>
                <div className="payment-option active">
                  <CreditCard size={20} />
                  <span>Cash on Delivery</span>
                  <div className="radio-circle"></div>
                </div>
                <p className="payment-info">Currently, we only support Cash on Delivery for maximum convenience.</p>
              </div>

              <button type="submit" className="btn btn-primary full-width mt-xl">
                Place Order (${total.toFixed(2)})
              </button>
            </form>
          </div>

          <div className="order-summary-container">
            <div className="summary-card">
              <h3>Your Order</h3>
              <div className="order-items-list">
                {cart.map(item => (
                  <div key={item.id} className="order-item-mini">
                    <img src={item.image} alt={item.name} />
                    <div className="mini-details">
                      <p className="mini-name">{item.name}</p>
                      <p className="mini-meta">Qty: {item.quantity} × ${item.price.toFixed(2)}</p>
                    </div>
                    <span className="mini-total">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="summary-totals">
                <div className="summary-line">
                  <span>Subtotal</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="summary-line">
                  <span>Delivery</span>
                  <span>${deliveryFee.toFixed(2)}</span>
                </div>
                <div className="summary-line grand-total">
                  <span>Grand Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
              <div className="checkout-perks">
                <div className="perk">
                  <Package size={18} /> <span>Eco-friendly packaging</span>
                </div>
                <div className="perk">
                  <Truck size={18} /> <span>Contactless delivery</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
