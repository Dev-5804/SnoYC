import React, { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';
import './Contact.css';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill in all fields');
      return;
    }

    setIsSubmitting(true);
    
    // Mock submission (will be replaced with actual API call)
    setTimeout(() => {
      console.log('Form submitted:', formData);
      toast.success('Message sent successfully! We\'ll get back to you soon.');
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setFormData({ name: '', email: '', message: '' });
        setIsSubmitted(false);
      }, 3000);
    }, 1000);
  };

  return (
    <section id="contact" className="contact-section space-top-120 space-bottom-120">
      <div className="container">
        <div className="contact-wrapper">
          <div className="contact-info">
            <h2 className="heading-1">Let's build something amazing</h2>
            <p className="body-large contact-description">
              Ready to elevate your online presence? Tell us about your project and let's create something exceptional together.
            </p>
            
            <div className="contact-features">
              <div className="contact-feature">
                <CheckCircle size={20} className="feature-check" />
                <span className="body-medium">Free initial consultation</span>
              </div>
              <div className="contact-feature">
                <CheckCircle size={20} className="feature-check" />
                <span className="body-medium">Response within 24 hours</span>
              </div>
              <div className="contact-feature">
                <CheckCircle size={20} className="feature-check" />
                <span className="body-medium">No obligation quote</span>
              </div>
            </div>
          </div>
          
          <div className="contact-form-wrapper">
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="John Doe"
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="john@example.com"
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="message" className="form-label">Tell us about your project</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="form-textarea"
                    placeholder="I need a portfolio website for..."
                    rows="6"
                    required
                  />
                </div>
                
                <button 
                  type="submit" 
                  className="btn-primary submit-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : (
                    <>
                      Send Message <Send size={18} style={{ marginLeft: '8px' }} />
                    </>
                  )}
                </button>
              </form>
            ) : (
              <div className="success-message">
                <CheckCircle size={64} className="success-icon" />
                <h3 className="heading-3">Message Sent!</h3>
                <p className="body-medium">We'll get back to you within 24 hours.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};