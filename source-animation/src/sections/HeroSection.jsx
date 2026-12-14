import React from 'react';
import { Icon } from '../components/Icon.jsx';

export function HeroSection({ content, principles }) {
  return (
    <>
      <section className="hero page-width" id="accueil">
        <div className="hero-copy" data-reveal>
          <p className="eyebrow"><span className="eyebrow-dot" />{content.eyebrow}</p>
          <h1>{content.titleLead}<br /><em>{content.titleAccent}</em></h1>
          <p className="hero-description">{content.description}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#procede">{content.primaryAction}<Icon name="arrow" size={17} /></a>
            <a className="button button-text" href="#contact">{content.secondaryAction}<span aria-hidden="true">↗</span></a>
          </div>
          <p className="hero-location"><span className="location-mark" aria-hidden="true">✳</span>{content.location}</p>
        </div>
        <div className="hero-visual" data-reveal>
          <div className="hero-visual-header"><span className="visual-status"><i />{content.visualLabel}</span><span>{content.visualNumber}</span></div>
          <figure className="hero-logo-frame">
            <img src="./biosynx-logo.jpg" alt={content.imageAlt} width="2048" height="1039" />
          </figure>
          <div className="hero-flow" role="group" aria-label={`${content.inputLabel} : ${content.inputValue} → ${content.outputLabel} : ${content.outputValue}`}>
            <div><span>{content.inputLabel}</span><strong>{content.inputValue}</strong></div>
            <span className="flow-arrow" aria-hidden="true">→</span>
            <div><span>{content.outputLabel}</span><strong>{content.outputValue}</strong></div>
          </div>
          <span className="hero-visual-index" aria-hidden="true">B · X</span>
        </div>
      </section>
      <section className="principles page-width" aria-label="BiosynX — principes">
        {principles.map((principle) => (
          <article className="principle" key={principle.title}>
            <span className="principle-icon"><Icon name={principle.icon} size={19} /></span>
            <div><h2>{principle.title}</h2><p>{principle.detail}</p></div>
          </article>
        ))}
      </section>
    </>
  );
}
