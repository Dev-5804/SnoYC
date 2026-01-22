import React from 'react';
import { Layout, Palette, Wrench, Zap } from 'lucide-react';
import './Services.css';

export const Services = () => {
  const services = [
    {
      icon: <Palette size={32} />,
      title: 'Portfolio Websites',
      description: 'Custom-built portfolio sites that showcase your work beautifully. Perfect for photographers, designers, and creative professionals.'
    },
    {
      icon: <Layout size={32} />,
      title: 'Frontend Development',
      description: 'Modern, responsive frontend experiences using the latest technologies. Clean code, smooth animations, perfect across all devices.'
    },
    {
      icon: <Wrench size={32} />,
      title: 'Website Updates & Fixes',
      description: 'Quick bug fixes, design updates, and feature additions to your existing website. Keep your site fresh and functional.'
    },
    {
      icon: <Zap size={32} />,
      title: 'Full-Stack Solutions',
      description: 'Complete web applications with database integration. From concept to deployment, we handle the entire development process.'
    }
  ];

  return (
    <section id="services" className="services-section space-top-120 space-bottom-120">
      <div className="container">
        <div className="section-header">
          <h2 className="heading-1">What we do</h2>
          <p className="body-large section-subtitle">
            Specialized services for creatives who need a powerful online presence
          </p>
        </div>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3 className="heading-3 service-title">{service.title}</h3>
              <p className="body-medium service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};