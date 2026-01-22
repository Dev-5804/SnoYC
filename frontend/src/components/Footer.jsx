import React from 'react';
import { Mail, ExternalLink } from 'lucide-react';
import './Footer.css';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-main">
            <div className="footer-brand">
              <h3 className="footer-logo">XYZ</h3>
              <p className="footer-tagline body-medium">
                Crafting beautiful web experiences for creative professionals.
              </p>
            </div>
            
            <div className="footer-links">
              <div className="footer-column">
                <h4 className="footer-heading">Navigation</h4>
                <nav className="footer-nav">
                  <button onClick={() => scrollToSection('services')} className="footer-link">Services</button>
                  <button onClick={() => scrollToSection('process')} className="footer-link">Process</button>
                  <button onClick={() => scrollToSection('why-xyz')} className="footer-link">Why XYZ</button>
                  <button onClick={() => scrollToSection('about')} className="footer-link">About</button>
                </nav>
              </div>
              
              <div className="footer-column">
                <h4 className="footer-heading">Get in Touch</h4>
                <div className="footer-contact">
                  <button onClick={() => scrollToSection('contact')} className="footer-contact-item">
                    <Mail size={18} />
                    <span>Start a Project</span>
                    <ExternalLink size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p className="footer-copyright body-small">
              © {currentYear} XYZ. All rights reserved.
            </p>
            <p className="footer-made body-small">
              Built with precision and care.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};