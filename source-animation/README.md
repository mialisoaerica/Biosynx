# BiosynX — site React

Refonte du site BiosynX en React + Vite, avec une architecture modulaire, une interface responsive et une version de production prête à héberger.

## Architecture

- `src/content/siteContent.js` — contenus français et anglais, séparés de l’interface.
- `src/components/` — navigation, marque, icônes, titres de section et pied de page réutilisables.
- `src/sections/` — sections autonomes de la page d’accueil.
- `src/hooks/` — gestion de la langue, animations d’apparition et effets de défilement.
- `src/styles/` — jetons visuels, thèmes, animations et styles du site.
- `public/` — logo et ressources statiques.
- `dist/` — build de production.

## Lancer le projet

```bash
npm install
npm run dev
```

Sous Windows PowerShell, utilisez `npm.cmd install` et `npm.cmd run dev` si l’exécution de scripts est restreinte.

## Produire et prévisualiser le build

```bash
npm run build
npm run preview
```

Les fichiers à publier se trouvent dans `dist/`.

## Animations et défilement

Le site intègre une barre de progression de lecture, un repère de navigation actif, des apparitions progressives au défilement, un léger effet de profondeur sur le visuel principal et un bouton de retour en haut. Les animations respectent le réglage système « réduire les animations ».

## Données d’impact

Les chiffres non sourcés présents dans le site initial (95 %, 20 % et 80 %) restent retirés. Ils pourront être ajoutés lorsqu’une source, une date et un périmètre de mesure auront été confirmés.
