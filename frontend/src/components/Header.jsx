import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import './Header.css';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="header">
      <div className="container">
        <nav className="nav-container">
          <div className="logo" onClick={() => scrollToSection('hero')}>
            <span className="logo-text">XYZ</span>
          </div>
          
          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
            <button onClick={() => scrollToSection('services')} className="nav-link">
              Services
            </button>
            <button onClick={() => scrollToSection('process')} className="nav-link">
              Process
            </button>
            <button onClick={() => scrollToSection('why-xyz')} className="nav-link">
              Why XYZ
            </button>
            <button onClick={() => scrollToSection('about')} className="nav-link">
              About
            </button>
            <button onClick={() => scrollToSection('contact')} className="btn-primary nav-cta">
              Get Started
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
};