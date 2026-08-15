import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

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
      <nav className="navbar">
        <a href="#" className="nav-brand" onClick={closeMenu}>
          <img src="/logo-mentana.svg" alt="Mentana" className="nav-logo" />
          <span className="nav-brand-name">Mentana</span>
        </a>

        {/* Desktop Navigation */}
        <div className="nav-right desktop-only">
          <div className="nav-links">
            <a href="#services" className="nav-link">Servizi</a>
            <a href="#therapists" className="nav-link">Terapeuti</a>
            <a href="#about" className="nav-link">Chi Siamo</a>
          </div>
          <button className="nav-cta">Prenota una Seduta</button>
        </div>

        {/* Mobile Hamburger Button */}
        <button 
          className="mobile-hamburger-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Chiudi menu" : "Apri menu"}
        >
          {menuOpen ? <X size={26} color="white" /> : <Menu size={26} color="white" />}
        </button>
      </nav>

      {/* Fullscreen Mobile Menu Overlay */}
      <div className={`mobile-menu-overlay ${menuOpen ? 'is-open' : ''}`}>
        <div className="mobile-menu-content">
          <div className="mobile-menu-links">
            <a href="#services" className="mobile-menu-link" onClick={closeMenu}>
              <span className="mobile-link-num">01</span>
              <span className="mobile-link-text">Servizi</span>
            </a>
            <a href="#therapists" className="mobile-menu-link" onClick={closeMenu}>
              <span className="mobile-link-num">02</span>
              <span className="mobile-link-text">Terapeuti</span>
            </a>
            <a href="#about" className="mobile-menu-link" onClick={closeMenu}>
              <span className="mobile-link-num">03</span>
              <span className="mobile-link-text">Chi Siamo</span>
            </a>
          </div>

          <div className="mobile-menu-footer">
            <button className="mobile-menu-cta" onClick={closeMenu}>
              Prenota una Seduta
            </button>
            <p className="mobile-menu-tagline">
              Mentana • Il tuo percorso verso il benessere mentale
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
