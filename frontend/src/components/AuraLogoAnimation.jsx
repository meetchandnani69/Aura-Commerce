import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const AuraLogoAnimation = ({ onComplete }) => {
  const logoRef = useRef(null);
  const [animationComplete, setAnimationComplete] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        onComplete: () => {
          setAnimationComplete(true);
          if (onComplete) onComplete();
        }
      });

      // Slide in from left to right
      timeline.fromTo(
        '.logo-letter',
        {
          x: -100,
          opacity: 0,
          rotateY: -90
        },
        {
          x: 0,
          opacity: 1,
          rotateY: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out'
        }
      );

      // Grow the middle bar of last A
      timeline.to(
        '.growth-arrow',
        {
          scaleY: 2,
          y: -20,
          duration: 0.8,
          ease: 'power2.out'
        },
        '-=0.3'
      );

      // Add glow effect
      timeline.to(
        '.logo-letter',
        {
          textShadow: '0 0 20px rgba(139, 92, 246, 0.8), 0 0 40px rgba(139, 92, 246, 0.5)',
          duration: 0.5,
          ease: 'power2.inOut'
        },
        '-=0.4'
      );

    }, logoRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div ref={logoRef} className="aura-logo-container">
      <div className="aura-logo">
        <span className="logo-letter">A</span>
        <span className="logo-letter">U</span>
        <span className="logo-letter">R</span>
        <span className="logo-letter logo-letter-last">
          A
          <span className="growth-arrow"></span>
        </span>
      </div>
    </div>
  );
};

export default AuraLogoAnimation;
