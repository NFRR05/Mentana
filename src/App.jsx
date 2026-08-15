import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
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

  // Route matching: if route is not home, show custom 404 page
  const normalizedPath = currentPath.toLowerCase().replace(/\/+$/, '') || '/';
  const isHome = normalizedPath === '/' || normalizedPath === '/index.html';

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
}

export default App;
