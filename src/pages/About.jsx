import React from 'react';
import { Award, Users, Heart, Leaf } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <section className="about-hero section-padding">
        <div className="container">
          <div className="about-hero-content text-center fade-in">
            <h1 className="h1">Our Sweet Story</h1>
            <p>From a small home kitchen to your favorite treats, discover the passion behind Best Cake.</p>
          </div>
        </div>
      </section>

      <section className="about-story section-padding">
        <div className="container grid grid-cols-2">
          <div className="story-image fade-in">
            <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800" alt="Baking process" />
          </div>
          <div className="story-text fade-in">
            <h2 className="h2">Where it all began</h2>
            <p>
              It started with a simple whisk and a family recipe passed down through three generations. 
              Founded in 2018, Best Cake was born out of a desire to bring back the authentic, 
              heartwarming taste of truly homemade treats.
            </p>
            <p>
              We believe that food should not only taste good but also feel good. That's why we meticulously 
              source every ingredient—from the organic flour in our cakes to the wild honey from local apiaries.
            </p>
            <div className="story-stats">
              <div className="stat">
                <h3>5+</h3>
                <span>Years Experience</span>
              </div>
              <div className="stat">
                <h3>10k+</h3>
                <span>Happy Customers</span>
              </div>
              <div className="stat">
                <h3>50+</h3>
                <span>Product Varieties</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-values section-padding">
        <div className="container">
          <h2 className="h2 text-center mb-xl">Our Core Values</h2>
          <div className="grid grid-cols-4">
            <div className="value-card">
              <div className="value-icon"><Heart size={32} /></div>
              <h3>Made with Love</h3>
              <p>Every product is handcrafted with care and attention to detail.</p>
            </div>
            <div className="value-card">
              <div className="value-icon"><Leaf size={32} /></div>
              <h3>100% Natural</h3>
              <p>No artificial flavors, preservatives, or hidden chemicals.</p>
            </div>
            <div className="value-card">
              <div className="value-icon"><Award size={32} /></div>
              <h3>Quality First</h3>
              <p>We never compromise on the quality of our ingredients or processes.</p>
            </div>
            <div className="value-card">
              <div className="value-icon"><Users size={32} /></div>
              <h3>Community</h3>
              <p>Supporting local farmers and bee keepers in every batch.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-team section-padding">
        <div className="container text-center">
          <h2 className="h2">Meet Our Founders</h2>
          <p className="mb-xl">The passionate souls behind every recipe.</p>
          <div className="grid grid-cols-2">
            <div className="team-member">
              <img src="https://i.pravatar.cc/300?u=anna" alt="Anna - Master Baker" />
              <h3>Anna Baker</h3>
              <p>Master Baker & Founder</p>
            </div>
            <div className="team-member">
              <img src="https://i.pravatar.cc/300?u=john" alt="John - Honey Specialist" />
              <h3>John Sweet</h3>
              <p>Honey Specialist & Co-Founder</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
