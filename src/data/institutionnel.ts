export const telephone1 = {
  affichage: '01 97 60 32 90',
  international: '+2290197603290',
  tel: 'tel:+2290197603290',
  whatsapp: 'https://wa.me/2290197603290?text=Bonjour%20TT%20SECURITY%2C%20je%20souhaite%20%C3%A9changer%20avec%20vous%20au%20sujet%20d%27un%20besoin%20de%20s%C3%A9curit%C3%A9.',
} as const;

export const telephone2 = {
  affichage: '01 97 28 01 91',
  international: '+2290197280191',
  tel: 'tel:+2290197280191',
} as const;

export const informationsAffiche = {
  adresse: '06 BP 2076 Cotonou (République du Bénin)',
  email: 'ttsecurite2015@gmail.com',
  numerosLusSurAffiche: '+229 97 08 02 71 / 01 40 54 38 56',
} as const;

export const services = [
  {
    numero: '01',
    titre: 'Surveillance des matériels privés et publics',
    description:
      'Une présence de surveillance organisée autour de vos matériels et équipements, qu’ils relèvent d’une organisation privée ou publique.',
    points: [
      'Présence humaine sur vos sites',
      'Dispositif adapté à chaque environnement',
      'Compte-rendu d’exercice à votre équipe',
    ],
  },
  {
    numero: '02',
    titre: 'Gardiennage',
    description:
      'Le gardiennage est le socle de la protection d’un site : filtrer, observer, consigner et alerter au bon moment.',
    points: [
      'Contrôle des accès de vos sites',
      'Rondes et observation régulière',
      'Traçabilité écrite des événements',
    ],
  },
  {
    numero: '03',
    titre: 'Sûreté des biens meubles et immeubles',
    description:
      'La protection de vos biens meubles et immeubles, qu’il s’agisse de locaux, d’entrepôts, de matériel ou d’espaces à surveiller.',
    points: [
      'Protection de locaux et d’équipements',
      'Surveillance d’espaces sensibles',
      'Réaction adaptée en cas d’incident',
    ],
  },
  {
    numero: '04',
    titre: 'Garde rapprochée',
    description:
      'Un accompagnement de protection rapprochée défini avec vous, selon le contexte de la mission et le niveau de discrétion souhaité.',
    points: [
      'Protocole arrêté avec le client',
      'Discrétion et sang-froid',
      'Organisation définie avant chaque mission',
    ],
  },
] as const;

export const dirigeants = [
  {
    initiales: 'SF',
    nom: 'SODJINOU Fulbert',
    fonction: 'Gérant statutaire et Directeur Général',
    bio: "Fondateur de la vision opérationnelle de TT SECURITY, il dirige la société et veille à la qualité des dispositifs proposés à chaque client. La société présente son parcours dans le sport de combat comme marqueur de discipline et de sang-froid ; les intitulés exacts des titres qui lui sont attribués sont en cours de confirmation par la direction avant toute publication détaillée.",
    note: 'Biographie détaillée en cours de validation par la direction.',
  },
  {
    initiales: 'TI',
    nom: 'TOVIHOUDJI Iréné',
    fonction: 'Directeur des Affaires Financières',
    bio: "De formation commerciale, il exerce au sein de TT SECURITY depuis mai 2010 et occupe aujourd’hui la fonction de Directeur des Affaires Financières.",
    note: null,
  },
  {
    initiales: 'BY',
    nom: 'BOYA Yonnantché',
    fonction: 'Associé — Coordination des activités',
    bio: "Gestionnaire et opérateur économique intervenant sur la plateforme portuaire depuis plus de quinze ans, il contribue à la coordination des activités de la société et intervient dans la négociation des contrats.",
    note: null,
  },
] as const;

export const references = [
  { nom: 'SOBEBRA', statut: 'Client passé', detail: 'Référence communiquée par la société — à confirmer pour publication.' },
  { nom: 'Ministère de l’Agriculture, de l’Élevage et de la Pêche (MAEP)', statut: 'Client passé', detail: 'Référence communiquée par la société — à confirmer pour publication.' },
  { nom: 'Société NYM', statut: 'Client passé', detail: 'Référence communiquée par la société — à confirmer pour publication.' },
  { nom: 'Société DIFEZI', statut: 'Client passé', detail: 'Référence communiquée par la société — à confirmer pour publication.' },
  { nom: 'Loterie Nationale du Bénin (LNB)', statut: 'Client passé', detail: 'Référence communiquée par la société — à confirmer pour publication.' },
  { nom: 'Port Autonome de Cotonou', statut: 'Intervention en cours', detail: 'Indiqué par la société comme mission en cours.' },
] as const;
