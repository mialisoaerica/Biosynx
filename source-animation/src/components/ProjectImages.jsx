import React from 'react';

const labels = {
  fr: {
    landscape: 'Paysage de baobabs et carte de Madagascar aux couleurs du drapeau malgache',
    commitment: 'Conçu à Madagascar. Pas de promesse chiffrée sans mesure vérifiable.',
    zebu: ['Un zébu dans un paysage verdoyant', 'Une ressource locale'],
    material: ['Tas de matière organique dans un paysage verdoyant', 'La matière à valoriser'],
    cycle: ['Briquettes, jeune pousse et symbole de cycle dans une main', 'Une démarche circulaire'],
    briquettes: ['Briquettes noires empilées', 'Le combustible envisagé'],
    illustration: 'Visuel d’illustration',
  },
  en: {
    landscape: 'Baobab landscape and map of Madagascar in the colours of its flag',
    commitment: 'Designed in Madagascar. No quantified claims without verifiable measurement. Text in French.',
    zebu: ['A zebu in a green landscape', 'A local resource'],
    material: ['Organic material in a green landscape', 'Material to be put to use'],
    cycle: ['Briquettes, a seedling and a circular arrow held in a hand', 'A circular approach'],
    briquettes: ['A stack of black briquettes', 'The proposed fuel'],
    illustration: 'Illustrative image',
  },
};
const paths = { zebu: 'zebu.jpg', material: 'matiere.jpg', cycle: 'cycle.jpg', briquettes: 'briquettes.jpg' };
export function LandscapeBanner({ language }) {
  return <figure className="site-banner page-width"><img src="./assets/images/madagascar.jpg" alt={labels[language].landscape} width="903" height="235" /></figure>;
}
export function CommitmentBanner({ language }) {
  return <figure className="site-banner commitment-banner page-width"><img src="./assets/images/engagement.jpg" alt={labels[language].commitment} width="811" height="261" loading="lazy" /></figure>;
}
export function PhotoPair({ language, items }) {
  const copy = labels[language];
  return <div className="photo-pair">{items.map((key) => <figure className="photo-card" key={key}>
    <img src={`./assets/images/${paths[key]}`} alt={copy[key][0]} loading="lazy" />
    <figcaption><strong>{copy[key][1]}</strong><span>{copy.illustration}</span></figcaption>
  </figure>)}</div>;
}
