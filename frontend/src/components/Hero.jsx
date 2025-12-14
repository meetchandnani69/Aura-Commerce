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
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
      );
      gsap.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, delay: 0.3, ease: 'power3.out' }
      );
      gsap.fromTo(
        ctaRef.current.children,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.6, stagger: 0.2, ease: 'power3.out' }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="hero-section" id="home">
      <div className="hero-gradient-bg"></div>
      <div className="hero-content">
        <h1 ref={titleRef} className="hero-title">
          We Build, Automate & Scale Your Digital Presence
        </h1>
        <p ref={subtitleRef} className="hero-subtitle">
          AI-powered websites, marketing & automation for modern businesses
        </p>
        <div ref={ctaRef} className="hero-cta">
          <button className="btn-primary cursor-hover-cta">
            Get Free Consultation
            <ArrowRight size={20} />
          </button>
          <button className="btn-secondary cursor-hover-cta">
            <MessageCircle size={20} />
            Talk on WhatsApp
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;