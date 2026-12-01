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

export const localisation = {
  adresse:
    'Togblégbé, carré 325, lot n°005, avant Carrefour Tunde Motors, Finagnon, Cotonou, Bénin',
  mapsEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d247.82478825423243!2d2.4840384615400803!3d6.368596807149037!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103cabcb47911f45%3A0x5a236530e0d5f5ae!2sTT%20SECURITY!5e0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103cabcb47911f45%3A0x5a236530e0d5f5ae!2sTT%20SECURITY!5e0!3m2!1sfr!2sus!4v1796109552158!5m2!1sfr!2sus',
  itineraire:
    'https://www.google.com/maps/dir/?api=1&destination=6.368596807149037%2C2.4840384615400803',
} as const;

export const services = [
  {
    numero: '01',
    titre: 'Surveillance des matériels privés et publics',
    description:
      'Une vigilance portée sur les matériels, les équipements et les biens confiés à la surveillance de TT SECURITY, dans les environnements publics comme privés.',
  },
  {
    numero: '02',
    titre: 'Gardiennage',
    description:
      'Une présence de sécurité organisée autour des sites et installations confiés à TT SECURITY, dans le respect des consignes et des exigences propres à chaque environnement.',
  },
  {
    numero: '03',
    titre: 'Sûreté des biens meubles et immeubles',
    description:
      'La protection des biens mobiliers et immobiliers des organisations, en tenant compte de la nature des lieux, des biens et des enjeux de sûreté.',
  },
  {
    numero: '04',
    titre: 'Garde rapprochée',
    description:
      'Un accompagnement de protection rapprochée destiné à préserver l’intégrité et la sécurité des personnes concernées.',
  },
] as const;

export const direction = [
  {
    numero: '01',
    nom: 'SODJINOU Fulbert',
    fonction: 'Gérant statutaire et Directeur Général',
    photo: '/sodjinou-fulbert.webp',
    photoPosition: 'center 28%',
  },
  {
    numero: '02',
    nom: 'TOVIHOUDJI Iréné',
    fonction: 'Directeur des Affaires Financières',
    photo: '/tovihoudji-irene.webp',
    photoPosition: 'center 18%',
  },
  {
    numero: '03',
    nom: 'BOYA Yonnantché',
    fonction: 'Associé — Coordination des activités',
    photo: undefined,
    photoPosition: undefined,
  },
] as const;

export const domaines = [
  {
    numero: '01',
    titre: 'Organisations publiques',
    description:
      'Accompagnement des institutions et services publics selon les besoins de surveillance des matériels, des équipements et des installations.',
  },
  {
    numero: '02',
    titre: 'Entreprises et organisations privées',
    description:
      'Protection des sites, matériels et biens mobiliers ou immobiliers confiés aux équipes de TT SECURITY.',
  },
  {
    numero: '03',
    titre: 'Biens matériels et installations',
    description:
      'Organisation de missions de surveillance et de gardiennage adaptées à la nature des lieux et des biens à protéger.',
  },
  {
    numero: '04',
    titre: 'Protection des personnes',
    description:
      'Solutions de garde rapprochée destinées à accompagner les personnes selon les exigences de sécurité communiquées.',
  },
] as const;

export const engagements = [
  {
    titre: 'Une expérience de plus de 15 ans',
    description:
      'Une expérience mise au service des organisations publiques et privées dans les domaines de la surveillance et de la protection.',
  },
  {
    titre: 'Une organisation structurée',
    description:
      'Une gouvernance assurée par une direction générale, une direction financière et une coordination des activités.',
  },
  {
    titre: 'Quatre domaines officiels',
    description:
      'Des prestations de surveillance, de gardiennage, de sûreté des biens et de garde rapprochée clairement identifiées.',
  },
] as const;
