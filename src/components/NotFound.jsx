import React from 'react';
import Navbar from './Navbar';
import Contact from './Contact';
import InteractiveFlower from './InteractiveFlower';

const NotFound = () => {
  const scrollToContact = (e) => {
    e.preventDefault();
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = '/#contact';
    }
  };

  return (
    <div className="notfound-page">
      <Navbar forceScrolled={true} />

      <main className="notfound-main">
        {/* Decorative Background Flower (Black on Desktop) */}
        <InteractiveFlower 
          size={460} 
          position={{ top: '80px', right: '-180px' }} 
          baseRotation={20} 
          rotateDirection={1} 
          speed={0.3} 
          color="#1A1A1A"
        />

        <div className="notfound-container">
          <h1 className="notfound-code">404</h1>
          
          <h2 className="notfound-title">
            Sembra che questo sentiero non esista.
          </h2>

          <p className="notfound-description">
            La pagina che stai cercando potrebbe essere stata rimossa, rinominata 
            o non essere mai esistita. Ti aiutiamo a ritrovare la direzione giusta.
          </p>

          <div className="notfound-actions">
            <a href="/" className="nav-cta notfound-btn-primary" style={{ textDecoration: 'none' }}>
              Torna alla Home
            </a>
            <button onClick={scrollToContact} className="nav-cta notfound-btn-secondary">
              Scrivici un messaggio
            </button>
          </div>
        </div>
      </main>

      {/* Footer & Contact Section */}
      <Contact />
    </div>
  );
};

export default NotFound;
