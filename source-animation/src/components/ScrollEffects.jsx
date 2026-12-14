import React from 'react';
import { Icon } from './Icon.jsx';

export function ScrollProgress() {
  return (
    <div className="scroll-progress" aria-hidden="true">
      <span className="scroll-progress-fill" />
    </div>
  );
}

export function BackToTopButton({ visible, label }) {
  const scrollToTop = () => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <button
      className={`back-to-top${visible ? ' back-to-top-visible' : ''}`}
      type="button"
      aria-label={label}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      onClick={scrollToTop}
    >
      <Icon name="chevron" size={21} />
    </button>
  );
}
