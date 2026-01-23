import React, { useEffect } from 'react';
import useTextReveal from '../hooks/useTextReveal';

/**
 * Text Reveal Animation Demo
 * Emergent Labs Style
 * 
 * USAGE EXAMPLES:
 * 
 * 1. Basic reveal on page load:
 *    <h1 className="reveal-text">Your Text</h1>
 * 
 * 2. Reveal with delay (staggered):
 *    <h1 className="reveal-text reveal-delay-1">First</h1>
 *    <h2 className="reveal-text reveal-delay-2">Second</h2>
 *    <p className="reveal-text reveal-delay-3">Third</p>
 * 
 * 3. Scroll-triggered reveal:
 *    <h1 className="reveal-text reveal-on-scroll">Appears on scroll</h1>
 * 
 * 4. Heading with enhanced glow:
 *    <h1 className="reveal-text reveal-heading">Glowing Title</h1>
 * 
 * 5. With pulse effect:
 *    <h1 className="reveal-text reveal-pulse">Pulsing Glow</h1>
 * 
 * 6. Combining features:
 *    <h1 className="reveal-text reveal-on-scroll reveal-delay-2 reveal-heading reveal-pulse">
 *      Full Featured
 *    </h1>
 */

const TextRevealDemo = () => {
  // Initialize text reveal animation system
  useTextReveal();

  return (
    <div style={{ padding: '100px 20px', maxWidth: '1200px', margin: '0 auto' }}>
      
      {/* Example 1: Immediate reveal on load */}
      <section style={{ marginBottom: '100px', textAlign: 'center' }}>
        <h1 className="reveal-text reveal-heading" style={{ fontSize: '48px', marginBottom: '20px' }}>
          Immediate Reveal
        </h1>
        <p className="reveal-text reveal-delay-1" style={{ fontSize: '18px', color: 'rgba(255,255,255,0.8)' }}>
          This text appears immediately when the page loads
        </p>
      </section>

      {/* Example 2: Staggered reveals */}
      <section style={{ marginBottom: '100px', textAlign: 'center' }}>
        <h2 className="reveal-text" style={{ fontSize: '36px', marginBottom: '20px' }}>
          Staggered Animation
        </h2>
        <p className="reveal-text reveal-delay-1" style={{ fontSize: '18px', marginBottom: '15px' }}>
          First line appears (delay: 0.2s)
        </p>
        <p className="reveal-text reveal-delay-2" style={{ fontSize: '18px', marginBottom: '15px' }}>
          Second line appears (delay: 0.4s)
        </p>
        <p className="reveal-text reveal-delay-3" style={{ fontSize: '18px', marginBottom: '15px' }}>
          Third line appears (delay: 0.6s)
        </p>
        <p className="reveal-text reveal-delay-4" style={{ fontSize: '18px' }}>
          Fourth line appears (delay: 0.8s)
        </p>
      </section>

      {/* Example 3: Scroll-triggered */}
      <section style={{ marginBottom: '100px', textAlign: 'center' }}>
        <h2 className="reveal-text reveal-on-scroll reveal-heading" style={{ fontSize: '36px', marginBottom: '20px' }}>
          Scroll to Reveal
        </h2>
        <p className="reveal-text reveal-on-scroll reveal-delay-1" style={{ fontSize: '18px' }}>
          This text animates when you scroll to it
        </p>
      </section>

      {/* Example 4: With pulse glow */}
      <section style={{ marginBottom: '100px', textAlign: 'center' }}>
        <h2 className="reveal-text reveal-heading reveal-pulse" style={{ fontSize: '36px', marginBottom: '20px' }}>
          Pulsing Glow Effect
        </h2>
        <p className="reveal-text reveal-delay-1" style={{ fontSize: '18px' }}>
          The heading has a continuous pulsing glow
        </p>
      </section>

      {/* Example 5: Multiple scroll sections */}
      <div style={{ height: '500px' }}></div>
      <section style={{ marginBottom: '100px', textAlign: 'center' }}>
        <h2 className="reveal-text reveal-on-scroll reveal-heading" style={{ fontSize: '36px', marginBottom: '20px' }}>
          Another Scroll Section
        </h2>
        <p className="reveal-text reveal-on-scroll reveal-delay-1" style={{ fontSize: '18px', marginBottom: '15px' }}>
          Each section can have its own scroll trigger
        </p>
        <p className="reveal-text reveal-on-scroll reveal-delay-2" style={{ fontSize: '18px' }}>
          With independent staggered delays
        </p>
      </section>

    </div>
  );
};

export default TextRevealDemo;
