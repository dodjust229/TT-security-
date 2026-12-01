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

const adresseIndicative =
  'Togblégbé, carré 325, lot n°005, avant le carrefour Tunde Motors, Finagnon, Cotonou, Bénin';

export const localisation = {
  adresse: adresseIndicative,
  source: 'Ancienne fiche Pages Jaunes',
  mapsEmbed: `https://www.google.com/maps?q=${encodeURIComponent(adresseIndicative)}&output=embed`,
  itineraire: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(adresseIndicative)}`,
} as const;

export const services = [
  {
    numero: '01',
    titre: 'Surveillance des matériels privés et publics',
    description: 'Surveillance des matériels et équipements privés ou publics.',
  },
  {
    numero: '02',
    titre: 'Gardiennage',
    description: 'Prestations de gardiennage, définies selon le besoin exprimé.',
  },
  {
    numero: '03',
    titre: 'Sûreté des biens meubles et immeubles',
    description: 'Sûreté des biens meubles et immeubles.',
  },
  {
    numero: '04',
    titre: 'Garde rapprochée',
    description: 'Prestations de garde rapprochée.',
  },
] as const;
