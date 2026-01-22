import React from 'react';
import { ArrowRight } from 'lucide-react';
import './Hero.css';

export const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero-section">
      <div className="container">
        <div className="hero-content">
          <h1 className="brand-display hero-title">
            Your vision,
            <br />
            beautifully
            <br />
            realized
          </h1>
          <p className="body-large hero-description">
            We create stunning portfolio websites and frontend experiences for creatives who deserve a strong online presence.
          </p>
          <div className="hero-cta-group">
            <button onClick={scrollToContact} className="btn-primary">
              Start Your Project <ArrowRight size={18} style={{ marginLeft: '8px' }} />
            </button>
          </div>
        </div>
      </div>
      <div className="hero-decoration"></div>
    </section>
  );
};