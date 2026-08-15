import React, { useState } from 'react';
import InteractiveFlower from './InteractiveFlower';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        message: ''
      });
    }, 4000);
  };

  return (
    <section className="contact-section" id="contact">
      {/* Decorative Interactive Flower (Yellow on Left, Overlapping Footer Backdrop) */}
      <InteractiveFlower 
        size={480} 
        position={{ top: '180px', left: '-220px' }} 
        baseRotation={-15} 
        rotateDirection={-1} 
        speed={0.35} 
        color="#fbf8a2"
      />

      <div className="contact-container">
        
        <header className="contact-header">
          <h2 className="contact-title-main">
            Contattaci. Saremo felici di ascoltarti.
          </h2>
          <p className="contact-subtitle">
            Scrivici per ricevere informazioni o prenotare il tuo primo colloquio conoscitivo.
          </p>
        </header>

        <div className="contact-card-wrapper">
          <div className="contact-card">
            {submitted ? (
              <div className="contact-success-message">
                <div className="success-icon">✓</div>
                <h3>Grazie per averci contattato!</h3>
                <p>Abbiamo ricevuto la tua richiesta. Un nostro specialista ti risponderà entro 24 ore.</p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="contact-form-grid">
                  
                  {/* Voce 1: Nome e Cognome */}
                  <div className="form-group">
                    <label htmlFor="contact-name" className="form-label">
                      Nome e Cognome
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="es. Marco Rossi"
                      className="form-input"
                    />
                  </div>

                  {/* Voce 2: Indirizzo Email */}
                  <div className="form-group">
                    <label htmlFor="contact-email" className="form-label">
                      Indirizzo Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="es. marco@email.it"
                      className="form-input"
                    />
                  </div>

                  {/* Voce 3: Numero di Telefono */}
                  <div className="form-group">
                    <label htmlFor="contact-phone" className="form-label">
                      Numero di Telefono
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="es. +39 340 123 4567"
                      className="form-input"
                    />
                  </div>

                  {/* Voce 4: Data Preferita */}
                  <div className="form-group">
                    <label htmlFor="contact-date" className="form-label">
                      Data Preferita
                    </label>
                    <input
                      id="contact-date"
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className="form-input"
                    />
                  </div>

                  {/* Voce 5: Il Tuo Messaggio */}
                  <div className="form-group">
                    <label htmlFor="contact-message" className="form-label">
                      Il Tuo Messaggio
                    </label>
                    <input
                      id="contact-message"
                      type="text"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Raccontaci brevemente come possiamo aiutarti..."
                      className="form-input"
                    />
                  </div>

                  {/* Voce 6: Bottone Invia Messaggio (stessa larghezza e altezza dei campi) */}
                  <div className="form-group form-submit-group">
                    <label className="form-label form-label-empty" aria-hidden="true">
                      &nbsp;
                    </label>
                    <button type="submit" className="contact-submit-btn">
                      Invia Messaggio
                    </button>
                  </div>

                </div>
              </form>
            )}

          </div>

          <div className="contact-video-bg">
            <video
              src="/footer-video.webm"
              autoPlay
              loop
              muted
              playsInline
              className="footer-video-player"
              preload="auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
