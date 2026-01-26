import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Lightbulb, Hammer, Cpu, Rocket } from 'lucide-react';
import useTextReveal from '../hooks/useTextReveal';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    icon: Lightbulb,
    number: '01',
    title: 'Strategy',
    description: 'Understand your business goals and target audience.',
  },
  {
    icon: Hammer,
    number: '02',
    title: 'Build',
    description: 'Create powerful websites and digital assets.',
  },
  {
    icon: Cpu,
    number: '03',
    title: 'Automate',
    description: 'Deploy AI-powered automation for efficiency.',
  },
  {
    icon: Rocket,
    number: '04',
    title: 'Scale',
    description: 'Optimize and scale your digital presence.',
  },
];

const Process = () => {
  const processRef = useRef(null);
  const stepsRef = useRef([]);
  const lineRef = useRef(null);

  // Initialize text reveal
  useTextReveal();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.5,
          scrollTrigger: {
            trigger: processRef.current,
            start: 'top 60%',
            end: 'bottom 40%',
            scrub: 1,
          },
        }
      );
      gsap.fromTo(
        stepsRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          scrollTrigger: {
            trigger: processRef.current,
            start: 'top 70%',
            end: 'top 30%',
            scrub: 1,
          },
        }
      );
    }, processRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={processRef} className="process-section">
      <div className="process-container">
        <h2 className="section-title reveal-text reveal-on-scroll reveal-heading">Our Process</h2>
        <p className="section-subtitle reveal-text reveal-on-scroll reveal-delay-1">A proven approach to digital success</p>
        <div className="process-steps">
          <div ref={lineRef} className="process-line"></div>
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                ref={(el) => (stepsRef.current[index] = el)}
                className="process-step cursor-hover-service"
              >
                <div className="step-number">{step.number}</div>
                <div className="step-icon">
                  <Icon size={40} />
                </div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-description">{step.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Process;