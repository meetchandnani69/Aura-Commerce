import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code, Shield, Share2, MessageSquare, Target, Palette } from 'lucide-react';
import useTextReveal from '../hooks/useTextReveal';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Code,
    title: 'Website Design & Development',
    description: 'Business websites, landing pages, e-commerce, and ongoing website care & maintenance.',
  },
  {
    icon: Shield,
    title: 'Website Care & Support',
    description: 'Speed optimization, security, backups, monthly updates, and technical support.',
  },
  {
    icon: Share2,
    title: 'Social Media Marketing',
    description: 'Instagram & Facebook management, content strategy, reels, creatives, and growth optimization.',
  },
  {
    icon: MessageSquare,
    title: 'WhatsApp AI Agent',
    description: 'AI auto-reply, lead handling, 24/7 customer support automation, and business system integration.',
  },
  {
    icon: Target,
    title: 'Meta Ads (Facebook & Instagram)',
    description: 'Lead generation, sales ads, retargeting campaigns, and funnel setup & optimization.',
  },
  {
    icon: Palette,
    title: 'Branding & Creative Services',
    description: 'Brand identity, logo design, social media creatives, and visual storytelling.',
  },
];

const Services = () => {
  const servicesRef = useRef(null);
  const cardsRef = useRef([]);

  // Initialize text reveal system
  useTextReveal();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          scrollTrigger: {
            trigger: servicesRef.current,
            start: 'top 70%',
            end: 'top 30%',
            scrub: 1,
          },
        }
      );
    }, servicesRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={servicesRef} className="services-section" id="services">
      <div className="services-container">
        <h2 className="section-title reveal-text reveal-on-scroll reveal-heading">Our Services</h2>
        <p className="section-subtitle reveal-text reveal-on-scroll reveal-delay-1">AI-powered solutions to grow your business</p>
        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                ref={(el) => (cardsRef.current[index] = el)}
                className="service-card cursor-hover-service"
              >
                <div className="service-icon">
                  <Icon size={32} />
                </div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;