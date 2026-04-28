import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formState, setFormState] = useState('idle'); // idle, sending, success

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormState('sending');
    setTimeout(() => {
      setFormState('success');
      e.target.reset();
    }, 1500);
  };

  const openWhatsApp = () => {
    window.open('https://wa.me/1234567890', '_blank');
  };

  return (
    <div className="contact-page">
      <section className="contact-hero section-padding">
        <div className="container text-center">
          <h1 className="h1">Get in Touch</h1>
          <p>Have questions or special requests? We'd love to hear from you!</p>
        </div>
      </section>

      <section className="contact-content section-padding">
        <div className="container grid grid-cols-2">
          <div className="contact-info fade-in">
            <h2 className="h2 mb-lg">Contact Information</h2>
            <p className="mb-xl">
              Feel free to reach out via the form, or use our direct contact methods below. 
              We usually respond within a few hours during business days.
            </p>

            <div className="contact-methods">
              <div className="method-item">
                <div className="method-icon"><Phone size={24} /></div>
                <div className="method-text">
                  <h3>Phone</h3>
                  <p>+1 234 567 890</p>
                </div>
              </div>
              <div className="method-item">
                <div className="method-icon"><Mail size={24} /></div>
                <div className="method-text">
                  <h3>Email</h3>
                  <p>hello@bestcake.com</p>
                </div>
              </div>
              <div className="method-item">
                <div className="method-icon"><MapPin size={24} /></div>
                <div className="method-text">
                  <h3>Our Kitchen</h3>
                  <p>123 Baker's Lane, Sweet City, SC 12345</p>
                </div>
              </div>
            </div>

            <div className="whatsapp-box mt-xl">
              <h3 className="mb-md">Quick Order via WhatsApp</h3>
              <p className="mb-md">Want to place a quick order or ask a quick question? Message us directly!</p>
              <button className="btn btn-whatsapp" onClick={openWhatsApp}>
                <MessageCircle size={20} /> Chat on WhatsApp
              </button>
            </div>
          </div>

          <div className="contact-form-box fade-in">
            {formState === 'success' ? (
              <div className="form-success-msg text-center">
                <div className="success-icon mb-md">
                  <Send size={48} className="text-primary" />
                </div>
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out. We'll get back to you shortly.</p>
                <button className="btn btn-secondary mt-lg" onClick={() => setFormState('idle')}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input type="text" id="name" placeholder="John Doe" required />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Your Email</label>
                  <input type="email" id="email" placeholder="john@example.com" required />
                </div>
                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input type="text" id="subject" placeholder="Question about cakes" required />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" placeholder="How can we help you today?" required></textarea>
                </div>
                <button type="submit" className="btn btn-primary full-width" disabled={formState === 'sending'}>
                  {formState === 'sending' ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="contact-map section-padding">
        <div className="container">
          <div className="map-placeholder">
            <p>Interactive Map Integration</p>
            <span>Located in the heart of Sweet City</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
