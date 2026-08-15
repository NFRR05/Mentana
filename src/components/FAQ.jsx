import React, { useState } from 'react';

const faqData = [
  {
    question: 'Come funziona il primo colloquio conoscitivo?',
    answer: 'Il primo colloquio è un’opportunità per incontrare il tuo terapeuta in videochiamata protetta, condividere le tue motivazioni e definire insieme gli obiettivi del percorso. Dura 50 minuti e si svolge in un clima di ascolto, empatia e totale assenza di giudizio.'
  },
  {
    question: 'Come viene selezionato il terapeuta più adatto a me?',
    answer: 'Attraverso un questionario clinico iniziale di matching analizziamo le tue aree di bisogno (ansia, relazioni, crescita personale, umore, ecc.) e le tue preferenze. Il nostro algoritmo clinico ti abbinerà allo specialista con la specializzazione ed esperienza più adatta a te.'
  },
  {
    question: 'Le sedute online sono coperte da privacy e segreto professionale?',
    answer: 'Assolutamente sì. La nostra piattaforma rispetta i più rigorosi standard europei GDPR e sanitari con crittografia end-to-end. Tutti i nostri professionisti sono iscritti all’Albo degli Psicologi o Medici e vincolati dal segreto professionale deontologico.'
  },
  {
    question: 'Quanto dura un percorso terapeutico e con quale frequenza?',
    answer: 'La durata e la frequenza delle sedute (generalmente settimanale o quindicinale) variano in base alle tue esigenze specifiche e vengono concordate direttamente con il tuo terapeuta. Sei sempre libero di rimodulare, sospendere o concludere il percorso in qualsiasi momento.'
  },
  {
    question: 'Quanto costa una seduta e le spese sono detraibili?',
    answer: 'Le sedute hanno tariffe chiare e trasparenti a partire da 49€, senza costi nascosti né abbonamenti obbligatori. Essendo prestazioni sanitarie erogate da professionisti abilitati, tutte le sedute sono detraibili fiscalmente al 19% nella dichiarazione dei redditi.'
  },
  {
    question: 'Cosa succede se non mi trovo bene con il terapeuta assegnato?',
    answer: 'L’intesa e la fiducia con il proprio terapeuta sono essenziali. Se durante il percorso senti che il professionista non corrisponde alle tue aspettative, puoi richiedere gratuitamente il cambio terapeuta in qualsiasi momento dalla tua area personale.'
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleItem = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="faq-section" id="faq">
      <div className="faq-container">
        
        <header className="faq-header">
          <h2 className="faq-title-main">Domande Frequenti.</h2>
          <p className="faq-subtitle">
            Risposte chiare alle domande più comuni su come iniziare, modalità delle sedute, privacy e costi.
          </p>
        </header>

        <div className="faq-list">
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index} 
                className={`faq-item ${isOpen ? 'is-open' : ''}`}
              >
                <button 
                  className="faq-question-btn"
                  onClick={() => toggleItem(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                >
                  <span className="faq-question-text">{item.question}</span>
                  <span className="faq-icon-wrapper" aria-hidden="true">
                    <svg 
                      className="faq-icon" 
                      width="16" 
                      height="16" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2.2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    >
                      <line x1="12" y1="5" x2="12" y2="19"></line>
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                    </svg>
                  </span>
                </button>

                <div 
                  id={`faq-answer-${index}`}
                  className="faq-answer-container"
                  style={{
                    maxHeight: isOpen ? '240px' : '0px',
                    opacity: isOpen ? 1 : 0
                  }}
                >
                  <div className="faq-answer-inner">
                    <p className="faq-answer-text">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FAQ;
