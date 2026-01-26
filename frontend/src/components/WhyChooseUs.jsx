import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, TrendingUp, DollarSign, Headphones, Zap } from 'lucide-react';
import useTextReveal from '../hooks/useTextReveal';

gsap.registerPlugin(ScrollTrigger);

const reasons = [
  {
    icon: Sparkles,
    title: 'AI-Powered Solutions',
    description: 'Leverage cutting-edge AI to automate and optimize your business operations.',
  },
  {
    icon: TrendingUp,
    title: 'Results-Driven Strategy',
    description: 'Data-backed strategies that deliver measurable growth and ROI.',
  },
  {
    icon: DollarSign,
    title: 'Affordable & Scalable',
    description: 'Flexible pricing plans that grow with your business needs.',
  },
  {
    icon: Zap,
    title: 'One-Stop Digital Solution',
    description: 'Everything from websites to marketing, all under one roof.',
  },
  {
    icon: Headphones,
    title: 'Personalized Support',
    description: 'Dedicated support team to guide you every step of the way.',
  },
];

const WhyChooseUs = () => {
  const sectionRef = useRef(null);
  const itemsRef = useRef([]);

  // Initialize text reveal
  useTextReveal();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        itemsRef.current,
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.2,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            end: 'top 30%',
            scrub: 1,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="why-section">
      <div className="why-container">
        <h2 className="section-title reveal-text reveal-on-scroll reveal-heading">Why Choose Aura Commerce</h2>
        <p className="section-subtitle reveal-text reveal-on-scroll reveal-delay-1">Your trusted partner for digital success</p>
        <div className="why-grid">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div
                key={index}
                ref={(el) => (itemsRef.current[index] = el)}
                className="why-item"
              >
                <div className="why-icon">
                  <Icon size={28} />
                </div>
                <div className="why-content">
                  <h3 className="why-title">{reason.title}</h3>
                  <p className="why-description">{reason.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;