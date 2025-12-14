import React from 'react';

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
      <img 
        src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" 
        alt="WhatsApp" 
        className="whatsapp-logo"
      />
    </div>
  );
};

export default FloatingWhatsApp;