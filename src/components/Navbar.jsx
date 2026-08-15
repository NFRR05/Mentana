import React, { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = ({ forceScrolled = false }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(forceScrolled);
  const [isHidden, setIsHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;
          const heroElement = document.querySelector('.hero-wrapper') || document.querySelector('.hero-container');
          const heroHeight = heroElement ? heroElement.offsetHeight - 90 : 0;

          const pastHero = forceScrolled || !heroElement || currentScrollY > heroHeight;
          setIsScrolled(pastHero);

          const delta = currentScrollY - lastScrollY.current;

          if (pastHero && !menuOpen) {
            if (delta > 2 && currentScrollY > (heroElement ? heroHeight + 20 : 80)) {
              // Scrolling down -> hide navbar
              setIsHidden(true);
            } else if (delta < -2) {
              // Scrolling up -> show navbar
              setIsHidden(false);
            }
          } else {
            setIsHidden(false);
          }

          lastScrollY.current = Math.max(0, currentScrollY);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [menuOpen, forceScrolled]);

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
        <a href="/" className="nav-brand" onClick={closeMenu}>
          <img src="/logo-mentana.svg" alt="Mentana" className="nav-logo" />
          <span className="nav-brand-name">Mentana</span>
        </a>

        {/* Desktop Navigation */}
        <div className="nav-right desktop-only">
          <div className="nav-links">
            <a href="/#valori" className="nav-link">I Valori</a>
            <a href="/#how-it-works" className="nav-link">Come Funziona</a>
            <a href="/#services" className="nav-link">Servizi</a>
            <a href="/#terapeuti" className="nav-link">Terapeuti</a>
          </div>
          <a href="/#contact" className="nav-cta" style={{ textDecoration: 'none' }}>Prenota una Seduta</a>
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
            <a href="/#valori" className="mobile-menu-link" onClick={closeMenu}>
              <span className="mobile-link-num">01</span>
              <span className="mobile-link-text">I Valori</span>
            </a>
            <a href="/#how-it-works" className="mobile-menu-link" onClick={closeMenu}>
              <span className="mobile-link-num">02</span>
              <span className="mobile-link-text">Come Funziona</span>
            </a>
            <a href="/#services" className="mobile-menu-link" onClick={closeMenu}>
              <span className="mobile-link-num">03</span>
              <span className="mobile-link-text">Servizi</span>
            </a>
            <a href="/#terapeuti" className="mobile-menu-link" onClick={closeMenu}>
              <span className="mobile-link-num">04</span>
              <span className="mobile-link-text">Terapeuti</span>
            </a>
          </div>

          <div className="mobile-menu-footer">
            <a href="/#contact" className="mobile-menu-cta" onClick={closeMenu} style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              Prenota una Seduta
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
