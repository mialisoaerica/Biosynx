import React from 'react';
import { Icon } from '../components/Icon.jsx';
import { Footer } from '../components/Footer.jsx';

export function ContactSection({ content, navigation }) {
  return (
    <section className="contact-section" id="contact">
      <div className="page-width">
        <div className="contact-panel" data-reveal>
          <div className="contact-copy">
            <p className="eyebrow"><span className="eyebrow-dot" />{content.eyebrow}</p>
            <h2>{content.title}</h2>
            <p>{content.body}</p>
          </div>
          <a className="button button-light" href="mailto:biosynx.mg@gmail.com">{content.action}<Icon name="arrow" size={17} /></a>
        </div>
        <Footer content={content} navigation={navigation} />
      </div>
    </section>
  );
}
