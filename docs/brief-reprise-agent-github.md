# TT SECURITY 2026 — Brief de reprise pour agent IA connecté à GitHub

**Dépôt :** dodjust229/TT-security-  
**Branche de référence :** main  
**Statut :** V0 technique / contenu de travail  
**Mission :** reprendre le projet là où il se trouve, auditer, construire et livrer une V1 institutionnelle professionnelle.

## 1. Règle de travail

Tu es l'agent d'exécution du dépôt. Tu dois agir sur les fichiers, produire des commits cohérents et vérifiables, et rendre compte de ce que tu as réellement fait. Ne te limite pas à des recommandations ou à des extraits de code.

Avant toute modification :
1. Lis l'intégralité des fichiers utiles et comprends la structure réelle du dépôt.
2. Identifie la technologie, les commandes de build, les dépendances et le mode de déploiement réellement compatibles.
3. Examine l'historique Git et les changements déjà présents.
4. Établis un état initial : fichiers conservés, fichiers à corriger, incohérences et risques.
5. Ne supprime et ne remplace aucun fichier sans comprendre son rôle.

Travaille par étapes cohérentes. Si possible, utilise une branche de travail et propose une Pull Request vers main. Si ton environnement impose de travailler sur main, fais des commits atomiques, explicites et réversibles. Ne réécris jamais l'historique et ne force jamais un push.

## 2. Documents de référence à lire en priorité

- docs/contenu-institutionnel-v1.md : contenu institutionnel, dirigeants, références et informations en attente de validation.
- docs/parcours-demande-de-devis-v1.md : parcours de contact et de demande de devis, règles de sécurité et dépendances.
- README.md : état technique et déploiement annoncé, à vérifier par rapport aux fichiers réels.

Ces documents sont des sources de travail. Les mentions « à confirmer », « sous réserve de validation » ou « ne pas publier » sont impératives.

## 3. Identité et ambition du site

Créer un site institutionnel de sécurité privée au niveau professionnel, avec une direction artistique cinématique, sobre, premium, crédible et contemporaine.

Le rendu doit évoquer :
- maîtrise et vigilance ;
- confiance institutionnelle ;
- rigueur et présence ;
- protection des personnes et des biens.

Éviter :
- les templates génériques reconnaissables ;
- l'esthétique de jeu vidéo ou militaire caricaturale ;
- les effets lumineux excessifs, dégradés criards et animations gadgets ;
- les murs de texte ;
- les carrousels inutiles ;
- les vidéos lourdes en lecture automatique ;
- les visuels IA qui donnent l'impression d'être des photographies documentaires de TT SECURITY.

Palette proposée à adapter au logo officiel lorsqu'il sera disponible : bleu nuit / graphite, tons clairs sobres et accent discret. Ne pas inventer ni redessiner le logo officiel. En attendant, utiliser une signature typographique provisoire clairement remplaçable.

## 4. Périmètre fonctionnel V1

Construire un site public en français, responsive, mobile-first, structuré autour de cinq pages ou sections clairement navigables :

1. **Accueil** : proposition de valeur, présentation courte, domaines d'intervention, preuves de sérieux validables, appels à l'action.
2. **À propos** : entreprise, gouvernance et section carrière informative uniquement.
3. **Services** : présentation des quatre domaines confirmés, sans inventer de sous-services.
4. **Références** : références uniquement avec formulations prudentes et clairement soumises à autorisation de publication ; ne pas afficher de logos non autorisés.
5. **Contact** : coordonnées officielles, WhatsApp et informations pratiques dont l'exactitude est confirmée.

La navigation, les appels à l'action et le pied de page doivent être cohérents sur toutes les pages.

### Coordonnées communiquées
- 01 97 60 32 90
- 01 97 28 01 91
- WhatsApp : premier numéro, lien international +229.

### Services confirmés
- Surveillance des matériels privés et publics
- Gardiennage
- Sûreté des biens meubles et immeubles
- Garde rapprochée

Ne pas ajouter vidéosurveillance, contrôle d'accès, sécurité incendie, anti-intrusion, géolocalisation ou autres prestations sans confirmation explicite.

## 5. Contenus et précautions de publication

- Ne jamais inventer l'année de création, les effectifs, les chiffres, les certifications, les agréments, les contrats, les résultats ou les zones couvertes.
- Les références clients communiquées dans le document institutionnel ne doivent être publiées qu'après validation de la direction et autorisation de citation. Ne pas afficher leurs logos sans autorisation écrite.
- Ne pas présenter une ancienne référence comme un client actuel.
- Ne pas publier les éléments relatifs à une activité de renseignement ou à une collaboration avec des services de sécurité.
- Les biographies, titres et distinctions personnelles restent soumis à validation.
- L'adresse, les horaires et les zones d'intervention ne sont pas à inventer.
- Si une donnée est incertaine, omets-la du rendu public et ajoute-la à une liste de validation.

## 6. Visuels, photos et motion design

Aucune photographie réelle de l'entreprise, de ses agents ou de ses sites n'est actuellement disponible pour le prototype.

Tu peux créer une expérience visuelle forte avec :
- compositions graphiques originales ;
- illustrations conceptuelles clairement illustratives ;
- textures, formes, lumière et profondeur ;
- images génériques sous licence appropriée, si leur provenance et leur licence sont vérifiables.

