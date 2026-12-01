# TT SECURITY — Site institutionnel

Site institutionnel de TT SECURITY SARL, entreprise de sécurité privée au Bénin.

**Slogan :** La sécurité au service des personnes et des biens.

## Identité

- **TT :** Tout Territoire — Sécurité Tout Territoire.
- **Expérience :** plus de 15 ans.
- **Couleurs officielles :** vert sécurité, bleu nuit, blanc.
- **Prestations communiquées :**
  - Surveillance et protection : surveillance des matériels privés et publics, gardiennage,
    sûreté des biens meubles et immeubles.
  - Protection des personnes : garde rapprochée.
  - Sécurité électronique : vidéosurveillance, contrôle d'accès, systèmes anti-intrusion et
    systèmes anti-braquage.
  - Solutions complémentaires : protection incendie, géolocalisation et protocole cérémonial.
  Ces prestations ne sont présentées ni comme des certifications, ni comme des garanties ou
  capacités techniques certifiées.
- **Coordonnées :** 01 97 60 32 90 · 01 97 28 01 91 · WhatsApp sur le premier numéro (+229).
- **Logo :** `public/tt-security-logo.png` est extrait de la version visuelle fournie par la direction, sans redessin ni déformation, avec un fond transparent.
- **Identité visuelle :** le logo est utilisé dans l'en-tête, le pied de page, la vitrine et en filigrane discret. Son mouvement est limité à une respiration très légère et respecte `prefers-reduced-motion`.
- **Informations lisibles sur l'affiche :** 06 BP 2076 Cotonou (République du Bénin) et
  `ttsecurite2015@gmail.com`, à confirmer avant publication définitive.
- **Localisation :** la carte Google Maps officielle fournie par TT SECURITY est intégrée à la section Contact avec un lien d’itinéraire.

## Technologies

Site vitrine React + Vite + TypeScript + Tailwind CSS. Les parcours de devis et de candidature
utilisent WhatsApp : aucune donnée n'est enregistrée dans une base, aucun succès n'est simulé,
et l'utilisateur confirme lui-même l'envoi dans WhatsApp.

## Langues, apparence et accessibilité

L’interface est disponible en français, anglais et allemand. Le choix de langue et le thème clair
ou sombre sont mémorisés dans le navigateur ; sans préférence de thème enregistrée, le site suit le
réglage du système. Les textes des parcours de devis et de candidature sont préparés dans la langue
active. Le site applique des mesures d’accessibilité telles que la navigation au clavier, le lien
d’évitement, les libellés accessibles et la prise en compte de `prefers-reduced-motion`. Ces mesures
ne constituent pas une certification WCAG ni une garantie de conformité réglementaire.

## Développement local

```
npm install
npm run dev      # serveur de développement
npm run build    # génère dist/
npm run preview  # prévisualise le build
```

## Déploiement Render (site statique)

Créer un service **Static Site** relié à ce dépôt :

- Branch : `main`
- Root Directory : laisser vide
- Build Command : `npm run build`
- Publish Directory : `dist`

Le fichier `render.yaml` est configuré en conséquence. Les fichiers `app.ts` et `render.ts`
concernent un ancien webhook séparé : ils ne font pas partie du site et ne doivent pas être
déployés comme page publique.

## Informations internes

1. Obtenir un original vectoriel du logo si disponible pour les usages d’impression ; le site utilise l’image fournie, recadrée sans redessin.
2. La page « À propos » reprend la présentation institutionnelle déjà présente dans `docs/contenu-institutionnel-v1.md`. Le texte intégral séparé mentionné dans le brief n'est pas fourni dans les fichiers du projet et n'a pas été reconstitué.
3. Confirmer les titres sportifs de SODJINOU Fulbert avant publication détaillée.
4. Confirmer l'autorisation de citer les références clients (SOBEBRA, MAEP, NYM, DIFEZI, LNB,
   Port Autonome de Cotonou) — aucun logo tiers n'est utilisé.
5. Confirmer l'e-mail, les horaires et les zones d’intervention. L'affiche montre aussi
   des numéros différents (`+229 97 08 02 71 / 01 40 54 38 56`) : ils ne remplacent pas les numéros
   actuellement validés sans confirmation explicite.
6. Définir le nom de domaine définitif, puis actualiser le sitemap et les métadonnées SEO.
7. Valider les règles de conformité applicables avant toute collecte de données par un backend ou
   un CRM. Le parcours actuel reste limité à une ouverture WhatsApp.
8. L'affiche mentionne également « gym tonique » et « sport d'entretien » ; ces activités et les
   tarifs visibles ne sont pas intégrés au site car elles ne figurent pas parmi les quatre services
   institutionnels confirmés.

## Périmètre du site

Un formulaire de saisie prépare un message WhatsApp mais ne collecte ni ne stocke les données.
Dépôt de CV, espace administrateur, CRM, portail client, paiement en ligne et chatbot restent hors périmètre.

## Évolution sur branche dédiée

Les améliorations institutionnelles sont préparées sur une branche de travail isolée. Elles ne
sont pas fusionnées dans `main` et ne déclenchent aucun déploiement Render sans validation finale.
Voir `docs/audit-evolution-v1.md` pour l'inventaire des contenus et des éléments encore soumis à
validation.
