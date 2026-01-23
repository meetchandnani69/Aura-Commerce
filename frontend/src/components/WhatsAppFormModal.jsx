import React, { useState } from 'react';
import { X, Send } from 'lucide-react';

const WhatsAppFormModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    service: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Format WhatsApp message
    const whatsappMessage = `
🔔 *New Inquiry from Website*

👤 *Name:* ${formData.name}
📱 *Mobile:* ${formData.mobile}
🎯 *Service/Requirement:* ${formData.service}
${formData.message ? `💬 *Message:* ${formData.message}` : ''}

_Sent via Aura Commerce Website_
    `.trim();

    // WhatsApp redirect URL
    const phoneNumber = '917202096982'; // Your WhatsApp number
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;
    
    // Redirect to WhatsApp
    window.open(whatsappUrl, '_blank');
    
    // Close modal and reset form
    setFormData({ name: '', mobile: '', service: '', message: '' });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="whatsapp-form-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose}>
          <X size={24} />
        </button>
        
        <div className="whatsapp-form-header">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" 
            alt="WhatsApp" 
            className="whatsapp-modal-logo"
          />
          <h2 className="whatsapp-form-title">Get Free Consultation on WhatsApp</h2>
          <p className="whatsapp-form-subtitle">Fill the form below and we'll connect with you instantly</p>
        </div>

        <form className="whatsapp-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Mobile Number *</label>
            <input
              type="tel"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              placeholder="+91 XXXXX XXXXX"
              required
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Service / Requirement *</label>
            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
              required
              className="form-select"
            >
              <option value="">Select a service</option>
              <option value="Website Design & Development">Website Design & Development</option>
              <option value="Website Care & Support">Website Care & Support</option>
              <option value="Social Media Marketing">Social Media Marketing</option>
              <option value="WhatsApp AI Agent">WhatsApp AI Agent</option>
              <option value="Meta Ads (Facebook & Instagram)">Meta Ads (Facebook & Instagram)</option>
              <option value="Branding & Creative Services">Branding & Creative Services</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Message (Optional)</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us more about your requirements..."
              className="form-textarea"
              rows="4"
            />
          </div>

          <button type="submit" className="btn-primary whatsapp-submit-btn">
            <Send size={20} />
            Continue to WhatsApp
          </button>

          <p className="whatsapp-form-note">
            You'll be redirected to WhatsApp with your details pre-filled
          </p>
        </form>
      </div>
    </div>
  );
};

export default WhatsAppFormModal;
