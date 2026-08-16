import React, { useState, useEffect, createContext, useContext, useCallback } from 'react';
import MentanaLogo from './MentanaLogo';

const NavigationContext = createContext({
  navigate: () => {},
  currentPath: window.location.pathname,
  isTransitioning: false
});

export const useNavigation = () => useContext(NavigationContext);

export const NavigationProvider = ({ children, onPathChange, currentPath }) => {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [pendingPath, setPendingPath] = useState(null);

  const navigate = useCallback((targetUrl) => {
    if (!targetUrl) return;

    const currentNorm = window.location.pathname.toLowerCase().replace(/\/+$/, '') || '/';
    
    // Parse target url
    const parser = document.createElement('a');
    parser.href = targetUrl;
    const targetNorm = parser.pathname.toLowerCase().replace(/\/+$/, '') || '/';
    const targetHash = parser.hash;

    // If navigating to exact same page without hash, do nothing
    if (currentNorm === targetNorm && (!targetHash || targetHash === window.location.hash)) {
      return;
    }

    // If navigating to a hash on the current page, just scroll smoothly
    if (currentNorm === targetNorm && targetHash) {
      const elem = document.querySelector(targetHash);
      if (elem) {
        elem.scrollIntoView({ behavior: 'smooth' });
        window.history.pushState({}, '', targetUrl);
        return;
      }
    }

    // Otherwise, trigger the full-page flower transition
    setIsTransitioning(true);
    setPendingPath(targetUrl);

    // Mid-transition: switch route and scroll to top when rotation completes and expansion begins
    setTimeout(() => {
      window.history.pushState({}, '', targetUrl);
      if (onPathChange) {
        onPathChange(parser.pathname);
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
    }, 700);

    // End transition: cleanup and handle anchor if present
    setTimeout(() => {
      setIsTransitioning(false);
      setPendingPath(null);

      if (targetHash) {
        setTimeout(() => {
          const elem = document.querySelector(targetHash);
          if (elem) {
            elem.scrollIntoView({ behavior: 'smooth' });
          }
        }, 80);
      }
    }, 1550);
  }, [onPathChange]);

  // Global click listener to intercept internal <a> tags
  useEffect(() => {
    const handleGlobalClick = (e) => {
      // Find closest anchor tag
      const anchor = e.target.closest('a');
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      const target = anchor.getAttribute('target');

      // Ignore external links, mailto, tel, downloads, or new tabs
      if (!href || href.startsWith('mailto:') || href.startsWith('tel:') || target === '_blank' || anchor.hasAttribute('download')) {
        return;
      }

      // Check if it's an internal link
      const isInternal = href.startsWith('/') || href.startsWith('#') || href.startsWith(window.location.origin);
      if (!isInternal) return;

      const parser = document.createElement('a');
      parser.href = href;
      const currentNorm = window.location.pathname.toLowerCase().replace(/\/+$/, '') || '/';
      const targetNorm = parser.pathname.toLowerCase().replace(/\/+$/, '') || '/';

      // If switching pages OR navigating from another page to home with hash (e.g. from /trova-il-tuo-terapeuta to /#valori)
      if (currentNorm !== targetNorm) {
        e.preventDefault();
        navigate(href);
      }
    };

    document.addEventListener('click', handleGlobalClick);
    return () => document.removeEventListener('click', handleGlobalClick);
  }, [navigate]);

  return (
    <NavigationContext.Provider value={{ navigate, currentPath, isTransitioning }}>
      {children}

      {/* Fullscreen Page Transition Overlay */}
      {isTransitioning && (
        <div className="page-transition-overlay" aria-hidden="true">
          <div className="page-transition-flower-wrap">
            <MentanaLogo size={200} color="#1A1A1A" className="page-transition-flower" />
          </div>
        </div>
      )}
    </NavigationContext.Provider>
  );
};

export default NavigationProvider;
