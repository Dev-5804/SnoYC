import React from 'react';
import { Lightbulb, MessageSquare, Code, Rocket } from 'lucide-react';
import './Process.css';

export const Process = () => {
  const steps = [
    {
      number: '01',
      icon: <Lightbulb size={28} />,
      title: 'Discovery',
      description: 'We start by understanding your vision, goals, and requirements. Every project begins with clarity.'
    },
    {
      number: '02',
      icon: <MessageSquare size={28} />,
      title: 'Planning',
      description: 'Detailed project roadmap, timeline, and technical approach. You\'ll know exactly what to expect.'
    },
    {
      number: '03',
      icon: <Code size={28} />,
      title: 'Development',
      description: 'Building your website with clean code, modern practices, and regular progress updates.'
    },
    {
      number: '04',
      icon: <Rocket size={28} />,
      title: 'Launch & Support',
      description: 'Smooth deployment and ongoing support to ensure everything runs perfectly.'
    }
  ];

  return (
    <section id="process" className="process-section space-top-120 space-bottom-120">
      <div className="container">
        <div className="section-header">
          <h2 className="heading-1">How we work</h2>
          <p className="body-large section-subtitle">
            A transparent, efficient process designed for your peace of mind
          </p>
        </div>
        
        <div className="process-grid">
          {steps.map((step, index) => (
            <div key={index} className="process-step">
              <div className="step-number">{step.number}</div>
              <div className="step-content">
                <div className="step-icon">{step.icon}</div>
                <h3 className="heading-3 step-title">{step.title}</h3>
                <p className="body-medium step-description">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};