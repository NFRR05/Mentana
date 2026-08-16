import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';
import InteractiveFlower from './InteractiveFlower';
import Contact from './Contact';
import { 
  ArrowLeft, 
  ArrowRight, 
  Check, 
  RotateCcw
} from 'lucide-react';

const therapistsDatabase = [
  {
    id: 'elena-moretti',
    name: 'Dott.ssa Elena Moretti',
    role: 'Psicoterapeuta Cognitivo-Comportamentale (CBT)',
    experience: '12 anni di esperienza clinica',
    image: '/therapist-1.jpg',
    specialties: ['Ansia e Attacchi di Panico', 'Gestione dello Stress', 'Fobie e Blocchi Emotivi', 'CBT Avanzata'],
    targetAreas: ['ansia', 'burnout', 'crescita', 'altro'],
    gender: 'female',
    style: 'cbt',
    bio: 'Specializzata in psicoterapia cognitivo-comportamentale, la Dott.ssa Moretti adotta un approccio concreto, orientato al presente e alla risoluzione rapida di schemi disfunzionali e stati ansiosi acuti.',
    matchingReason: 'Il tuo profilo evidenzia il bisogno di strategie pratiche, misurabili e validate scientificamente per superare l’ansia e ritrovare serenità e padronanza emotiva.',
    availability: 'Mattina e Pomeriggio (Online)'
  },
  {
    id: 'marco-valenti',
    name: 'Dott. Marco Valenti',
    role: 'Psichiatra e Psicoterapeuta Integrato',
    experience: '16 anni di esperienza clinica',
    image: '/therapist-2.jpg',
    specialties: ['Burnout & Sovraccarico Lavorativo', 'Disturbi dell’Umore', 'Terapia Medica Integrata', 'Stress Cronico'],
    targetAreas: ['burnout', 'umore', 'ansia', 'altro'],
    gender: 'male',
    style: 'integrato',
    bio: 'Medico psichiatra e psicoterapeuta, il Dott. Valenti offre una visione olistica del benessere psicofisico, eccellendo nella decostruzione dello stress da prestazione e nella prevenzione del burnout.',
    matchingReason: 'Perfetto per chi vive dinamiche di forte pressione professionale o calo energetico e necessita di un inquadramento clinico profondo e integrato.',
    availability: 'Pomeriggio e Sera (Online)'
  },
  {
    id: 'chiara-rinaldi',
    name: 'Dott.ssa Chiara Rinaldi',
    role: 'Psicoterapeuta Sistemico-Relazionale',
    experience: '10 anni di esperienza clinica',
    image: '/therapist-3.jpg',
    specialties: ['Terapia di Coppia e Relazioni', 'Crescita Personale', 'Dinamiche Familiari', 'Autostima & Confini'],
    targetAreas: ['coppia', 'crescita', 'umore', 'altro'],
    gender: 'female',
    style: 'relazionale',
    bio: 'Formatasi nel modello sistemico-relazionale, la Dott.ssa Rinaldi accompagna singoli e coppie nel ridefinire i pattern comunicativi, elaborare vissuti relazionali complessi e valorizzare la propria unicità.',
    matchingReason: 'Ideale per esplorare le dinamiche affettive, migliorare la qualità dei legami e costruire un percorso di fioritura personale e consapevolezza.',
    availability: 'Mattina, Pomeriggio e Sera (Online)'
  }
];

const questionsData = [
  {
    id: 1,
    category: 'Area Principale',
    title: 'Cosa ti porta a cercare un supporto terapeutico oggi?',
    subtitle: 'Seleziona l’area su cui desideri concentrarti maggiormente nel tuo percorso.',
    key: 'area',
    options: [
      { id: 'ansia', label: 'Ansia, attacchi di panico o stress costante' },
      { id: 'burnout', label: 'Burnout, pressione lavorativa ed esaurimento' },
      { id: 'coppia', label: 'Difficoltà relazionali o terapia di coppia' },
      { id: 'crescita', label: 'Crescita personale, autostima e consapevolezza' },
      { id: 'umore', label: 'Fasi di tristezza, calo dell’umore o lutto' },
      { id: 'altro', label: 'Un momento di cambiamento o transizione di vita' }
    ]
  },
  {
    id: 2,
    category: 'Esperienza Precedente',
    title: 'Hai già avuto esperienze precedenti con la psicoterapia?',
    subtitle: 'Questo ci aiuta a calibrare il ritmo e l’approccio iniziale del professionista.',
    key: 'experience',
    options: [
      { id: 'first_time', label: 'No, è la mia primissima volta in terapia' },
      { id: 'positive_past', label: 'Sì, ho già fatto percorsi e mi sono stati utili' },
      { id: 'negative_past', label: 'Sì, ma in passato non mi sono trovato/a bene' }
    ]
  },
  {
    id: 3,
    category: 'Approccio Terapeutico',
    title: 'Che tipo di impostazione clinica senti più affine a te?',
    subtitle: 'Tutti i nostri terapeuti sono abilitati e adottano metodologie scientificamente validate.',
    key: 'style',
    options: [
      { id: 'cbt', label: 'Pratico, orientato a obiettivi concreti e tecniche quotidiane (CBT)' },
      { id: 'relazionale', label: 'Introspettivo, incentrato su relazioni, emozioni e vissuti familiari' },
      { id: 'integrato', label: 'Medico-clinico integrato, con visione globale di mente e corpo' },
      { id: 'any', label: 'Non ho preferenze particolari, mi affido alla valutazione clinica' }
    ]
  },
  {
    id: 4,
    category: 'Profilo Terapeuta',
    title: 'Hai preferenze sul profilo del professionista assegnato?',
    subtitle: 'Creare un’alleanza terapeutica solida parte dal sentirsi pienamente a proprio agio.',
    key: 'genderPreference',
    options: [
      { id: 'no_pref', label: 'Nessuna preferenza di genere (valuta solo la competenza clinica)' },
      { id: 'female', label: 'Preferisco una terapeuta donna' },
      { id: 'male', label: 'Preferisco un terapeuta uomo' },
      { id: 'senior', label: 'Preferisco un terapeuta Senior con oltre 10 anni di esperienza' }
    ]
  },
  {
    id: 5,
    category: 'Disponibilità & Formato',
    title: 'Quale fascia oraria si adatta meglio alla tua routine?',
    subtitle: 'Tutte le sedute si svolgono comodamente online in videochiamata protetta.',
    key: 'availabilityPreference',
    options: [
      { id: 'morning', label: 'Mattina (fascia 08:30 – 13:00)' },
      { id: 'afternoon', label: 'Pomeriggio (fascia 13:00 – 18:30)' },
      { id: 'evening', label: 'Sera (fascia 18:30 – 21:00)' },
      { id: 'flexible', label: 'Flessibile (qualsiasi orario in base alla disponibilità)' }
    ]
  }
];

const TherapistMatchingPage = () => {
  const [step, setStep] = useState('intro');
  const [answers, setAnswers] = useState({});
  const [loadingStage, setLoadingStage] = useState(0);
  const [matchedTherapist, setMatchedTherapist] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [step]);

  const handleSelectOption = (questionKey, optionId) => {
    setAnswers(prev => ({ ...prev, [questionKey]: optionId }));
  };

  const handleNext = () => {
    if (step === 'intro') {
      setStep(1);
    } else if (typeof step === 'number') {
      if (step < questionsData.length) {
        setStep(step + 1);
      } else {
        computeMatch();
      }
    }
  };

  const handleBack = () => {
    if (step === 1) {
      setStep('intro');
    } else if (typeof step === 'number' && step > 1) {
      setStep(step - 1);
    } else if (step === 'result') {
      setStep(5);
    }
  };

  const computeMatch = () => {
    setStep('loading');
    setLoadingStage(0);

    const stageTimer1 = setTimeout(() => setLoadingStage(1), 500);
    const stageTimer2 = setTimeout(() => setLoadingStage(2), 1100);

    const finishTimer = setTimeout(() => {
      const userArea = answers.area || 'ansia';
      const userStyle = answers.style || 'any';
      const userGender = answers.genderPreference || 'no_pref';

      const scored = therapistsDatabase.map(t => {
        let score = 75;
        if (t.targetAreas.includes(userArea)) score += 15;
        if (userStyle !== 'any' && t.style === userStyle) score += 5;
        if (userGender === 'female' && t.gender === 'female') score += 3;
        if (userGender === 'male' && t.gender === 'male') score += 3;
        if (userGender === 'senior') score += 3;
        return { ...t, matchPercentage: Math.min(score, 98) };
      });

      scored.sort((a, b) => b.matchPercentage - a.matchPercentage);

      setMatchedTherapist(scored[0]);
      setStep('result');
    }, 1600);

    return () => {
      clearTimeout(stageTimer1);
      clearTimeout(stageTimer2);
      clearTimeout(finishTimer);
    };
  };

  const handleRestart = () => {
    setAnswers({});
    setStep('intro');
    setMatchedTherapist(null);
  };

  const currentQuestion = typeof step === 'number' ? questionsData[step - 1] : null;
  const isCurrentAnswered = currentQuestion ? !!answers[currentQuestion.key] : false;
  const progressPercent = typeof step === 'number' ? ((step) / questionsData.length) * 100 : 0;

  return (
    <div className="matching-page-wrapper">
      <Navbar forceScrolled={true} />

      <main className="matching-main-container">
        {/* Ambient Brand Flower strictly behind content */}
        <div className="matching-flower-bg">
          <InteractiveFlower 
            size={560} 
            position={{ top: '-140px', right: '-220px' }} 
            baseRotation={15} 
            rotateDirection={1} 
            speed={0.25} 
            color="#fbf8a2"
          />
        </div>

        {/* =========================================================================
            STATE 1: INTRO SCREEN (Clean, unboxed)
            ========================================================================= */}
        {step === 'intro' && (
          <section className="matching-intro-card">
            <h1 className="matching-intro-title">
              Trova il Terapeuta <br />
              <span className="serif-italic">Perfetto per Te.</span>
            </h1>

            <p className="matching-intro-desc">
              Ogni persona è unica. Rispondi a 5 rapide domande per permetterci di abbinarti 
              al professionista abilitato più affine al tuo vissuto, ai tuoi obiettivi e alla tua sensibilità.
            </p>

            <div className="matching-intro-actions">
              <button 
                className="nav-cta matching-start-btn" 
                onClick={handleNext}
              >
                Inizia il Questionario
                <ArrowRight size={18} className="btn-arrow" />
              </button>
            </div>
          </section>
        )}

        {/* =========================================================================
            STATE 2: QUESTION STEPS (1 TO 5)
            ========================================================================= */}
        {typeof step === 'number' && currentQuestion && (
          <section className="matching-step-card">
            {/* Header with Progress Bar */}
            <header className="matching-card-header">
              <div className="matching-header-meta">
                <button 
                  className="matching-back-link" 
                  onClick={handleBack}
                  aria-label="Torna al passaggio precedente"
                >
                  <ArrowLeft size={16} />
                  <span>Indietro</span>
                </button>

                <span className="matching-step-counter">
                  Passo <strong>{step}</strong> di {questionsData.length}
                </span>
              </div>

              {/* Minimal Progress Bar */}
              <div className="matching-progress-track" role="progressbar" aria-valuenow={progressPercent} aria-valuemin="0" aria-valuemax="100">
                <div 
                  className="matching-progress-fill" 
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </header>

            {/* Question Heading */}
            <div className="matching-question-block">
              <span className="matching-question-category">{currentQuestion.category}</span>
              <h2 className="matching-question-title">{currentQuestion.title}</h2>
              <p className="matching-question-subtitle">{currentQuestion.subtitle}</p>
            </div>

            {/* Options Selector Grid (Clean text, no icons, no badges) */}
            <div className="matching-options-grid">
              {currentQuestion.options.map((option) => {
                const isSelected = answers[currentQuestion.key] === option.id;

                return (
                  <button
                    key={option.id}
                    type="button"
                    className={`matching-option-item ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => handleSelectOption(currentQuestion.key, option.id)}
                  >
                    <div className="option-indicator-circle">
                      {isSelected && <Check size={13} className="check-icon" />}
                    </div>

                    <span className="option-label-text">{option.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Footer Navigation */}
            <footer className="matching-card-footer">
              <div className="matching-footer-tip">
                <span>Le tue preferenze possono essere modificate in qualsiasi momento.</span>
              </div>

              <button
                type="button"
                className="nav-cta matching-next-btn"
                disabled={!isCurrentAnswered}
                onClick={handleNext}
              >
                {step === questionsData.length ? 'Trova Match' : 'Continua'}
                <ArrowRight size={18} className="btn-arrow" />
              </button>
            </footer>
          </section>
        )}

        {/* =========================================================================
            STATE 3: LOADING MATCH SCREEN
            ========================================================================= */}
        {step === 'loading' && (
          <section className="matching-loader-card">
            <div className="matching-loader-spinner-wrapper">
              <div className="matching-spinning-flower">
                <img src="/logo-mentana.svg" alt="Mentana Matching" />
              </div>
            </div>

            <h2 className="matching-loader-title">
              {loadingStage === 0 && "Analisi clinica delle tue risposte..."}
              {loadingStage === 1 && "Verifica disponibilità e specializzazioni..."}
              {loadingStage === 2 && "Selezione del terapeuta ideale completata!"}
            </h2>

            <p className="matching-loader-desc">
              Stiamo applicando i criteri di compatibilità per individuare il professionista 
              più indicato per il tuo percorso.
            </p>
          </section>
        )}

        {/* =========================================================================
            STATE 4: MATCH RESULT SHOWCASE
            ========================================================================= */}
        {step === 'result' && matchedTherapist && (
          <section className="matching-result-view">
            {/* Top Match Banner */}
            <div className="matching-result-hero-banner">
              <span className="result-match-badge">
                Compatibilità Clinica: <strong>{matchedTherapist.matchPercentage}%</strong>
              </span>
              <h1 className="matching-result-title">
                Abbiamo trovato il tuo <span className="serif-italic">Terapeuta Ideale.</span>
              </h1>
              <p className="matching-result-lead">
                In base alle tue risposte, ecco il professionista abilitato con il profilo clinico più indicato per accompagnarti.
              </p>
            </div>

            {/* Matched Therapist Detailed Card */}
            <article className="matching-therapist-card">
              <div className="therapist-card-visual">
                <img 
                  src={matchedTherapist.image} 
                  alt={matchedTherapist.name} 
                  className="therapist-portrait-img"
                />
                <div className="therapist-affinity-chip">
                  {matchedTherapist.matchPercentage}% Match
                </div>
              </div>

              <div className="therapist-card-details">
                <div className="therapist-header-row">
                  <div>
                    <h2 className="therapist-full-name">{matchedTherapist.name}</h2>
                    <p className="therapist-specialization-role">{matchedTherapist.role}</p>
                  </div>
                  <span className="therapist-exp-badge">
                    {matchedTherapist.experience}
                  </span>
                </div>

                <div className="therapist-match-explanation">
                  <span className="explanation-header">Perché questo match fa per te:</span>
                  <p className="explanation-text">{matchedTherapist.matchingReason}</p>
                </div>

                <p className="therapist-bio-text">{matchedTherapist.bio}</p>

                {/* Specialties Badges */}
                <div className="therapist-specialties-tags">
                  {matchedTherapist.specialties.map((spec, i) => (
                    <span key={i} className="specialty-pill">{spec}</span>
                  ))}
                </div>

                {/* Booking & Actions (No icon inside button text) */}
                <div className="therapist-card-actions">
                  <a 
                    href="#contact" 
                    className="nav-cta matching-book-btn"
                    onClick={(e) => {
                      const contactElem = document.getElementById('contact');
                      if (contactElem) {
                        e.preventDefault();
                        contactElem.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                  >
                    Prenota il Primo Colloquio con {matchedTherapist.name.split(' ')[1]}
                  </a>
                </div>
              </div>
            </article>

            {/* Reset / Redo Assessment Link */}
            <div className="matching-restart-box">
              <button 
                type="button" 
                className="matching-restart-btn"
                onClick={handleRestart}
              >
                <RotateCcw size={15} />
                <span>Ripeti il questionario con altre preferenze</span>
              </button>
            </div>
          </section>
        )}
      </main>

      {/* Form Contatto e Footer */}
      <Contact />
    </div>
  );
};

export default TherapistMatchingPage;
