import React from 'react';
import { Heart, Sparkles } from 'lucide-react';
import './About.css';

export const About = () => {
  return (
    <section id="about" className="about-section space-top-120 space-bottom-120">
      <div className="container">
        <div className="about-content">
          <div className="about-header">
            <h2 className="heading-1">About XYZ</h2>
          </div>
          
          <div className="about-body">
            <div className="about-main">
              <p className="body-large about-text">
                XYZ is a web development agency built on a simple belief: <strong>every creative professional deserves a website that does justice to their work.</strong>
              </p>
              
              <p className="body-medium about-text">
                We specialize in creating portfolio websites and frontend experiences for photographers, designers, and creative individuals who need more than just a template—they need a digital presence that reflects their unique style and professionalism.
              </p>
              
              <p className="body-medium about-text">
                Our approach combines speed, quality, and a genuine understanding of what creatives need online. We don't believe in one-size-fits-all solutions. Every project is treated as unique, with technology choices driven by your specific requirements, not trends.
              </p>
            </div>
            
            <div className="about-values">
              <div className="value-item">
                <div className="value-icon">
                  <Heart size={24} />
                </div>
                <div className="value-content">
                  <h3 className="heading-3">Built for Creatives</h3>
                  <p className="body-small">We understand your world. Your portfolio is your livelihood, and we treat it that way.</p>
                </div>
              </div>
              
              <div className="value-item">
                <div className="value-icon">
                  <Sparkles size={24} />
                </div>
                <div className="value-content">
                  <h3 className="heading-3">No Compromise</h3>
                  <p className="body-small">Fast delivery and high quality aren't mutually exclusive. We deliver both, every time.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};