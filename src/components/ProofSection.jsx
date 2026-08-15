import React, { useEffect, useRef, useState } from 'react';
import InteractiveFlower from './InteractiveFlower';

const valueCards = [
  {
    id: 1,
    number: '01',
    value: 'Ascoltiamo',
    badge: 'Ascolto Attivo',
    image: '/card1.png',
    title: 'Ascoltiamo',
    subtitle: 'Accogliamo ogni vissuto ed emozione senza giudizio, creando uno spazio di calma e ascolto profondo.',
    positionClass: 'card-1'
  },
  {
    id: 2,
    number: '02',
    value: 'Comprendiamo',
    badge: 'Empatia Clinica',
    image: '/card2.png',
    title: 'Comprendiamo',
    subtitle: 'Decifriamo le dinamiche interiori e relazionali per restituirti chiarezza e consapevolezza di te.',
    positionClass: 'card-2'
  },
  {
    id: 3,
    number: '03',
    value: 'Supportiamo',
    badge: 'Presenza Continua',
    image: '/card3.png',
    title: 'Supportiamo',
    subtitle: 'Ti affianchiamo passo dopo passo con metodi validati per costruire abitudini positive e stabili.',
    positionClass: 'card-3'
  },
  {
    id: 4,
    number: '04',
    value: 'Evolviamo',
    badge: 'Resilienza & Crescita',
    image: '/card4.png',
    title: 'Evolviamo',
    subtitle: 'Trasformiamo le difficoltà in punti di forza, sbloccando nuove prospettive di evoluzione personale.',
    positionClass: 'card-4'
  },
  {
    id: 5,
    number: '05',
    value: 'Custodiamo',
    badge: 'Spazio Protetto',
    image: '/card5.png',
    title: 'Custodiamo',
    subtitle: 'Garantiamo la massima riservatezza e sicurezza emotiva in un ambiente etico, intimo e protetto.',
    positionClass: 'card-5'
  }
];

const ProofSection = () => {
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
    <section ref={sectionRef} className={`proof-section ${isVisible ? 'is-visible' : ''}`} id="valori">
      <InteractiveFlower 
        size={460} 
        position={{ top: '160px', right: '-240px' }} 
        baseRotation={15} 
        rotateDirection={1} 
        speed={0.35} 
        color="#1A1A1A"
      />
      <div className="proof-container">
        
        {/* Header content revealed on scroll */}
        <div className="proof-header">
          <h2 className="proof-title">
            I Nostri 5 Valori.
          </h2>
          <p className="proof-subtitle">
            Ispirati ai cinque petali del nostro simbolo: cinque pilastri etici e clinici su cui costruiamo ogni percorso di benessere e rinascita.
          </p>
          <div className="proof-cta-wrapper">
            <button className="nav-cta proof-cta">Scopri il Nostro Metodo</button>
          </div>
        </div>

        {/* 5 Cards fanning out like the 5 petals of Mentana logo */}
        <div className="proof-flower-grid">
          {valueCards.map((card) => (
            <article key={card.id} className={`proof-card ${card.positionClass}`}>
              <div className="proof-card-img-wrapper">
                <img 
                  src={card.image} 
                  alt={card.title} 
                  className="proof-card-img" 
                  loading="lazy"
                />
              </div>
              <div className="proof-card-body">
                <h3 className="proof-card-title">{card.title}</h3>
                <p className="proof-card-subtitle">{card.subtitle}</p>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ProofSection;
