import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, ArrowRight, MessageCircle } from 'lucide-react';
import Header from '../Header';
import Footer from '../Footer';
import FloatingWhatsApp from '../FloatingWhatsApp';

const ServicePage = ({ 
  title, 
  subtitle, 
  description, 
  icon: Icon,
  features,
  benefits,
  packages,
  process,
  faq
}) => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleConsultation = () => {
    navigate('/#contact');
  };

  const handleWhatsApp = () => {
    const phoneNumber = '917202096982';
    const message = `Hi, I'm interested in ${title} service. Please provide more details.`;
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="service-page">
      <Header />
      
      {/* Hero Section */}
      <section className="service-hero">
        <div className="indian-pattern-overlay"></div>
        <div className="service-hero-content">
          <button onClick={() => navigate('/')} className="back-button">
            <ArrowLeft size={20} />
            <span>Back to Home</span>
          </button>
          
          <div className="service-icon-large">
            <Icon size={60} />
          </div>
          
          <h1 className="service-title">{title}</h1>
          <p className="service-subtitle">{subtitle}</p>
          
          <div className="service-hero-cta">
            <button className="btn-primary" onClick={handleConsultation}>
              Get Free Consultation
              <ArrowRight size={20} />
            </button>
            <button className="btn-secondary" onClick={handleWhatsApp}>
              <MessageCircle size={20} />
              WhatsApp Us
            </button>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="service-overview">
        <div className="container">
          <h2 className="section-heading">Overview</h2>
          <p className="service-description">{description}</p>
        </div>
      </section>

      {/* Features Section */}
      <section className="service-features">
        <div className="container">
          <h2 className="section-heading">What's Included</h2>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">
                  <Check size={24} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="service-benefits">
        <div className="container">
          <h2 className="section-heading">Why Choose This Service</h2>
          <div className="benefits-list">
            {benefits.map((benefit, index) => (
              <div key={index} className="benefit-item">
                <Check size={20} className="benefit-check" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages Section */}
      {packages && (
        <section className="service-packages">
          <div className="container">
            <h2 className="section-heading">Our Packages</h2>
            <div className="packages-grid">
              {packages.map((pkg, index) => (
                <div key={index} className={`package-card ${pkg.popular ? 'popular' : ''}`}>
                  {pkg.popular && <div className="popular-badge">Most Popular</div>}
                  <h3 className="package-name">{pkg.name}</h3>
                  <p className="package-description">{pkg.description}</p>
                  <div className="package-price">
                    <span className="price-amount">₹{pkg.price}</span>
                    <span className="price-period">{pkg.period}</span>
                  </div>
                  <ul className="package-features">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx}>
                        <Check size={16} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="btn-primary package-cta" onClick={handleConsultation}>
                    Get Started
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Process Section */}
      <section className="service-process">
        <div className="container">
          <h2 className="section-heading">Our Process</h2>
          <div className="process-steps">
            {process.map((step, index) => (
              <div key={index} className="process-step">
                <div className="step-number">{index + 1}</div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      {faq && (
        <section className="service-faq">
          <div className="container">
            <h2 className="section-heading">Frequently Asked Questions</h2>
            <div className="faq-list">
              {faq.map((item, index) => (
                <div key={index} className="faq-item">
                  <h3>{item.question}</h3>
                  <p>{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="service-final-cta">
        <div className="container">
          <h2>Ready to Get Started?</h2>
          <p>Let's discuss how we can help your business grow with {title}</p>
          <div className="final-cta-buttons">
            <button className="btn-primary" onClick={handleConsultation}>
              Get Free Consultation
            </button>
            <button className="btn-secondary" onClick={handleWhatsApp}>
              WhatsApp Us Now
            </button>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default ServicePage;
