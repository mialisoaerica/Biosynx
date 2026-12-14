import React from 'react';
export function SectionHeading({ eyebrow, title, description, light = false, className = '' }) {
  return (
    <div className={`section-heading${light ? ' section-heading-light' : ''} ${className}`} data-reveal>
      <p className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}
