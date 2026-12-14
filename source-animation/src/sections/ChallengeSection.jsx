import React from 'react';
import { PhotoPair } from '../components/ProjectImages.jsx';
import { Icon } from '../components/Icon.jsx';
import { SectionHeading } from '../components/SectionHeading.jsx';

export function ChallengeSection({ content, language }) {
  return (
    <section className="section challenge-section" id="enjeu">
      <div className="page-width challenge-layout">
        <SectionHeading eyebrow={content.eyebrow} title={content.title} />
        <div className="challenge-copy" data-reveal>
          <p>{content.body}</p>
          <aside className="transparency-note">
            <span className="note-icon"><Icon name="cycle" size={18} /></span>
            <div><strong>{content.calloutTitle}</strong><p>{content.callout}</p></div>
          </aside>
          <figure className="reference-forest"><img src="./assets/images/foret-reference.png" alt={language === 'fr' ? 'Illustration de la déforestation' : 'Illustration of deforestation'} loading="lazy" /><figcaption>{language === 'fr' ? 'Visuel d’illustration' : 'Illustrative image'}</figcaption></figure>
        </div>
      </div>
      <div className="page-width"><PhotoPair language={language} items={['zebu', 'material']} /></div>
    </section>
  );
}
