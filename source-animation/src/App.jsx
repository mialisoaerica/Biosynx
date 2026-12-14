import React from 'react';
import { Header } from './components/Header.jsx';
import { useLanguage } from './hooks/useLanguage.js';
import { useScrollReveal } from './hooks/useScrollReveal.js';
import { useScrollEffects } from './hooks/useScrollEffects.js';
import { BackToTopButton, ScrollProgress } from './components/ScrollEffects.jsx';
import { HeroSection } from './sections/HeroSection.jsx';
import { ChallengeSection } from './sections/ChallengeSection.jsx';
import { ProcessSection } from './sections/ProcessSection.jsx';
import { MachineSection } from './sections/MachineSection.jsx';
import { AmbitionSection } from './sections/AmbitionSection.jsx';
import { LandscapeBanner } from './components/ProjectImages.jsx';
import { ContactSection } from './sections/ContactSection.jsx';

export default function App() {
  const { language, content, toggleLanguage } = useLanguage();
  useScrollReveal();
  const { showBackToTop, activeSection } = useScrollEffects(content.navigation);

  return (
    <div className="site-shell">
      <ScrollProgress />
      <a className="skip-link" href="#main-content">{content.skipToContent}</a>
      <Header content={content} language={language} onToggleLanguage={toggleLanguage} activeSection={activeSection} />
      <main id="main-content">
        <HeroSection content={content.hero} principles={content.principles} />
        <LandscapeBanner language={language} />
        <ChallengeSection content={content.challenge} language={language} />
        <ProcessSection content={content.process} language={language} />
        <MachineSection content={content.machine} language={language} />
        <AmbitionSection content={content.ambition} language={language} />
        <ContactSection content={content.contact} navigation={content.navigation} />
      </main>
      <BackToTopButton visible={showBackToTop} label={content.contact.backToTop} />
    </div>
  );
}
