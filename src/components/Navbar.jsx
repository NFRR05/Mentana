import React from 'react';

const Navbar = () => {
  return (
    <nav className="navbar">
      <a href="#" className="nav-brand">
        <img src="/logo-mentana.svg" alt="Mentana" className="nav-logo" />
        <span className="nav-brand-name">Mentana</span>
      </a>
      <div className="nav-right">
        <div className="nav-links">
          <a href="#services" className="nav-link">Servizi</a>
          <a href="#therapists" className="nav-link">Terapeuti</a>
          <a href="#about" className="nav-link">Chi Siamo</a>
        </div>
        <button className="nav-cta">Prenota una Seduta</button>
      </div>
    </nav>
  );
};

export default Navbar;
