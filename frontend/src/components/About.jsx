import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import useTextReveal from '../hooks/useTextReveal';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const aboutRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);

  // Initialize text reveal system
  useTextReveal();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageRef.current,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          scrollTrigger: {
            trigger: aboutRef.current,
            start: 'top 80%',
            end: 'top 50%',
            scrub: 1,
          },
        }
      );
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          scrollTrigger: {
            trigger: aboutRef.current,
            start: 'top 80%',
            end: 'top 50%',
            scrub: 1,
          },
        }
      );
    }, aboutRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={aboutRef} className="about-section" id="about">
      <div className="about-container">
        <div ref={imageRef} className="about-image">
          <div className="founder-image-container">
            <div className="founder-glow"></div>
            <img 
              src="https://customer-assets.emergentagent.com/job_aura-agency/artifacts/ymvcb0ik_IMG_5252.HEIC"
              alt="Founder of Aura Commerce"
              className="founder-photo"
            />
          </div>
        </div>
        <div ref={contentRef} className="about-content">
          <h2 className="section-title reveal-text reveal-on-scroll reveal-heading">Meet the Founder</h2>
          <h3 className="founder-name reveal-text reveal-on-scroll reveal-delay-1">Meet Chandnani</h3>
          <p className="founder-title reveal-text reveal-on-scroll reveal-delay-2">Founder & CEO, Aura Commerce</p>
          <p className="about-text reveal-text reveal-on-scroll reveal-delay-3">
            Hi, I'm <span className="highlight">Meet Chandnani</span>, the founder of <span className="highlight">Aura Commerce</span> — a digital agency built on the belief that every business deserves a powerful online presence.
          </p>
          <p className="about-text reveal-text reveal-on-scroll reveal-delay-4">
            I'm passionate about blending <span className="highlight">AI automation</span>, cutting-edge web design, and performance marketing to help businesses grow faster and smarter.
          </p>
          <p className="about-text">
            My mission is simple: empower businesses with the tools, strategies, and automation they need to scale effortlessly in the digital world.
          </p>
          <p className="about-text">
            Whether it's building stunning websites, running high-converting ad campaigns, or deploying AI agents for customer support — I'm here to make it happen.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;