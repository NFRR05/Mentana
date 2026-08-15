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
        color="#fbf8a2"
      />
      <div className="services-container">
        
        {/* Header */}
        <div className="services-header">
          <h2 className="services-title-main">Aree di Intervento</h2>
          <p className="services-subtitle">
            Offriamo un supporto mirato per affrontare le sfide di tutti i giorni e riscoprire l'equilibrio emotivo.
          </p>
          <div className="services-cta-wrapper">
            <button className="nav-cta">Scopri Tutti i Servizi</button>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="bento-grid">
          
          {/* Card 1: Top Left */}
          <div className="bento-card bento-card-1">
            <div className="bento-card-content">
              <h3 className="bento-title">Gestione Ansia & Stress</h3>
              <p className="bento-text">
                Strumenti pratici per ritrovare la calma e superare il sovraccarico.
              </p>
            </div>
            <div className="bento-visual-calm">
              <div className="calm-labels">
                <span>Tensione</span>
                <span className="calm-labels-arrow">→</span>
                <span>Calma</span>
              </div>
              <div className="calm-bars">
                <div className="calm-bar c-bar-1"></div>
                <div className="calm-bar c-bar-2"></div>
                <div className="calm-bar c-bar-3"></div>
                <div className="calm-bar c-bar-4"></div>
                <div className="calm-bar c-bar-5"></div>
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
