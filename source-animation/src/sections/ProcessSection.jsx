import React from 'react';
import { PhotoPair } from '../components/ProjectImages.jsx';
import { Icon } from '../components/Icon.jsx';
import { SectionHeading } from '../components/SectionHeading.jsx';

export function ProcessSection({ content, language }) {
  return (
    <section className="section process-section" id="procede">
      <div className="page-width">
        <div className="process-heading-row">
          <SectionHeading eyebrow={content.eyebrow} title={content.title} />
          <p className="process-intro" data-reveal>{content.intro}</p>
        </div>
        <ol className="process-grid">
          {content.steps.map((step, index) => (
            <li className="process-card" key={step.title} data-reveal>
              <div className="process-card-image">{index === 2 ? <span className="process-monitor" aria-hidden="true"><Icon name="signal" size={38} /></span> : <img src={`./assets/images/${['matiere.jpg', 'machine-reference.png', '', 'briquettes.jpg'][index]}`} alt="" loading="lazy" />}</div>
              <div className="process-card-top"><span className="step-number">0{index + 1}</span><span className="step-icon"><Icon name={step.icon} size={21} /></span></div>
              <h3>{step.title}</h3><p>{step.body}</p>
            </li>
          ))}
        </ol>
        <PhotoPair language={language} items={['cycle', 'briquettes']} />
      </div>
    </section>
  );
}
