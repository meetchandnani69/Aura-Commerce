import React, { useEffect, useRef, useState } from 'react';

const CustomCursor = () => {
  const cursorDotRef = useRef(null);
  const cursorOutlineRef = useRef(null);
  const [cursorState, setCursorState] = useState({
    hovering: false,
    type: 'default',
    text: ''
  });
  
  // Position tracking with smooth interpolation
  const mousePos = useRef({ x: 0, y: 0 });
  const cursorPos = useRef({ x: 0, y: 0 });
  const cursorDotPos = useRef({ x: 0, y: 0 });
  const requestRef = useRef(null);

  useEffect(() => {
    // Disable custom cursor on mobile/tablet devices
    const isMobile = window.innerWidth <= 1024;
    if (isMobile) {
      return; // Don't initialize cursor on mobile
    }
    let targetElement = null;

    // Handle mouse move
    const handleMouseMove = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      
      // Check for magnetic elements
      const magneticElements = document.querySelectorAll('.cursor-hover-cta, .cursor-hover-service, .cursor-hover-link');
      let isMagnetic = false;

      magneticElements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const distance = Math.hypot(
          e.clientX - (rect.left + rect.width / 2),
          e.clientY - (rect.top + rect.height / 2)
        );

        if (distance < 100) {
          isMagnetic = true;
          targetElement = el;
          const magnetStrength = Math.max(0, 1 - distance / 100);
          mousePos.current = {
            x: e.clientX + (rect.left + rect.width / 2 - e.clientX) * magnetStrength * 0.3,
            y: e.clientY + (rect.top + rect.height / 2 - e.clientY) * magnetStrength * 0.3
          };
        }
      });

      if (!isMagnetic) {
        targetElement = null;
      }
    };

    // Handle hover states
    const handleMouseEnter = (e) => {
      // Check if target exists and has the closest method
      if (!e.target || typeof e.target.closest !== 'function') {
        return;
      }

      if (e.target.closest('.cursor-hover-cta')) {
        setCursorState({ hovering: true, type: 'cta', text: 'CLICK' });
      } else if (e.target.closest('.cursor-hover-service')) {
        setCursorState({ hovering: true, type: 'service', text: 'VIEW' });
      } else if (e.target.closest('.cursor-hover-link')) {
        setCursorState({ hovering: true, type: 'link', text: '' });
      } else if (e.target.closest('a, button')) {
        setCursorState({ hovering: true, type: 'button', text: '' });
      }
    };

    const handleMouseLeave = (e) => {
      // Check if we're leaving an interactive element
      if (!e.target || typeof e.target.closest !== 'function') {
        return;
      }

      const isInteractive = e.target.closest('.cursor-hover-cta, .cursor-hover-service, .cursor-hover-link, a, button');
      if (isInteractive) {
        setCursorState({ hovering: false, type: 'default', text: '' });
      }
    };

    // Smooth animation loop with spring physics
    const animate = () => {
      // Smooth interpolation for outline (slower, trailing effect)
      const ease = 0.15;
      cursorPos.current.x += (mousePos.current.x - cursorPos.current.x) * ease;
      cursorPos.current.y += (mousePos.current.y - cursorPos.current.y) * ease;

      // Faster interpolation for dot (more responsive)
      const dotEase = 0.4;
      cursorDotPos.current.x += (mousePos.current.x - cursorDotPos.current.x) * dotEase;
      cursorDotPos.current.y += (mousePos.current.y - cursorDotPos.current.y) * dotEase;

      // Apply transforms
      if (cursorOutlineRef.current) {
        cursorOutlineRef.current.style.transform = 
          `translate3d(${cursorPos.current.x}px, ${cursorPos.current.y}px, 0) translate(-50%, -50%)`;
      }

      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = 
          `translate3d(${cursorDotPos.current.x}px, ${cursorDotPos.current.y}px, 0) translate(-50%, -50%)`;
      }

      requestRef.current = requestAnimationFrame(animate);
    };

    // Event listeners
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseover', handleMouseEnter, { passive: true, capture: true });
    document.addEventListener('mouseout', handleMouseLeave, { passive: true, capture: true });

    // Start animation loop
    requestRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseEnter, true);
      document.removeEventListener('mouseout', handleMouseLeave, true);
      
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, []);

  return (
    <>
      {/* Inner Dot - Fast, responsive */}
      <div
        ref={cursorDotRef}
        className={`cursor-dot ${cursorState.hovering ? 'cursor-dot-active' : ''} cursor-dot-${cursorState.type}`}
      />
      
      {/* Outer Ring - Slow, trailing */}
      <div
        ref={cursorOutlineRef}
        className={`cursor-outline ${cursorState.hovering ? 'cursor-outline-active' : ''} cursor-outline-${cursorState.type}`}
      >
        {cursorState.text && (
          <span className="cursor-label">{cursorState.text}</span>
        )}
      </div>
    </>
  );
};

export default CustomCursor;