# Déploiement du site TT SECURITY

## Architecture

Le site public est une application React, TypeScript et Vite servie comme site statique Render.
Le build écrit les fichiers publiables dans `dist/`. Le blueprint `render.yaml` configure le build,
le répertoire de publication et des en-têtes HTTP de sécurité.

Les fichiers `app.ts` et `render.ts` décrivent un ancien récepteur de webhooks Render/GitHub. Ils ne
font pas partie du site vitrine et ne doivent pas être déployés sur son service statique. Aucun
formulaire, API publique ou stockage de données personnelles n'est activé.
Le site statique utilise `package.json` et `package-lock.json`.

## Déploiement sur Render

1. Connecter le dépôt à Render et choisir la branche `main`.
2. Créer le service à partir du blueprint `render.yaml` (type **Static Site**).
3. Vérifier que la commande de build est `npm ci && npm run build` et le répertoire publié `dist`.
4. Définir un domaine personnalisé avant de configurer l'URL canonique ou un sitemap.
5. Vérifier la réponse publique, les liens d'appel et le lien WhatsApp après le premier déploiement.

Le site n'a besoin d'aucune variable d'environnement secrète. Les paramètres du webhook historique
ne doivent pas être ajoutés au service statique.

## Contenu et intégrations

- Le fichier `public/tt-security-logo.png` est extrait de l’image fournie par la direction
  (853 × 747 px), sans redessin ni déformation, avec le fond blanc retiré pour l’intégration sur
  fond sombre. Un original vectoriel reste préférable pour l’impression.
- La présentation de l’entreprise publiée sur la page « À propos » reprend le texte disponible
  dans `docs/contenu-institutionnel-v1.md`. Le texte intégral distinct mentionné dans le brief n’est
  pas présent dans les fichiers du projet et n’a pas été reconstitué.
- Confirmer les références et obtenir les autorisations de citation nécessaires.
- Confirmer les biographies, les titres, l'e-mail, les horaires et les zones d'intervention.
- La section Contact intègre la carte Google Maps officielle fournie par TT SECURITY et un itinéraire basé sur ses coordonnées cartographiques.
- Valider le circuit de confidentialité et de traitement des demandes avant d'activer un formulaire.

Les éléments non confirmés ne sont pas affichés sur le site. La carte est chargée de façon
différée; son contenu et les itinéraires sont fournis par Google Maps. Les deux numéros de téléphone
communiqués sont les seuls moyens de contact publiés; le formulaire reste désactivé.

## SEO et domaine

Les métadonnées françaises et `robots.txt` sont en place. Le domaine n'étant pas confirmé, aucune
URL canonique ni entrée de sitemap n'est inventée. Ajouter ces éléments après le choix du domaine,
puis vérifier les URLs et les métadonnées sociales en production.
