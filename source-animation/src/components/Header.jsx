import React from 'react';
import { useEffect, useState } from 'react';
import { Brand } from './Brand.jsx';

export function Header({ content, language, onToggleLanguage, activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Brand />
        <button
          className={`menu-toggle${menuOpen ? ' menu-toggle-open' : ''}`}
          type="button"
          aria-label={menuOpen ? content.closeMenu : content.openMenu}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span />
        </button>
        <nav id="primary-navigation" className={`navigation${menuOpen ? ' navigation-open' : ''}`} aria-label={content.navigationLabel}>
          {content.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={activeSection === item.href ? 'location' : undefined}
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
          <button className="language-switch" type="button" onClick={() => { onToggleLanguage(); closeMenu(); }} aria-label={`${content.languageLabel} : ${content.switchLanguage}`}>
            <span className={language === 'fr' ? 'language-active' : ''}>FR</span>
            <span className="language-separator">/</span>
            <span className={language === 'en' ? 'language-active' : ''}>EN</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
