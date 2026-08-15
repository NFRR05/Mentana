import React, { useEffect, useRef, useState } from 'react';
import InteractiveFlower from './InteractiveFlower';

const proofCards = [
  {
    id: 1,
    image: '/card1.png',
    title: 'Gestione dell\'Ansia',
    subtitle: 'Ho imparato a riconoscere i miei trigger e gestire le emozioni grazie a strumenti pratici e al supporto continuo.',
    positionClass: 'card-left'
  },
  {
    id: 2,
    image: '/card2.png',
    title: 'Relazioni di Coppia',
    subtitle: 'Un percorso che ci ha permesso di ritrovare la comunicazione e la complicità che credevamo perdute da tempo.',
    positionClass: 'card-center'
  },
  {
    id: 3,
    image: '/card3.png',
    title: 'Crescita Personale',
    subtitle: 'Finalmente mi sento padrone delle mie scelte. Ho trovato l\'equilibrio tra vita privata e sfide lavorative.',
    positionClass: 'card-right'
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
    <section ref={sectionRef} className={`proof-section ${isVisible ? 'is-visible' : ''}`}>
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
            Ascoltiamo, comprendiamo, supportiamo.
          </h2>
          <p className="proof-subtitle">
            Storie e risultati reali di chi ha scelto di iniziare un percorso di benessere con i nostri terapeuti.
          </p>
          <div className="proof-cta-wrapper">
            <button className="nav-cta proof-cta">Leggi Tutte le Storie</button>
          </div>
        </div>

        {/* 3 Cards overlapping the hero initially, shifting on scroll */}
        <div className="proof-flower-grid">
          {proofCards.map((card) => (
            <article key={card.id} className={`proof-card ${card.positionClass}`}>
              <div className="proof-card-img-wrapper">
                <img 
                  src={card.image} 
                  alt={card.title} 
                  className="proof-card-img" 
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
