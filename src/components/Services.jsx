import React, { useEffect, useRef, useState } from 'react';
import InteractiveFlower from './InteractiveFlower';

const Services = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section ref={sectionRef} className={`services-section ${isVisible ? 'is-visible' : ''}`} id="services">
      <InteractiveFlower 
        size={460} 
        position={{ top: '180px', right: '-240px' }} 
        baseRotation={20} 
        rotateDirection={1} 
        speed={0.35} 
        color="#1A1A1A"
      />
      <div className="services-container">
        
        {/* Header */}
        <div className="services-header">
          <h2 className="services-title-main">Aree di Intervento</h2>
          <p className="services-subtitle">
            Supporto mirato per superare le sfide quotidiane e ritrovare serenità.
          </p>
          <div className="services-cta-wrapper">
            <button className="nav-cta">Scopri Tutti i Servizi</button>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="bento-grid">
          
          {/* Card 1: Top Left - Assistenza Continua 24/7 with Orbiting Icons */}
          <div className="bento-card bento-card-1">
            <div className="bento-card-content">
              <h3 className="bento-title">Assistenza Continua 24/7</h3>
            </div>
            
            {/* Half-Moon / Semicircular Orbiting Visual */}
            <div className="bento-visual-orbit">
              <div className="orbit-track-arc"></div>
              
              {/* Central Mentana Brand Badge */}
              <div className="orbit-center">
                <div className="orbit-pulse"></div>
                <div className="orbit-center-badge">
                  <img src="/logo-mentana.svg" alt="Mentana" className="orbit-center-icon" />
                </div>
              </div>

              {/* Orbiting Icons (All Black #1A1A1A) */}
              <div className="orbit-ring">
                {/* WhatsApp */}
                <div className="orbit-item item-whatsapp" style={{ '--angle': '0deg' }} title="WhatsApp">
                  <svg viewBox="0 0 24 24" width="26" height="26" fill="#1A1A1A">
                    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm.01 1.67c4.54 0 8.24 3.7 8.24 8.24 0 2.2-.86 4.28-2.42 5.83a8.197 8.197 0 0 1-5.82 2.41c-1.47 0-2.9-.39-4.16-1.14l-.3-.18-3.1.81.83-3.02-.2-.31a8.18 8.18 0 0 1-1.26-4.4c0-4.54 3.7-8.24 8.24-8.24zm4.52 11.64c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.07-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.39-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.47c-.17 0-.43.06-.66.31-.22.25-.86.84-.86 2.05s.88 2.38 1 2.54c.12.17 1.73 2.64 4.19 3.7 2.46 1.07 2.46.71 2.91.67.45-.04 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.23-.17-.48-.29z"/>
                  </svg>
                </div>

                {/* Instagram */}
                <div className="orbit-item item-instagram" style={{ '--angle': '72deg' }} title="Instagram">
                  <svg viewBox="0 0 24 24" width="26" height="26" fill="#1A1A1A">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </div>

                {/* Email */}
                <div className="orbit-item item-email" style={{ '--angle': '144deg' }} title="Email">
                  <svg viewBox="0 0 24 24" width="26" height="26" fill="#1A1A1A">
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                  </svg>
                </div>

                {/* Phone */}
                <div className="orbit-item item-phone" style={{ '--angle': '216deg' }} title="Telefono">
                  <svg viewBox="0 0 24 24" width="25" height="25" fill="#1A1A1A">
                    <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 0 0-1.01.24l-2.2 2.2a15.053 15.053 0 0 1-6.59-6.59l2.2-2.21a.96.96 0 0 0 .25-1A11.36 11.36 0 0 1 8.5 3.99c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-3.5c0-.55-.45-1-.99-1.11z"/>
                  </svg>
                </div>

                {/* Live Chat */}
                <div className="orbit-item item-chat" style={{ '--angle': '288deg' }} title="Chat Live">
                  <svg viewBox="0 0 24 24" width="26" height="26" fill="#1A1A1A">
                    <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Top Right (Wide) */}
          <div className="bento-card bento-card-2 has-bg-image">
            <video 
              src="/terapia-video.mp4" 
              autoPlay 
              loop 
              muted 
              playsInline 
              className="bento-bg-img"
            />
            <div className="bento-card-content relative-z">
              <h3 className="bento-title">Terapia Individuale Su Misura</h3>
              <p className="bento-text">
                Un percorso personalizzato uno-a-uno con un terapeuta esperto dedicato interamente alle tue esigenze.
              </p>
            </div>
          </div>

          {/* Card 3: Bottom Left */}
          <div className="bento-card bento-card-3 has-bg-image">
            <img 
              src="/crescita-personale.jpg" 
              alt="Crescita Personale" 
              className="bento-bg-img"
            />
            <div className="bento-card-content relative-z">
              <h3 className="bento-title">Crescita Personale</h3>
              <p className="bento-text">
                Sviluppa la consapevolezza di te stesso e sblocca il tuo pieno potenziale emotivo.
              </p>
            </div>
          </div>

          {/* Card 4: Bottom Middle */}
          <div className="bento-card bento-card-4">
            <div className="bento-card-content">
              <h3 className="bento-title">Relazioni & Coppia</h3>
              <p className="bento-text">
                Ritrova l'intesa, migliora la comunicazione e supera le incomprensioni di coppia.
              </p>
            </div>
            <div className="bento-visual-cards">
              <div className="floating-card card-a">
                <img src="/relazioni1.png" alt="Relazioni 1" className="floating-card-img" />
              </div>
              <div className="floating-card card-b">
                <img src="/relazioni2.png" alt="Relazioni 2" className="floating-card-img" />
              </div>
            </div>
          </div>

          {/* Card 5: Bottom Right */}
          <div className="bento-card bento-card-5">
            <div className="bento-card-content">
              <h3 className="bento-title">Burnout & Carriera</h3>
              <p className="bento-text">
                Equilibrio tra vita privata e lavoro per prevenire l'esaurimento professionale.
              </p>
            </div>
            <div className="bento-visual-wave">
              <div className="wave-bar bar-1"></div>
              <div className="wave-bar bar-2"></div>
              <div className="wave-bar bar-3"></div>
              <div className="wave-bar bar-4"></div>
              <div className="wave-bar bar-5"></div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Services;
