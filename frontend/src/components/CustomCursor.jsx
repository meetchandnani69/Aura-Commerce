import React, { useEffect, useRef, useState } from 'react';

const CustomCursor = () => {
  const dotRef = useRef(null);
  const circleRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);
  const [cursorText, setCursorText] = useState('');
  
  // Use refs for smooth animation without re-renders
  const positionRef = useRef({ x: 0, y: 0 });
  const requestRef = useRef(null);

  useEffect(() => {
    const moveCursor = (e) => {
      positionRef.current = { x: e.clientX, y: e.clientY };
      
      // Cancel previous animation frame
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
      
      // Use requestAnimationFrame for smooth 60fps animation
      requestRef.current = requestAnimationFrame(() => {
        if (dotRef.current && circleRef.current) {
          const { x, y } = positionRef.current;
          dotRef.current.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
          circleRef.current.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
        }
      });
    };

    const handleMouseOver = (e) => {
      if (e.target.closest('.cursor-hover-cta')) {
        setIsHovering(true);
        setCursorText('Click');
      } else if (e.target.closest('.cursor-hover-service')) {
        setIsHovering(true);
        setCursorText('View');
      } else if (e.target.closest('.cursor-hover-link')) {
        setIsHovering(true);
        setCursorText('');
      } else {
        setIsHovering(false);
        setCursorText('');
      }
    };

    window.addEventListener('mousemove', moveCursor, { passive: true });
    document.addEventListener('mouseover', handleMouseOver, { passive: true });

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseover', handleMouseOver);
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="custom-cursor-dot"
        style={{
          left: 0,
          top: 0,
        }}
      />
      <div
        ref={circleRef}
        className={`custom-cursor-circle ${isHovering ? 'cursor-hovering' : ''}`}
        style={{
          left: 0,
          top: 0,
        }}
      >
        {cursorText && <span className="cursor-text">{cursorText}</span>}
      </div>
    </>
  );
};

export default CustomCursor;