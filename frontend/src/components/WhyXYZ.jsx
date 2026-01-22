import React from 'react';
import { Clock, Award, Users, Target } from 'lucide-react';
import './WhyXYZ.css';

export const WhyXYZ = () => {
  const reasons = [
    {
      icon: <Clock size={32} />,
      title: 'Speed & Efficiency',
      description: 'Fast turnaround without compromising quality. We respect your time and deadlines.'
    },
    {
      icon: <Award size={32} />,
      title: 'Quality-First Approach',
      description: 'Clean, maintainable code built with industry best practices. Every pixel matters.'
    },
    {
      icon: <Users size={32} />,
      title: 'Creative-Focused',
      description: 'We understand creative professionals. Your portfolio deserves to shine.'
    },
    {
      icon: <Target size={32} />,
      title: 'Tech-Agnostic',
      description: 'We choose the right technology for your needs, not what\'s trendy. Results matter.'
    }
  ];

  return (
    <section id="why-xyz" className="why-section space-top-120 space-bottom-120">
      <div className="container">
        <div className="section-header">
          <h2 className="heading-1">Why choose XYZ</h2>
          <p className="body-large section-subtitle">
            We\'re not just developers. We\'re your partners in building a powerful online presence.
          </p>
        </div>
        
        <div className="reasons-grid">
          {reasons.map((reason, index) => (
            <div key={index} className="reason-card">
              <div className="reason-icon-wrapper">
                <div className="reason-icon">{reason.icon}</div>
              </div>
              <h3 className="heading-3 reason-title">{reason.title}</h3>
              <p className="body-medium reason-description">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};