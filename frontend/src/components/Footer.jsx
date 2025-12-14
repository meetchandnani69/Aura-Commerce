import React from 'react';
import { Facebook, Instagram, Twitter, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <img 
              src="https://customer-assets.emergentagent.com/job_aura-agency/artifacts/76zaf5pw_aura%20logo-03.png" 
              alt="Aura Commerce Logo" 
              className="footer-logo"
            />
            <p className="footer-tagline">Smart Digital Growth Powered by AI & Strategy</p>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#home" className="cursor-hover-link">Home</a></li>
              <li><a href="#about" className="cursor-hover-link">About</a></li>
              <li><a href="#services" className="cursor-hover-link">Services</a></li>
              <li><a href="#contact" className="cursor-hover-link">Contact</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Services</h4>
            <ul className="footer-links">
              <li>Website Development</li>
              <li>Social Media Marketing</li>
              <li>WhatsApp AI Agent</li>
              <li>Meta Ads</li>
              <li>Branding</li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Connect</h4>
            <div className="social-icons">
              <a href="https://facebook.com/auracommerce" target="_blank" rel="noopener noreferrer" className="social-icon cursor-hover-link"><Facebook size={20} /></a>
              <a href="https://instagram.com/auracommerce" target="_blank" rel="noopener noreferrer" className="social-icon cursor-hover-link"><Instagram size={20} /></a>
              <a href="https://twitter.com/auracommerce" target="_blank" rel="noopener noreferrer" className="social-icon cursor-hover-link"><Twitter size={20} /></a>
              <a href="https://linkedin.com/company/auracommerce" target="_blank" rel="noopener noreferrer" className="social-icon cursor-hover-link"><Linkedin size={20} /></a>
              <a href="mailto:officeofaura@gmail.com" className="social-icon cursor-hover-link"><Mail size={20} /></a>
            </div>
            <p className="footer-website">
              <a href="https://auracommerce.in" target="_blank" rel="noopener noreferrer" className="cursor-hover-link">
                www.auracommerce.in
              </a>
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2025 Aura Commerce. All rights reserved.</p>
          <p>Visit us at <a href="https://auracommerce.in" target="_blank" rel="noopener noreferrer" className="cursor-hover-link">auracommerce.in</a></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;