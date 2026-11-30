# TT SECURITY — Site vitrine V1

Site institutionnel de TT SECURITY SARL, entreprise de sécurité privée au Bénin.

**Slogan :** La sécurité au service des personnes et des biens.

## Identité

- **Couleurs officielles :** vert sécurité, bleu nuit, blanc.
- **Services confirmés (et uniquement ceux-ci) :**
  1. Surveillance des matériels privés et publics
  2. Gardiennage
  3. Sûreté des biens meubles et immeubles
  4. Garde rapprochée
- **Coordonnées :** 01 97 60 32 90 · 01 97 28 01 91 · WhatsApp sur le premier numéro (+229).
- **Filigrane :** monogramme « TT » en filigrane translucide sur les fonds sombres, en attendant
  l'intégration du logo officiel (fichier non fourni à ce jour — voir plus bas).

## Technologies

Site vitrine React + Vite + TypeScript + Tailwind CSS. Aucune donnée personnelle n'est collectée :
pas de formulaire actif, pas de compte, pas de base de données.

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

Le fichier `render.yaml` est configuré en conséquence. Les fichiers `app.ts`, `render.ts` et
`pnpm-lock.yaml` concernent un ancien webhook séparé : ils ne font pas partie du site et ne
doivent pas être déployés comme page publique.

## À valider avant publication

1. Remplacer le monogramme « TT » provisoire par le **logo officiel** et le **prospectus** fournis
   par la direction (fichiers actuellement introuvables dans le dépôt).
2. Fournir le **texte intégral « À propos »** que le client souhaite publier tel quel (actuellement
   introuvable dans le dépôt : la page À propos s'appuie sur le contenu institutionnel validé).
3. Confirmer les titres sportifs de SODJINOU Fulbert avant publication détaillée.
4. Confirmer l'autorisation de citer les références clients (SOBEBRA, MAEP, NYM, DIFEZI, LNB,
   Port Autonome de Cotonou) — aucun logo tiers n'est utilisé.
5. Confirmer l'adresse, les horaires et les zones d'intervention.
6. Définir le nom de domaine définitif, puis actualiser le sitemap et les métadonnées SEO.
7. Valider le circuit de conformité (APDP) avant toute activation d'un formulaire de devis.

## Périmètre exclu de cette V1

Formulaire de devis (désactivé tant que la conformité n'est pas validée), dépôt de CV, espace
administrateur, CRM, portail client, paiement en ligne, chatbot.
