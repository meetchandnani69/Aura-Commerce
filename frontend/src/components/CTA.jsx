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

  return (
    <section ref={ctaRef} className="cta-section">
      <div className="cta-gradient-bg"></div>
      <div ref={contentRef} className="cta-content">
        <h2 className="cta-title">Let's Grow Your Business</h2>
        <p className="cta-subtitle">
          Ready to take your digital presence to the next level? Get in touch with us today.
        </p>
        <div className="cta-buttons">
          <button className="btn-primary cursor-hover-cta">
            Get Free Consultation
            <ArrowRight size={20} />
          </button>
          <a
            href="https://wa.me/1234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary cursor-hover-cta whatsapp-pulse"
          >
            <MessageCircle size={20} />
            Talk on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTA;