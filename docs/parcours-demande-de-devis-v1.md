# TT SECURITY 2026 — Parcours de demande de devis V1

**Statut :** spécification fonctionnelle de travail  
**Périmètre :** site public français V1  
**À distinguer :** cette spécification ne vaut pas validation juridique ni autorisation de collecter des données personnelles.

## 1. Objectif

Permettre à un prospect (entreprise, institution, organisation ou particulier) de contacter TT SECURITY pour présenter un besoin général et demander à être recontacté.

Le parcours doit rester court, compréhensible sur mobile et proposer plusieurs moyens de contact. Il ne doit pas recueillir de détails opérationnels sensibles sur les dispositifs de sécurité.

## 2. Hiérarchie des moyens de contact

1. **Téléphone :** 01 97 60 32 90
2. **Téléphone :** 01 97 28 01 91
3. **WhatsApp :** 01 97 60 32 90
4. **Formulaire de demande de devis :** uniquement après validation du dispositif de conformité et de traitement des données.

Les deux numéros doivent être affichés sans modification et les liens d'appel doivent utiliser les numéros au format international approprié (+229).

## 3. Parcours utilisateur

1. Le visiteur consulte les services.
2. Il choisit « Demander un devis » ou contacte directement la société.
3. Le formulaire explique qu'il s'agit d'une première prise de contact et qu'aucune information sensible ne doit être transmise.
4. Le visiteur renseigne les champs strictement nécessaires.
5. Il consulte l'information de confidentialité et donne son accord lorsque le mécanisme juridique applicable le requiert.
6. Après soumission, un message confirme uniquement la réception technique de la demande, jamais qu'un devis ou un contrat est accepté.
7. TT SECURITY traite la demande via un canal professionnel contrôlé par la société.

## 4. Champs proposés

| Champ | Règle |
|---|---|
| Nom et prénom | Obligatoire |
| Organisation / entreprise | Facultatif |
| Téléphone | Obligatoire |
| Adresse e-mail | Facultatif |
| Service recherché | Obligatoire, choix dans la liste validée |
| Ville / zone | Obligatoire |
| Message | Facultatif, limité en longueur |

Les choix de service doivent être limités aux prestations confirmées par la direction :
- Surveillance des matériels privés et publics
- Gardiennage
- Sûreté des biens meubles et immeubles
- Garde rapprochée

Ne pas ajouter de champ de téléversement de fichier en V1.

## 5. Avertissement de sécurité à afficher

« Pour votre sécurité, ne transmettez pas dans ce formulaire de plans de sites, codes d'accès, consignes détaillées, identités de personnes à protéger ou autres informations opérationnelles sensibles. Ces éléments ne doivent pas être envoyés par un formulaire public. »

## 6. Traitement interne des demandes

Chaque demande reçue doit pouvoir être :
- consultée uniquement par les personnes désignées par TT SECURITY ;
- traitée dans un canal professionnel appartenant à la société ;
- suivie avec un statut simple, si un registre sécurisé est validé : Nouvelle, En cours, Réponse envoyée, Clôturée ;
- supprimée à l'expiration d'une durée de conservation définie et approuvée par la société.

Ne pas créer de CRM complet en V1. Ne pas envoyer les demandes vers une adresse personnelle ou un compte non approuvé.

## 7. Notifications et confirmation

Avant développement, la direction doit désigner :
- une adresse e-mail professionnelle de réception et un responsable de suivi, ou
- un autre canal professionnel contrôlé par la société.

Le message de confirmation doit rester neutre, par exemple :
« Votre demande a bien été transmise. L'équipe TT SECURITY pourra vous recontacter à partir des coordonnées communiquées. Pour une prise de contact directe, appelez le 01 97 60 32 90 ou le 01 97 28 01 91. »

Ne pas annoncer de délai de réponse non garanti.

## 8. Exigences techniques

- Validation côté navigateur et côté serveur.
- Protection anti-spam proportionnée.
- Protection contre les injections et les soumissions automatisées.
- Limitation de taille et de longueur des champs.
- Échappement des contenus avant affichage dans un espace d'administration.
- HTTPS obligatoire en production.
- Aucun secret, clé privée ou identifiant d'administration dans le code public.
- Journalisation minimale, sans enregistrer inutilement le contenu des messages.
- Contrôle d'accès strict pour toute interface de consultation des demandes.
- Messages d'erreur clairs, sans divulguer de détails techniques.

## 9. Conformité et décision préalable au lancement

La collecte de noms, téléphones et e-mails constitue un traitement de données personnelles. Avant d'activer le formulaire, TT SECURITY doit faire vérifier les formalités et obligations applicables au Bénin, notamment auprès de l'APDP, et valider :
- la finalité du traitement ;
- la base juridique et le texte d'information/consentement applicable ;
- le responsable du traitement et les personnes habilitées ;
- le lieu et les conditions d'hébergement ;
- les destinataires et éventuels sous-traitants ;
- la durée de conservation ;
- les modalités d'exercice des droits des personnes.

**Règle de lancement :** tant que le circuit de conformité, l'hébergement et le destinataire des demandes ne sont pas validés, le formulaire reste désactivé. Les boutons téléphone et WhatsApp restent les moyens de contact actifs.

## 10. Dépendances à décider avant implémentation

- Adresse e-mail professionnelle officielle, si utilisée.
- Personne responsable de recevoir et traiter les demandes.
- Canal de stockage et d'accès autorisé.
- Formalités APDP et mentions de confidentialité validées.
- Durée de conservation approuvée.
- Création d'un projet Supabase distinct pour TT SECURITY uniquement si la solution retenue le nécessite. Le projet Supabase existant « A deux » est hors périmètre et ne doit pas être modifié.

## 11. Hors périmètre V1

- Téléversement de CV ou de pièces justificatives.
- Transmission de plans, codes, rapports ou consignes de sécurité.
- CRM avancé et automatisations commerciales.
- Portail client ou espace agent.
- Planification des agents, géolocalisation, dispatch ou suivi d'intervention.
- Paiement en ligne.
- Chatbot IA.
