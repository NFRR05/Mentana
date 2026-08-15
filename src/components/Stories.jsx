import React, { useEffect, useRef, useState } from 'react';
import InteractiveFlower from './InteractiveFlower';

const storiesData = [
  {
    id: 1,
    tagCategory: 'Burnout & Gestione Ansia',
    tagDuration: ' • 12 Sedute',
    name: 'Matteo, 32 anni',
    quote: '«Mi sentivo costantemente sopraffatto dal lavoro e intrappolato in un’ansia da prestazione soffocante. Con Mentana ho imparato a ricalibrare i miei ritmi e a dare valore al mio tempo senza sensi di colpa.»',
    image: '/story1.jpg'
  },
  {
    id: 2,
    tagCategory: 'Terapia di Coppia',
    tagDuration: ' • 8 Mesi di Percorso',
    name: 'Giulia e Andrea, 29 e 31 anni',
    quote: '«Eravamo bloccati in dinamiche di incomunicabilità e distacco. La terapia ci ha fornito gli strumenti per ascoltarci davvero senza giudizio, riscoprendo la complicità e la voglia di costruire insieme.»',
    image: '/story2.jpg'
  },
  {
    id: 3,
    tagCategory: 'Crescita Personale',
    tagDuration: ' • 6 Mesi di Percorso',
    name: 'Sara, 26 anni',
    quote: '«Gli attacchi di panico avevano ristretto i confini della mia vita quotidiana. Oggi ho gli strumenti concreti per accogliere le mie emozioni con delicatezza e vivere ogni giorno con una ritrovata serenità.»',
    image: '/story3.jpg'
  }
];

const Stories = () => {
  const sectionRef = useRef(null);
  const cardsContainerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);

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
    const card = container.querySelector('.story-card');
    if (!card) return;
    const cardWidth = card.offsetWidth + 16;
    const index = Math.round(scrollLeft / cardWidth);
    setActiveStoryIndex(Math.min(Math.max(index, 0), storiesData.length - 1));
  };

  const scrollToIndex = (idx) => {
    if (!cardsContainerRef.current) return;
    const container = cardsContainerRef.current;
    const cards = container.querySelectorAll('.story-card');
    if (cards[idx]) {
      const targetScroll = cards[idx].offsetLeft - container.offsetLeft;
      container.scrollTo({
        left: targetScroll,
        behavior: 'smooth'
      });
    }
    setActiveStoryIndex(idx);
  };

  return (
    <section ref={sectionRef} className={`stories-section ${isVisible ? 'is-visible' : ''}`} id="storie">
      {/* Decorative Interactive Flower (Yellow on Desktop & Mobile) */}
      <div className="stories-flower-track">
        <div className="stories-flower-sticky">
          <InteractiveFlower 
            size={460} 
            position={{ top: '0px', right: '-230px' }} 
            baseRotation={25} 
            rotateDirection={1} 
            speed={0.35} 
            color="#1A1A1A"
          />
        </div>
      </div>

      <div className="stories-container">
        
        {/* Left Column (Scrolling Cards on Desktop, Carousel on Mobile) */}
        <div className="stories-left-wrapper">
          <div 
            className="stories-left" 
            ref={cardsContainerRef}
            onScroll={handleScroll}
          >
            {storiesData.map((story) => (
              <article key={story.id} className="story-card">
                <div className="story-image-container">
                  <img 
                    src={story.image} 
                    alt={story.name} 
                    className="story-img" 
                    loading="lazy"
                  />
                </div>
                
                <div className="story-info">
                  <span className="story-tag">
                    <span className="story-tag-category">{story.tagCategory}</span>
                    <span className="story-tag-duration">{story.tagDuration}</span>
                  </span>
                  <p className="story-quote">{story.quote}</p>
                  <h3 className="story-name">{story.name}</h3>
                </div>
              </article>
            ))}
          </div>

          {/* Mobile Carousel Controls (Arrows + Dots) */}
          <div className="mobile-carousel-controls" aria-label="Controlli carosello storie">
            <button 
              className="carousel-arrow prev" 
              onClick={() => scrollToIndex(Math.max(0, activeStoryIndex - 1))}
              disabled={activeStoryIndex === 0}
              aria-label="Storia precedente"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>
            
            <div className="carousel-dots">
              {storiesData.map((_, idx) => (
                <button
                  key={idx}
                  className={`carousel-dot ${idx === activeStoryIndex ? 'active' : ''}`}
                  onClick={() => scrollToIndex(idx)}
                  aria-label={`Vai alla storia ${idx + 1}`}
                />
              ))}
            </div>

            <button 
              className="carousel-arrow next" 
              onClick={() => scrollToIndex(Math.min(storiesData.length - 1, activeStoryIndex + 1))}
              disabled={activeStoryIndex === storiesData.length - 1}
              aria-label="Storia successiva"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </div>
        </div>

        {/* Right Sticky Column (Header & CTA) */}
        <div className="stories-right">
          <div className="stories-right-sticky">
            <h2 className="stories-title-main">
              Storie di Rinascita.
            </h2>
            
            <p className="stories-subtitle">
              Esperienze autentiche di chi ha scelto Mentana per ritrovare equilibrio e serenità.
            </p>

            <div className="stories-cta-wrapper">
              <button className="nav-cta">Inizia la tua storia</button>
            </div>
          </div>
        </div>

      </div>

    </section>
  );
};

export default Stories;
