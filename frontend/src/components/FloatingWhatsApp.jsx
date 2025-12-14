import React from 'react';
import { MessageCircle } from 'lucide-react';

const FloatingWhatsApp = () => {
  const handleWhatsAppClick = () => {
    // WhatsApp number with country code
    const phoneNumber = '917202096982';
    const whatsappUrl = `https://wa.me/${phoneNumber}`;
    
    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="floating-whatsapp" onClick={handleWhatsAppClick}>
      <div className="floating-whatsapp-pulse"></div>
      <MessageCircle size={28} strokeWidth={2} />
    </div>
  );
};

export default FloatingWhatsApp;