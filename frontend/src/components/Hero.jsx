import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';

const Hero = () => {
  const handleWhatsAppClick = () => {
    const phoneNumber = '917202096982';
    const whatsappUrl = `https://wa.me/${phoneNumber}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleConsultationClick = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-section" id="home">
      <div className="indian-pattern-overlay"></div>
      <div className="hero-content">
        <h1 className="hero-title-simple">
          We Build, Automate & Scale Your Digital Presence
        </h1>
        <p className="hero-subtitle-simple">
          AI-powered websites, marketing & automation for modern businesses
        </p>
        <div className="hero-cta">
          <button className="btn-primary" onClick={handleConsultationClick}>
            Get Free Consultation
            <ArrowRight size={20} />
          </button>
          <button className="btn-secondary" onClick={handleWhatsAppClick}>
            <MessageCircle size={20} />
            Talk on WhatsApp
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;