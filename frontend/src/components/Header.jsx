import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [logoLoaded, setLogoLoaded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    
    // Logo reveal animation
    setTimeout(() => {
      setLogoLoaded(true);
    }, 300);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`header ${isScrolled ? 'header-scrolled' : ''}`}>
      <div className="header-container">
        <div 
          className={`logo cursor-hover-link ${logoLoaded ? 'logo-loaded' : ''}`} 
          onClick={() => scrollToSection('home')}
        >
          <img 
            src="https://customer-assets.emergentagent.com/job_aura-agency/artifacts/76zaf5pw_aura%20logo-03.png" 
            alt="Aura Commerce Logo" 
            className="logo-image"
          />
        </div>

        <div className="header-right">
          <nav className={`nav-menu ${isMobileMenuOpen ? 'nav-menu-open' : ''}`}>
            <a onClick={() => scrollToSection('home')} className="nav-link cursor-hover-link">Home</a>
            <a onClick={() => scrollToSection('about')} className="nav-link cursor-hover-link">About</a>
            <a onClick={() => scrollToSection('services')} className="nav-link cursor-hover-link">Services</a>
            <a onClick={() => scrollToSection('contact')} className="nav-link cursor-hover-link">Contact</a>
          </nav>

          <ThemeToggle />

          <button
            className="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;