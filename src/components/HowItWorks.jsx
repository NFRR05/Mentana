import React, { useEffect, useRef, useState } from 'react';
import InteractiveFlower from './InteractiveFlower';

const steps = [
  {
    id: '01',
    title: 'TEST DI MATCHING',
    description: 'Compila un breve questionario per aiutarci a capire le tue esigenze e trovare il terapeuta perfetto per te.',
    image: '/step1.png'
  },
  {
    id: '02',
    title: 'SCELTA DEL TERAPEUTA',
    description: 'Esplora i profili dei professionisti consigliati e scegli quello con cui ti senti più a tuo agio.',
    image: '/step2.png'
  },
  {
    id: '03',
    title: 'PRIMA SEDUTA ONLINE',
    description: 'Inizia il tuo percorso di benessere dal comfort di casa tua, in modo flessibile e sicuro.',
    image: '/step3.png'
  }
];

const HowItWorks = () => {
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
    <section ref={sectionRef} className={`hiw-section ${isVisible ? 'is-visible' : ''}`} id="how-it-works">
      <InteractiveFlower 
        size={460} 
        position={{ top: '120px', left: '-240px' }} 
        baseRotation={-18} 
        rotateDirection={-1} 
        speed={0.35} 
        color="#1A1A1A"
      />
      <div className="hiw-container">
        
        <div className="hiw-header">
          <h2 className="hiw-title-main">Come Funziona</h2>
          <p className="hiw-subtitle">
            Un percorso strutturato in tre semplici passi per offrirti il miglior supporto terapeutico, studiato su misura per te.
          </p>
          <div className="hiw-cta-wrapper">
            <button className="nav-cta">Inizia il tuo percorso</button>
          </div>
        </div>

        <div className="hiw-rows-container">
          {steps.map((step) => (
          <div key={step.id} className="hiw-row">
            <div className="hiw-number">{step.id}</div>
            <div className="hiw-content">
              <h3 className="hiw-title">{step.title}</h3>
              <p className="hiw-description">{step.description}</p>
            </div>
            <div className="hiw-image-wrapper">
              <img src={step.image} alt={step.title} className="hiw-image" />
            </div>
          </div>
        ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
