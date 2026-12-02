# TT SECURITY — Site vitrine institutionnel

Site vitrine réalisé pour **TT SECURITY SARL**, entreprise de sécurité privée au Bénin.

**Voir le site :** https://tt-security-site.onrender.com

## Présentation

Le projet vise à donner à l'entreprise une présence numérique institutionnelle, claire et accessible, avec une présentation structurée de ses activités, de son identité et de ses moyens de contact.

### Fonctionnalités principales

- Interface responsive pour ordinateur, tablette et mobile.
- Contenus disponibles en français, anglais et allemand.
- Thèmes clair et sombre.
- Présentation des services et références de l'entreprise.
- Localisation et itinéraire via Google Maps.
- Parcours de demande de devis et de candidature préparant un message WhatsApp.
- Métadonnées SEO, partage social et sitemap.
- Navigation clavier, libellés accessibles et prise en compte de la préférence de réduction des animations.

> Le site est une vitrine publique. Les formulaires préparent un message WhatsApp : ils ne constituent ni un espace client, ni un portail de candidature, ni un CRM et ne stockent pas de données sur un serveur.

## Technologies

React · Vite · TypeScript · Tailwind CSS

## Lancer le projet en local

```bash
npm install
npm run dev
```

Vérifier la compilation :

```bash
npm run build
npm run preview
```

## Déploiement

Le projet est configuré pour un déploiement Render en site statique :

- Branche : `main`
- Commande de build : `npm ci && npm run build`
- Répertoire publié : `dist`

Le déploiement est déclenché automatiquement après intégration sur `main`.
