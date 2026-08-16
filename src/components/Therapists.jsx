import React, { useEffect, useRef, useState } from 'react';
import InteractiveFlower from './InteractiveFlower';

const therapistsData = [
  {
    id: 1,
    name: 'Dott.ssa Elena Moretti',
    role: 'Psicoterapeuta Cognitivo-Comportamentale',
    image: '/therapist-1.jpg'
  },
  {
    id: 2,
    name: 'Dott. Marco Valenti',
    role: 'Psichiatra e Psicoterapeuta',
    image: '/therapist-2.jpg'
  },
  {
    id: 3,
    name: 'Dott.ssa Chiara Rinaldi',
    role: 'Psicoterapeuta Sistemico-Relazionale',
    image: '/therapist-3.jpg'
  }
];

const Therapists = () => {
  const sectionRef = useRef(null);
  const cardsContainerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeTherapistIndex, setActiveTherapistIndex] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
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

  const handleScroll = () => {
    if (!cardsContainerRef.current) return;
    const container = cardsContainerRef.current;
    const scrollLeft = container.scrollLeft;
    const card = container.querySelector('.therapist-card');
    if (!card) return;
    const cardWidth = card.offsetWidth + 16;
    const index = Math.round(scrollLeft / cardWidth);
    setActiveTherapistIndex(Math.min(Math.max(index, 0), therapistsData.length - 1));
  };

  const scrollToIndex = (idx) => {
    if (!cardsContainerRef.current) return;
    const container = cardsContainerRef.current;
    const cards = container.querySelectorAll('.therapist-card');
    if (cards[idx]) {
      const targetScroll = cards[idx].offsetLeft - container.offsetLeft;
      container.scrollTo({
        left: targetScroll,
        behavior: 'smooth'
      });
    }
    setActiveTherapistIndex(idx);
  };

  return (
    <section ref={sectionRef} className={`therapists-section ${isVisible ? 'is-visible' : ''}`} id="terapeuti">
      <div className="therapists-flower-track">
        <div className="therapists-flower-sticky">
          <InteractiveFlower 
            size={460} 
            position={{ top: '0px', left: '-230px' }} 
            baseRotation={-25} 
            rotateDirection={-1} 
            speed={0.35} 
            color="#fbf8a2"
          />
        </div>
      </div>

      <div className="therapists-container">
        
        {/* Left Column (Sticky Header on Desktop, Top Header on Mobile) */}
        <div className="therapists-left">
          <div className="therapists-left-sticky">
            <h2 className="therapists-title-main">
              I Nostri Terapeuti
            </h2>
            
            <p className="therapists-subtitle">
              Professionisti selezionati e abilitati, per un percorso clinico empatico e su misura.
            </p>

            <div className="therapists-cta-wrapper">
              <a href="/trova-il-tuo-terapeuta" className="nav-cta" style={{ textDecoration: 'none' }}>Trova il tuo terapeuta</a>
            </div>
          </div>
        </div>

        {/* Right Column (Scrolling Cards on Desktop, Carousel on Mobile) */}
        <div className="therapists-right-wrapper">
          <div 
            className="therapists-right" 
            ref={cardsContainerRef}
            onScroll={handleScroll}
          >
            {therapistsData.map((therapist) => (
              <article key={therapist.id} className="therapist-card">
                <div className="therapist-image-container">
                  <img 
                    src={therapist.image} 
                    alt={therapist.name} 
                    className="therapist-img" 
                    loading="lazy"
                  />
                </div>
                
                <div className="therapist-info">
                  <h3 className="therapist-name">{therapist.name}</h3>
                  <p className="therapist-role">{therapist.role}</p>
                </div>
              </article>
            ))}
          </div>

          {/* Mobile Carousel Controls (Arrows + Dots) */}
          <div className="mobile-carousel-controls" aria-label="Controlli carosello terapeuti">
            <button 
              className="carousel-arrow prev" 
              onClick={() => scrollToIndex(Math.max(0, activeTherapistIndex - 1))}
              disabled={activeTherapistIndex === 0}
              aria-label="Terapeuta precedente"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>
            
            <div className="carousel-dots">
              {therapistsData.map((_, idx) => (
                <button
                  key={idx}
                  className={`carousel-dot ${idx === activeTherapistIndex ? 'active' : ''}`}
                  onClick={() => scrollToIndex(idx)}
                  aria-label={`Vai al terapeuta ${idx + 1}`}
                />
              ))}
            </div>

            <button 
              className="carousel-arrow next" 
              onClick={() => scrollToIndex(Math.min(therapistsData.length - 1, activeTherapistIndex + 1))}
              disabled={activeTherapistIndex === therapistsData.length - 1}
              aria-label="Terapeuta successivo"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Therapists;
