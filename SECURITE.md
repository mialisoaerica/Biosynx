# Sécurité du site

Le site publié à la racine utilise une politique de sécurité du contenu (CSP) dans `index.html` : les scripts, styles et connexions sont limités au site lui-même ; les objets et cadres intégrés sont interdits. La politique de référent est `no-referrer`. Le site ne comprend ni authentification, ni serveur applicatif, ni formulaire de collecte.

## Après une reconstruction

Le projet source se trouve dans `source-animation/`. Une nouvelle compilation génère un autre `index.html` : avant publication, recopier dans son `<head>` les balises `Content-Security-Policy` et `referrer` de l’`index.html` situé à la racine, puis vérifier les fonctionnalités. Sans cette étape, ces protections ne seront pas conservées.

## Renforcement côté hébergeur

La balise CSP ne remplace pas les en-têtes HTTP. Configurer sur l’hébergeur, si celui-ci le permet :

- HTTPS obligatoire et HSTS (`Strict-Transport-Security`), uniquement après avoir vérifié que le site et tous les sous-domaines concernés prennent en charge HTTPS ;
- `X-Content-Type-Options: nosniff` ;
- `X-Frame-Options: DENY` ou une CSP HTTP incluant `frame-ancestors 'none'`, afin d’empêcher l’intégration du site dans un cadre ;
- une `Permissions-Policy` adaptée aux fonctionnalités réellement utilisées ;
- une CSP HTTP équivalente à celle de la page, avec `frame-ancestors 'none'`. Tester avant déploiement.

Protéger aussi le compte et le dépôt de publication avec l’authentification à deux facteurs et des accès limités. Ces réglages ne sont pas activés par les fichiers de cette archive.
