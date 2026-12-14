import React from 'react';
import { CommitmentBanner } from '../components/ProjectImages.jsx';
import { Icon } from '../components/Icon.jsx';
import { SectionHeading } from '../components/SectionHeading.jsx';

export function AmbitionSection({ content, language }) {
  return (
    <section className="section ambition-section">
      <div className="page-width ambition-panel">
        <div className="ambition-main" data-reveal>
          <SectionHeading eyebrow={content.eyebrow} title={content.title} light />
          <p className="ambition-body">{content.body}</p>
          <p className="ambition-note"><Icon name="leaf" size={18} />{content.note}</p>
        </div>
        <ul className="ambition-points" aria-label="BiosynX — ambitions">
          {content.points.map((point, index) => (
            <li key={point} data-reveal><span>0{index + 1}</span><strong>{point}</strong><Icon name="arrow" size={16} /></li>
          ))}
        </ul>
      </div>
      <CommitmentBanner language={language} />
    </section>
  );
}
