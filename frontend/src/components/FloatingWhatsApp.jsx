import React, { useState } from 'react';
import WhatsAppFormModal from './WhatsAppFormModal';

const FloatingWhatsApp = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleWhatsAppClick = () => {
    setIsModalOpen(true);
  };

  return (
    <>
      <WhatsAppFormModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
      
      <div className="floating-whatsapp" onClick={handleWhatsAppClick}>
        <div className="floating-whatsapp-pulse"></div>
        <img 
          src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" 
          alt="WhatsApp" 
          className="whatsapp-logo"
        />
      </div>
    </>
  );
};

export default FloatingWhatsApp;