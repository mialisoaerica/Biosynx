import React from 'react';
import { Icon } from '../components/Icon.jsx';
import { SectionHeading } from '../components/SectionHeading.jsx';

export function MachineSection({ content }) {
  return (
    <section className="section machine-section" id="machine">
      <div className="page-width machine-layout">
        <SectionHeading eyebrow={content.eyebrow} title={content.title} description={content.intro} light />
        <div className="feature-grid">
          {content.features.map((feature, index) => (
            <article className="feature-card" key={feature.title} data-reveal>
              <span className="feature-index">0{index + 1}</span>
              <span className="feature-icon"><Icon name={feature.icon} size={21} /></span>
              <h3>{feature.title}</h3>
              <p>{feature.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