Ne présente jamais une image générique ou générée comme une photographie d'un agent, d'un équipement, d'un client ou d'un site de TT SECURITY.

Motion design attendu :
- transitions fluides et maîtrisées ;
- apparition progressive des sections ;
- micro-interactions utiles ;
- profondeur et mouvement subtils ;
- navigation mobile soignée.

Respecter prefers-reduced-motion, ne pas bloquer l'accès au contenu, éviter les animations qui nuisent aux performances ou à la lisibilité. Aucun autoplay sonore.

## 7. Formulaire et données personnelles

La spécification docs/parcours-demande-de-devis-v1.md prévaut.

Tant que l'adresse de réception, le responsable de traitement, l'hébergement, la durée de conservation et les obligations applicables auprès de l'APDP ne sont pas validés :
- ne pas activer de formulaire qui collecte ou transmet des données personnelles ;
- ne pas créer de stockage improvisé ;
- ne pas inventer d'adresse e-mail ;
- conserver les appels téléphoniques et WhatsApp comme moyens de contact actifs ;
- si un formulaire est montré dans une maquette, le signaler explicitement comme démonstration non fonctionnelle et empêcher toute collecte réelle.

Pas de dépôt de CV, pas d'upload de documents, pas de CRM, pas d'espace agent ou client en V1.

## 8. Audit technique préalable — incohérence à résoudre

Une première inspection a révélé :
- README.md décrit un déploiement Render de type Static Site, avec Publish Directory: . et sans build ;
- render.yaml décrit au contraire un service Node nommé webhook-github-action, avec commandes pnpm et variables secrètes ;
- app.ts semble être un serveur de webhook GitHub/Render, et non le site vitrine ;
- le dépôt contient un pnpm-lock.yaml, mais l'existence et la cohérence d'un package.json doivent être vérifiées ;
- un fichier README.md. (nom avec point final) a été repéré dans une précédente inspection et doit être vérifié avant toute action.

Ne déploie pas le webhook comme site public par erreur. Ne supprime pas automatiquement app.ts, render.ts, render.yaml ou d'autres fichiers : identifie d'abord leur utilité, leurs dépendances et leur éventuel lien avec un autre workflow. Détermine ensuite une architecture de déploiement claire pour le site vitrine et documente toute séparation nécessaire.

Aucun secret ni token ne doit être ajouté au dépôt. Ne demande jamais à l'utilisateur de publier un secret dans un fichier versionné.

## 9. Architecture et périmètre futur

- Le site public V1 doit rester simple, rapide, sécurisé et facile à maintenir.
- L'administration est une phase ultérieure (V2), pas une raison pour construire prématurément un backend complexe.
- Si une base de données devient nécessaire, créer un projet Supabase distinct réservé à TT SECURITY.
- **Ne jamais consulter, modifier ou réutiliser le projet Supabase existant nommé « A deux ».**
- Ne pas ajouter de dépendance payante ou de service payant sans nécessité démontrée et validation.
- Render est l'hébergeur envisagé, mais aucune mise en production ne doit être déclarée tant que la configuration réelle et le déploiement n'ont pas été vérifiés.

## 10. Qualité et critères d'acceptation

Vérifier au minimum :
- fonctionnement de tous les liens et boutons ;
- navigation clavier et focus visibles ;
- contraste, tailles de texte et lisibilité ;
- affichage mobile à 360 px et 390 px, tablette et desktop ;
- absence de débordement horizontal ;
- comportement du menu mobile ;
- chargement et poids des images ;
- absence d'erreurs console et d'erreurs de build ;
- absence de secrets dans le code et l'historique ajouté ;
- sécurité des entrées et sorties si un traitement existe ;
- balises SEO de base, titres, descriptions, sitemap et robots cohérents ;
- pages d'erreur et liens de contact.

Lance les tests réellement disponibles. Si aucun test n'existe, indique-le et crée des vérifications adaptées à la stack réelle. Ne prétends jamais avoir exécuté un test que ton environnement ne permet pas d'exécuter.

## 11. Ordre de mission

**Phase A — Audit et plan**
- cartographier le dépôt ;
- identifier les incohérences et risques ;
- proposer une architecture V1 ;
- dresser les validations métier manquantes.

**Phase B — Construction**
- réaliser le site complet ;
- intégrer les contenus vérifiés ;
- produire les visuels illustratifs nécessaires ;
- mettre en place les interactions et le motion design ;
- conserver une expérience rapide et accessible.

**Phase C — Vérification**
- build et tests ;
- contrôle responsive ;
- audit sécurité de base ;
- contrôle des liens et contenus ;
- revue des performances.

**Phase D — Livraison**
- commits clairs ;
- mise à jour du README et de la documentation technique ;
- expliquer comment connecter correctement Render sans exposer de secrets ;
- fournir un rapport final avec fichiers modifiés, décisions techniques, commandes exécutées, résultats réels, limites et éléments à valider par la direction.

## 12. Première réponse attendue de l'agent

Commence par un audit concret du dépôt, puis exécute le travail sans attendre une nouvelle consigne pour les décisions réversibles et clairement couvertes par ce brief.

Ne bloque pas le projet pour les photos manquantes : crée une maquette visuelle convaincante avec des éléments illustratifs clairement non documentaires.

Ne considère pas le projet terminé parce que la page d'accueil est jolie. Le livrable doit être cohérent, navigable, responsive, testé et documenté.
