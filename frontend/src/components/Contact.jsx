import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import SuccessModal from './SuccessModal';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const contactRef = useRef(null);
  const formRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [submittedData, setSubmittedData] = useState({ email: '', phone: '' });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        formRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          scrollTrigger: {
            trigger: contactRef.current,
            start: 'top 70%',
            end: 'top 40%',
            scrub: 1,
          },
        }
      );
    }, contactRef);

    return () => ctx.revert();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Show loading state
    const submitButton = e.target.querySelector('button[type="submit"]');
    const originalText = submitButton.innerHTML;
    submitButton.innerHTML = '<span>Sending...</span>';
    submitButton.disabled = true;
    
    try {
      const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
      const API = `${BACKEND_URL}/api`;
      
      const response = await fetch(`${API}/leads/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      if (response.ok) {
        // Success message
        alert('✅ Done! Thank you for reaching out.\n\nOur team will connect with you shortly within 24 hours.\n\nWe have received your details:\n\n📧 Email: ' + formData.email + '\n📱 Phone: ' + formData.phone + '\n\nFor urgent inquiries, feel free to WhatsApp us at +91 7202096982');
        
        // Clear form
        setFormData({ name: '', email: '', phone: '', message: '' });
        
        // Optional: Open WhatsApp with pre-filled message for immediate contact
        // Uncomment the next 3 lines if you want to redirect user to WhatsApp after form submission
        // const whatsappMessage = `Hi, I just submitted a form on Aura Commerce website. Name: ${formData.name}`;
        // const whatsappUrl = `https://wa.me/917202096982?text=${encodeURIComponent(whatsappMessage)}`;
        // window.open(whatsappUrl, '_blank');
        
      } else {
        alert('⚠️ Something went wrong. Please try again or contact us directly via WhatsApp.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('⚠️ Connection error. Please try again or reach us via WhatsApp at +91 7202096982');
    } finally {
      // Reset button
      submitButton.innerHTML = originalText;
      submitButton.disabled = false;
    }
  };

  return (
    <section ref={contactRef} className="contact-section" id="contact">
      <div className="contact-container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">Let's discuss how we can help your business grow</p>
        
        <div className="contact-content">
          <div className="contact-info">
            <a 
              href="mailto:officeofaura@gmail.com" 
              className="contact-info-item contact-link cursor-hover-link"
            >
              <Mail size={24} />
              <div>
                <h4>Email</h4>
                <p>officeofaura@gmail.com</p>
              </div>
            </a>
            <div className="contact-info-item">
              <Phone size={24} />
              <div>
                <h4>Phone</h4>
                <p>+91 7202096982</p>
              </div>
            </div>
            <div className="contact-info-item">
              <MapPin size={24} />
              <div>
                <h4>Website</h4>
                <p>
                  <a 
                    href="https://auracommerce.in" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="cursor-hover-link"
                    style={{ color: 'var(--accent-purple)', textDecoration: 'none' }}
                  >
                    www.auracommerce.in
                  </a>
                </p>
              </div>
            </div>
          </div>

          <form ref={formRef} className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                required
                className="form-input"
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your Email"
                required
                className="form-input"
              />
            </div>
            <div className="form-group">
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Your Phone"
                className="form-input"
              />
            </div>
            <div className="form-group">
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your Message"
                required
                className="form-textarea"
                rows="5"
              ></textarea>
            </div>
            <button type="submit" className="btn-primary cursor-hover-cta">
              <Send size={20} />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;