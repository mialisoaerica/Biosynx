import { useEffect, useState } from 'react';

export function useScrollEffects(navigation) {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const root = document.documentElement;
    const heroVisual = document.querySelector('.hero-visual');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let backToTopVisible = false;

    const updateScrollState = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const maxScroll = root.scrollHeight - window.innerHeight;
        const progress = maxScroll > 0 ? Math.min(window.scrollY / maxScroll, 1) : 0;
        root.style.setProperty('--scroll-progress', String(progress));
        if (!reduceMotion && heroVisual) {
          heroVisual.style.setProperty('--hero-parallax', `${Math.min(window.scrollY * 0.018, 14)}px`);
        }

        const nextVisible = window.scrollY > 480;
        if (nextVisible !== backToTopVisible) {
          backToTopVisible = nextVisible;
          setShowBackToTop(nextVisible);
        }
        frame = 0;
      });
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);
    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const sections = navigation
      .map((item) => document.querySelector(item.href))
      .filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver((entries) => {
      const current = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (current) setActiveSection(`#${current.target.id}`);
    }, { rootMargin: '-22% 0px -68% 0px', threshold: 0 });

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [navigation]);

  return { showBackToTop, activeSection };
}
