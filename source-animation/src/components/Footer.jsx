import React from 'react';
import { Brand } from './Brand.jsx';

export function Footer({ content, navigation }) {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-block">
          <Brand />
          <p>{content.team}<br />Madagascar</p>
        </div>
        <div className="footer-column">
          <h2>{content.projectLabel}</h2>
          {navigation.map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}
        </div>
        <div className="footer-column">
          <h2>{content.contactLabel}</h2>
          <a href="mailto:biosynx.mg@gmail.com">biosynx.mg@gmail.com</a>
          <span>{content.whatsapp}</span>
        </div>
        <div className="footer-column">
          <h2>{content.socialLabel}</h2>
          <span>{content.facebook}</span>
          <span>{content.instagram}</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>{content.footer}</span>
        <a href="#accueil">{content.backToTop} ↑</a>
      </div>
    </footer>
  );
}
