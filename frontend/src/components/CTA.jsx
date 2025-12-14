import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, MessageCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const CTA = () => {
  const ctaRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          scrollTrigger: {
            trigger: ctaRef.current,
            start: 'top 80%',
            end: 'top 50%',
            scrub: 1,
          },
        }
      );
    }, ctaRef);

    return () => ctx.revert();
  }, []);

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
    <section ref={ctaRef} className="cta-section">
      <div className="cta-gradient-bg"></div>
      <div ref={contentRef} className="cta-content">
        <h2 className="cta-title">Let's Grow Your Business</h2>
        <p className="cta-subtitle">
          Ready to take your digital presence to the next level? Get in touch with us today.
        </p>
        <div className="cta-buttons">
          <button className="btn-primary cursor-hover-cta" onClick={handleConsultationClick}>
            Get Free Consultation
            <ArrowRight size={20} />
          </button>
          <button 
            className="btn-secondary cursor-hover-cta whatsapp-pulse"
            onClick={handleWhatsAppClick}
          >
            <MessageCircle size={20} />
            Talk on WhatsApp
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTA;