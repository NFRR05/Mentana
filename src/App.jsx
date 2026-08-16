import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { NavigationProvider } from './components/PageTransition';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import ProofSection from './components/ProofSection';
import Services from './components/Services';
import Therapists from './components/Therapists';
import Stories from './components/Stories';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import NotFound from './components/NotFound';
import TherapistMatchingPage from './components/TherapistMatchingPage';

function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    const rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [currentPath]);

  // Route matching: home, therapist matching, or 404
  const normalizedPath = currentPath.toLowerCase().replace(/\/+$/, '') || '/';
  const isHome = normalizedPath === '/' || normalizedPath === '/index.html';
  const isMatchingTest = 
    normalizedPath === '/trova-il-tuo-terapeuta' || 
    normalizedPath === '/trova-terapeuta' || 
    normalizedPath === '/test-matching' || 
    normalizedPath === '/terapeuti-test';

  const renderPage = () => {
    if (isMatchingTest) {
      return <TherapistMatchingPage />;
    }

    if (!isHome) {
      return <NotFound />;
    }

    return (
      <>
        <Navbar />
        <Hero />
        <ProofSection />
        <HowItWorks />
        <Services />
        <Therapists />
        <Stories />
        <FAQ />
        <Contact />
      </>
    );
  };

  return (
    <NavigationProvider onPathChange={setCurrentPath} currentPath={currentPath}>
      {renderPage()}
    </NavigationProvider>
  );
}

export default App;
