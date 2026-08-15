import React, { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const heroElement = document.querySelector('.hero-wrapper') || document.querySelector('.hero-container');
      const heroHeight = heroElement ? heroElement.offsetHeight - 80 : 500;

      const pastHero = currentScrollY > heroHeight;
      setIsScrolled(pastHero);

      if (pastHero && !menuOpen) {
        // Scrolling down -> hide navbar
        if (currentScrollY > lastScrollY.current + 8 && currentScrollY > heroHeight + 40) {
          setIsHidden(true);
        } 
        // Scrolling up -> show navbar
        else if (currentScrollY < lastScrollY.current - 6) {
          setIsHidden(false);
        }
      } else {
        setIsHidden(false);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav className={`navbar ${isScrolled ? 'is-scrolled' : ''} ${isHidden ? 'is-hidden' : ''} ${menuOpen ? 'menu-open' : ''}`}>
        <a href="#" className="nav-brand" onClick={closeMenu}>
          <img src="/logo-mentana.svg" alt="Mentana" className="nav-logo" />
          <span className="nav-brand-name">Mentana</span>
        </a>

        {/* Desktop Navigation */}
        <div className="nav-right desktop-only">
          <div className="nav-links">
            <a href="#services" className="nav-link">Servizi</a>
            <a href="#terapeuti" className="nav-link">Terapeuti</a>
            <a href="#how-it-works" className="nav-link">Come Funziona</a>
          </div>
          <button className="nav-cta">Prenota una Seduta</button>
        </div>

        {/* Mobile Hamburger Button */}
        <button 
          className="mobile-hamburger-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Chiudi menu" : "Apri menu"}
        >
          {menuOpen ? (
            <X size={28} color="#1A1A1A" />
          ) : (
            <Menu size={28} color={isScrolled ? "#1A1A1A" : "white"} />
          )}
        </button>
      </nav>

      {/* Fullscreen Mobile Menu Overlay (White) */}
      <div className={`mobile-menu-overlay ${menuOpen ? 'is-open' : ''}`}>
        <div className="mobile-menu-content">
          <div className="mobile-menu-links">
            <a href="#services" className="mobile-menu-link" onClick={closeMenu}>
              <span className="mobile-link-num">01</span>
              <span className="mobile-link-text">Servizi</span>
            </a>
            <a href="#terapeuti" className="mobile-menu-link" onClick={closeMenu}>
              <span className="mobile-link-num">02</span>
              <span className="mobile-link-text">Terapeuti</span>
            </a>
            <a href="#how-it-works" className="mobile-menu-link" onClick={closeMenu}>
              <span className="mobile-link-num">03</span>
              <span className="mobile-link-text">Come Funziona</span>
            </a>
          </div>

          <div className="mobile-menu-footer">
            <button className="mobile-menu-cta" onClick={closeMenu}>
              Prenota una Seduta
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
