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
  const [isVisible, setIsVisible] = useState(false);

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
        
        {/* Left Sticky Column */}
        <div className="therapists-left">
          <div className="therapists-left-sticky">
            <h2 className="therapists-title-main">
              I Nostri Terapeuti
            </h2>
            
            <p className="therapists-subtitle">
              Selezioniamo con cura solo psicoterapeuti e psichiatri abilitati con comprovata esperienza clinica, per offrirti un supporto empatico, scientifico e su misura.
            </p>

            <div className="therapists-cta-wrapper">
              <button className="nav-cta">Trova il tuo terapeuta</button>
            </div>
          </div>
        </div>

        {/* Right Scrolling Column */}
        <div className="therapists-right">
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

      </div>
    </section>
  );
};

export default Therapists;
