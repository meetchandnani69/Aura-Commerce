import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowRight, MessageCircle } from 'lucide-react';

const Hero = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Emergent Labs-style animation with neon glow
      gsap.fromTo(
        titleRef.current,
        { 
          opacity: 0, 
          y: 40, 
          scale: 0.95,
          filter: 'blur(10px)'
        },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1.02,
          filter: 'blur(0px)',
          duration: 1.2,
          ease: 'power4.out',
          onComplete: () => {
            // Settle to normal scale with enhanced glow
            gsap.to(titleRef.current, {
              scale: 1,
              duration: 0.5,
              ease: 'power2.inOut'
            });
          }
        }
      );
      
      gsap.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 20, filter: 'blur(5px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1, delay: 0.4, ease: 'power3.out' }
      );
      
      gsap.fromTo(
        ctaRef.current.children,
        { opacity: 0, y: 20, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.8, delay: 0.7, stagger: 0.15, ease: 'back.out(1.2)' }
      );
    }, heroRef);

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
    <section ref={heroRef} className="hero-section" id="home">
      <div className="hero-gradient-bg"></div>
      <div className="hero-content">
        <h1 
          ref={titleRef} 
          className="hero-title"
          data-text="We Build, Automate & Scale Your Digital Presence"
        >
          We Build, Automate & Scale Your Digital Presence
        </h1>
        <p ref={subtitleRef} className="hero-subtitle">
          AI-powered websites, marketing & automation for modern businesses
        </p>
        <div ref={ctaRef} className="hero-cta">
          <button className="btn-primary cursor-hover-cta" onClick={handleConsultationClick}>
            Get Free Consultation
            <ArrowRight size={20} />
          </button>
          <button className="btn-secondary cursor-hover-cta" onClick={handleWhatsAppClick}>
            <MessageCircle size={20} />
            Talk on WhatsApp
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;