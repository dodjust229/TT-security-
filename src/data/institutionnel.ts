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
      'La surveillance des matériels et des équipements des secteurs public et privé.',
  },
  {
    numero: '02',
    titre: 'Gardiennage',
    description:
      'Le gardiennage des sites, installations et biens confiés à TT SECURITY.',
  },
  {
    numero: '03',
    titre: 'Sûreté des biens meubles et immeubles',
    description:
      'La protection des biens meubles et immeubles, selon les besoins de chaque organisation.',
  },
  {
    numero: '04',
    titre: 'Garde rapprochée',
    description:
      'La protection rapprochée des personnes accompagnées.',
  },
] as const;

export const prestationsComplementaires = [
  'Vidéosurveillance',
  'Contrôle d’accès',
  'Système anti-intrusion',
  'Système anti-braquage',
  'Protection incendie',
  'Géolocalisation',
  'Protocole cérémonial',
] as const;

export const direction = [
  {
    numero: '01',
    nom: 'Fulbert Sodjinou',
    fonction: 'Gérant statutaire et directeur général',
  },
  {
    numero: '02',
    nom: 'Iréné Tovihoudji',
    fonction: 'Affaires administratives et financières',
  },
  {
    numero: '03',
    nom: 'Yonnantché Boya',
    fonction: 'Coordination des activités',
  },
] as const;
