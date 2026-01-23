// Text Reveal Animation System - Emergent Labs Style
// Usage: Add class "reveal-text" to any element
// Optional: Add "reveal-delay-1", "reveal-delay-2", etc. for staggered animations
// Optional: Add "reveal-on-scroll" for scroll-triggered animations

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const useTextReveal = () => {
  const hasInitialized = useRef(false);

  useEffect(() => {
    if (hasInitialized.current) return;
    hasInitialized.current = true;

    // Animate elements on page load (no scroll trigger)
    const immediateElements = document.querySelectorAll('.reveal-text:not(.reveal-on-scroll)');
    
    immediateElements.forEach((element) => {
      const delay = element.classList.contains('reveal-delay-1') ? 0.2 :
                   element.classList.contains('reveal-delay-2') ? 0.4 :
                   element.classList.contains('reveal-delay-3') ? 0.6 :
                   element.classList.contains('reveal-delay-4') ? 0.8 : 0;

      gsap.fromTo(
        element,
        {
          opacity: 0,
          y: 30,
          scale: 0.97,
          filter: 'blur(5px)'
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: 'blur(0px)',
          duration: 1,
          delay: delay,
          ease: 'cubic-bezier(0.4, 0, 0.2, 1)',
        }
      );
    });

    // Animate elements on scroll
    const scrollElements = document.querySelectorAll('.reveal-text.reveal-on-scroll');
    
    scrollElements.forEach((element) => {
      const delay = element.classList.contains('reveal-delay-1') ? 0.2 :
                   element.classList.contains('reveal-delay-2') ? 0.4 :
                   element.classList.contains('reveal-delay-3') ? 0.6 :
                   element.classList.contains('reveal-delay-4') ? 0.8 : 0;

      gsap.fromTo(
        element,
        {
          opacity: 0,
          y: 30,
          scale: 0.97,
          filter: 'blur(5px)'
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: 'blur(0px)',
          duration: 1,
          delay: delay,
          ease: 'cubic-bezier(0.4, 0, 0.2, 1)',
          scrollTrigger: {
            trigger: element,
            start: 'top 85%',
            end: 'top 60%',
            toggleActions: 'play none none none',
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);
};

export default useTextReveal;
