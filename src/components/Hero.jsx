import React, { useState, useEffect } from 'react';
import { Sun } from 'lucide-react';

const payoffs = [
  "AIUTIAMO OLTRE 2.000 PAZIENTI A TROVARE LA SERENITÀ",
  "TI GUIDIAMO ATTRAVERSO LE SFIDE DELLA VITA",
  "IL TUO VIAGGIO VERSO IL BENESSERE INIZIA QUI"
];

const Hero = () => {
  const [currentPayoff, setCurrentPayoff] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPayoff((prev) => (prev + 1) % payoffs.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero-wrapper">
      <div className="hero-container">
        <video 
          src="/hero-bg.webm" 
          autoPlay 
          loop 
          muted 
          playsInline 
          webkit-playsinline="true"
          disablePictureInPicture
          className="hero-video"
        />
        
        <div className="hero-overlay"></div>
        
        <div className="hero-content">
          <div className="hero-payoff">
            <Sun size={18} color="white" />
            <div className="payoff-slider-container">
              <div 
                className="payoff-slider"
                style={{ transform: `translateY(-${currentPayoff * 20}px)` }}
              >
                {payoffs.map((text, index) => (
                  <span key={index} className="payoff-text">{text}</span>
                ))}
              </div>
            </div>
          </div>
          
          <h1 className="hero-headline">
            Costruiamo la tua resilienza con chiarezza, empatia e cura.
          </h1>
          
          <div className="hero-cta-container">
            <button className="hero-cta">Prenota una Seduta</button>
          </div>
          
          <p className="hero-subtext">
            Creiamo percorsi terapeutici su misura, guidati dal pensiero chiaro e da un profondo rispetto per il tuo benessere.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
