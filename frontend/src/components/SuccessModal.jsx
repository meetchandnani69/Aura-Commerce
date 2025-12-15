import React from 'react';
import { CheckCircle, X } from 'lucide-react';

const SuccessModal = ({ isOpen, onClose, email, phone }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="success-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose}>
          <X size={24} />
        </button>
        
        <div className="success-icon">
          <CheckCircle size={64} />
        </div>
        
        <h2 className="success-title">Done! Thank You! 🎉</h2>
        
        <p className="success-message">
          We've received your inquiry and our team will connect with you shortly.
        </p>
        
        <div className="success-details">
          <div className="detail-item">
            <span className="detail-label">Email:</span>
            <span className="detail-value">{email}</span>
          </div>
          {phone && (
            <div className="detail-item">
              <span className="detail-label">Phone:</span>
              <span className="detail-value">{phone}</span>
            </div>
          )}
        </div>
        
        <div className="success-timeline">
          <p className="timeline-text">
            <strong>Response Time:</strong> Within 24 hours
          </p>
        </div>
        
        <div className="success-urgent">
          <p className="urgent-text">Need immediate assistance?</p>
          <a 
            href="https://wa.me/917202096982" 
            target="_blank" 
            rel="noopener noreferrer"
            className="whatsapp-btn"
          >
            WhatsApp Us Now
          </a>
        </div>
        
        <button className="close-modal-btn" onClick={onClose}>
          Got it, Thanks!
        </button>
      </div>
    </div>
  );
};

export default SuccessModal;
