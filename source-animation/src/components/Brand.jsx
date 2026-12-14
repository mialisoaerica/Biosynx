import React from 'react';
export function Brand({ className = '' }) {
  return (
    <a className={`brand ${className}`} href="#accueil" aria-label="BiosynX — accueil">
      <span className="brand-bio">Bio</span><span className="brand-syn">syn</span><span>X</span><i aria-hidden="true">.</i>
    </a>
  );
}
