import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';

export type Language = 'fr' | 'en' | 'de';
export type Theme = 'light' | 'dark';

const translations = {
  fr: {
    meta: {
      title: 'TT SECURITY SARL | Sécurité Tout Territoire au Bénin',
      description:
        'TT SECURITY SARL, Sécurité Tout Territoire au Bénin. Plus de 15 ans d’expérience en surveillance, gardiennage, sûreté des biens et garde rapprochée.',
      locale: 'fr_BJ',
    },
    preferences: {
      language: 'Langue',
      appearance: 'Apparence',
      useLight: 'Activer le thème clair',
      useDark: 'Activer le thème sombre',
      skip: 'Aller au contenu',
      mainNav: 'Navigation principale',
      mobileNav: 'Menu mobile',
      footerNav: 'Pied de page',
      logo: 'TT SECURITY SARL, accueil',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
    },
    nav: [
      'À propos',
      'Expertises',
      'Domaines',
      'Pourquoi nous',
      'Moyens',
      'Gouvernance',
      'Références',
      'Devis',
      'Carrières',
      'Contact',
    ],
    common: {
      quote: 'Demander un devis',
      discover: 'Découvrir',
      exploreExpertise: 'Découvrir nos expertises',
      call: 'Appeler le',
      directContact: 'Contact direct',
      phone: 'Téléphone',
      whatsapp: 'WhatsApp',
      backToTop: 'Retour en haut',
      rights: 'Tous droits réservés.',
    },
    hero: {
      strapline: 'Sécurité Tout Territoire',
      headline: 'Protéger vos biens.',
      headlineContinuation: 'Préserver ',
      headlineEmphasis: 'l’essentiel.',
      intro:
        'TT SECURITY SARL met son expérience au service de la surveillance des matériels, du gardiennage, de la sûreté des biens et de la protection rapprochée des personnes.',
      discoverLabel: 'Découvrir TT SECURITY',
    },
    company: {
      eyebrow: 'À propos de TT SECURITY',
      title: 'La sécurité privée au Bénin, depuis plus de 15 ans.',
      paragraph1:
        'Depuis plus de 15 ans, TT SECURITY SARL exerce dans la sécurité privée au Bénin. Ses prestations couvrent la surveillance des matériels privés et publics, le gardiennage, la sûreté des biens meubles et immeubles et la garde rapprochée.',
      paragraph2:
        'L’entreprise intervient auprès d’organisations qui souhaitent protéger leurs installations, leurs équipements, leurs biens ou des personnes.',
      link: 'Découvrir les expertises',
      experience: 'L’expérience TT SECURITY',
      years: 'années d’expérience',
      summary: 'Surveillance et protection des personnes et des biens.',
    },
    services: {
      eyebrow: 'Nos expertises',
      title: 'Prestations de sécurité',
      intro: 'Les prestations communiquées par TT SECURITY SARL, présentées par domaine d’intervention.',
      groups: [
        {
          title: 'Surveillance et protection',
          items: [
            {
              title: 'Surveillance des matériels privés et publics',
              description:
                'Surveillance de matériels et d’équipements dans des environnements publics ou privés.',
            },
            {
              title: 'Gardiennage',
              description: 'Gardiennage de sites et d’installations.',
            },
            {
              title: 'Sûreté des biens meubles et immeubles',
              description: 'Protection des biens mobiliers et immobiliers.',
            },
          ],
        },
        {
          title: 'Protection des personnes',
          items: [
            {
              title: 'Garde rapprochée',
              description: 'Protection rapprochée des personnes.',
            },
          ],
        },
        {
          title: 'Sécurité électronique',
          items: [
            {
              title: 'Vidéosurveillance',
              description: 'Surveillance vidéo des sites et installations.',
            },
            {
              title: 'Contrôle d’accès',
              description: 'Contrôle des accès aux sites et espaces concernés.',
            },
            {
              title: 'Systèmes anti-intrusion',
              description: 'Systèmes de détection des intrusions.',
            },
            {
              title: 'Systèmes anti-braquage',
              description: 'Systèmes de prévention des braquages.',
            },
          ],
        },
        {
          title: 'Solutions complémentaires',
          items: [
            {
              title: 'Protection incendie',
              description: 'Prestations de protection contre les incendies.',
            },
            {
              title: 'Géolocalisation',
              description: 'Prestations de géolocalisation.',
            },
            {
              title: 'Protocole cérémonial',
              description: 'Accompagnement du protocole lors de cérémonies.',
            },
          ],
        },
      ],
    },
    institutional: {
      domainsEyebrow: 'Domaines d’intervention',
      domainsTitle: 'Des environnements d’intervention variés.',
      domainsIntro:
        'TT SECURITY SARL intervient auprès d’organisations publiques et privées, ainsi que pour la protection des biens et des personnes.',
      domains: [
        {
          title: 'Organisations publiques',
          description:
            'Accompagnement des institutions et services publics selon les besoins de surveillance des matériels, des équipements et des installations.',
        },
        {
          title: 'Entreprises et organisations privées',
          description:
            'Protection des sites, matériels et biens mobiliers ou immobiliers confiés aux équipes de TT SECURITY.',
        },
        {
          title: 'Biens matériels et installations',
          description:
            'Organisation de missions de surveillance et de gardiennage adaptées à la nature des lieux et des biens à protéger.',
        },
        {
          title: 'Protection des personnes',
          description:
            'Solutions de garde rapprochée destinées à accompagner les personnes selon les exigences de sécurité communiquées.',
        },
      ],
      whyEyebrow: 'Pourquoi TT SECURITY',
      whyTitle: 'Une expérience de plus de 15 ans.',
      commitments: [
        {
          title: 'Surveillance et gardiennage',
          description: 'Des prestations de surveillance des matériels et de gardiennage.',
        },
        {
          title: 'Sûreté des biens',
          description: 'La sûreté des biens meubles et immeubles fait partie des prestations communiquées.',
        },
        {
          title: 'Protection rapprochée',
          description: 'La garde rapprochée complète le catalogue de prestations.',
        },
      ],
    },
    means: {
      eyebrow: 'Moyens opérationnels',
      title: 'Une organisation présentée avec ses moyens réels.',
      intro:
        'Cette rubrique présente les éléments documentés de TT SECURITY SARL.',
      peopleTitle: 'Organisation humaine',
      peopleDescription:
        'La direction générale, la direction financière et la coordination des activités sont assurées par les responsables présentés ci-dessous.',
      equipmentAlt: 'Détecteur de métaux et équipements de contrôle documentés',
      equipmentLabel: 'Équipement documenté',
      equipmentDescription:
        'Présentation d’un détecteur de métaux et d’équipements associés communiqués par TT SECURITY SARL.',
    },
    leadership: {
      eyebrow: 'Gouvernance',
      title: 'La direction de TT SECURITY SARL.',
      intro: 'Les responsables et fonctions communiqués par l’entreprise.',
      roles: [
        'Gérant statutaire et Directeur Général',
        'Directeur des Affaires Financières',
        'Coordination des activités',
      ],
      summaries: [
        'Il assure la gérance statutaire et la direction générale de l’entreprise.',
        'Il exerce la fonction de Directeur des Affaires Financières.',
        'Il contribue à la coordination des activités de TT SECURITY SARL.',
      ],
      portraitAlt: 'Portrait officiel de',
    },
    references: {
      eyebrow: 'Références',
      title: "Une expérience auprès d'organisations publiques et privées.",
      intro: 'Les organisations ci-dessous figurent parmi les références communiquées par TT SECURITY SARL.',
      public: 'Secteur public',
      publicItems: [
        {
          name: 'MAEP (Ministère de l’Agriculture, de l’Élevage et de la Pêche)',
          description: 'Ministère béninois chargé de l’agriculture, de l’élevage et de la pêche.',
          href: 'https://agriculture.gouv.bj/',
          logo: 'https://agri-impact.bj/wp-content/uploads/2024/04/MAEP.png',
          logoFallback: 'https://projets.boad.org/media/CACHE/images/projects/logo_ministere_de-l_agriculture_3FEu7ZZ_RAtXUDK/ca3b7b040846d991b3078b20208ae66c.jpg',
        },
        {
          name: 'Loterie Nationale du Bénin (LNB)',
          description: 'Opérateur national de loterie du Bénin.',
          href: 'https://loteriebenin.bj/',
          logo: '/lnb-logo.svg',
          logoFallback: undefined,
        },
        {
          name: 'Port Autonome de Cotonou (PAC)',
          description: 'Autorité portuaire de Cotonou.',
          href: 'https://portdecotonou.bj/',
          logo: '/pac-logo-2026.png',
          logoFallback: undefined,
        },
      ],
      private: 'Secteur privé',
      privateItems: [
        {
          name: 'SOBEBRA (Société Béninoise de Boissons Rafraîchissantes)',
          description: 'Entreprise béninoise du secteur brassicole.',
          href: 'https://www.sobebra.bj/',
          logo: 'https://www.sobebra.bj/app/uploads/2025/02/logo-footer.png',
          logoFallback: 'https://www.sobebra.bj/app/themes/sob/static_assets/images/icon-sobebra.png',
        },
        {
          name: 'Société NYM',
          description: 'Entreprise privée.',
          href: undefined,
          logo: undefined,
          logoFallback: undefined,
        },
        {
          name: 'Société DIFEZI',
          description: 'Entreprise privée.',
          href: undefined,
          logo: undefined,
          logoFallback: undefined,
        },
      ],
      officialSite: 'Site officiel',
    },
    quote: {
      eyebrow: 'Demande de devis',
      title: 'Parlons de votre projet de sécurité.',
      intro:
        'Chaque besoin de sécurité dépend de l’environnement, des biens à protéger et des exigences de l’organisation. Présentez votre projet à TT SECURITY SARL afin d’engager un échange adapté à votre situation.',
      formTitle: 'Préparez votre demande',
      organisation: 'Organisation',
      contactName: 'Nom du contact',
      telephone: 'Téléphone',
      service: 'Prestation',
      choose: 'Sélectionner',
      site: 'Ville et localisation du site',
      period: 'Période ou durée',
      needs: 'Description du besoin',
      submit: 'Préparer ma demande sur WhatsApp',
      whatsappNotice:
        'WhatsApp s’ouvrira avec les informations complétées. La demande n’est envoyée qu’après votre validation dans WhatsApp.',
      sensitiveNotice:
        'Pour votre sécurité, ne transmettez pas de plans de sites, codes d’accès, consignes détaillées ou informations opérationnelles sensibles par WhatsApp.',
      whatsappMessage: [
        'Bonjour TT SECURITY, je souhaite demander un devis professionnel.',
        '',
        'Organisation :',
        'Nom du contact :',
        'Téléphone :',
        'Prestation souhaitée :',
        'Ville et localisation du site :',
        'Période ou durée :',
        'Description du besoin :',
      ],
    },
    careers: {
      eyebrow: 'Carrières',
      title: 'Vous souhaitez rejoindre TT SECURITY ?',
      intro:
        'Vous souhaitez évoluer dans le domaine de la sécurité privée ? Présentez votre parcours, votre expérience et votre intérêt pour les métiers exercés au sein de TT SECURITY SARL en contactant directement l’entreprise.',
      apply: 'Présenter ma candidature',
      applyMessage:
        'Bonjour TT SECURITY, je souhaite poser ma candidature. Je joins ci-dessous mon parcours, mon expérience et le poste qui m’intéresse :',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Contactez TT SECURITY SARL.',
      intro:
        'Pour toute demande d’information ou de prestation de sécurité, contactez directement TT SECURITY SARL par téléphone ou WhatsApp.',
      writeWhatsapp: 'Écrire à TT SECURITY',
      location: 'Localisation',
      locationTitle: 'TT SECURITY à Cotonou.',
      mapDirections: 'Retrouvez l’emplacement exact sur Google Maps.',
      directions: 'Obtenir l’itinéraire',
      mapTitle: 'Carte Google Maps officielle de TT SECURITY SARL à Cotonou',
      whatsappMessage: 'Bonjour TT SECURITY, je souhaite échanger avec vous au sujet d’un besoin de sécurité.',
    },
    footer: {
      tagline: 'TT SECURITY SARL — Sécurité Tout Territoire.',
    },
  },
  en: {
    meta: {
      title: 'TT SECURITY SARL | Security Across Every Territory in Benin',
      description:
        'TT SECURITY SARL provides security services in Benin. Over 15 years of experience in monitoring, guarding, property security and close protection.',
      locale: 'en_BJ',
    },
    preferences: {
      language: 'Language',
      appearance: 'Appearance',
      useLight: 'Switch to light theme',
      useDark: 'Switch to dark theme',
      skip: 'Skip to content',
      mainNav: 'Main navigation',
      mobileNav: 'Mobile menu',
      footerNav: 'Footer',
      logo: 'TT SECURITY SARL, home',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    nav: [
      'About',
      'Expertise',
      'Areas',
      'Why us',
      'Operations',
      'Governance',
      'References',
      'Request a quote',
      'Careers',
      'Contact',
    ],
    common: {
      quote: 'Request a quote',
      discover: 'Discover',
      exploreExpertise: 'Explore our expertise',
      call: 'Call',
      directContact: 'Direct contact',
      phone: 'Phone',
      whatsapp: 'WhatsApp',
      backToTop: 'Back to top',
      rights: 'All rights reserved.',
    },
    hero: {
      strapline: 'Security Across Every Territory',
      headline: 'Protect what you own.',
      headlineContinuation: 'Preserve ',
      headlineEmphasis: 'what matters.',
      intro:
        'TT SECURITY SARL applies its experience to equipment monitoring, guarding, property security and close protection for people.',
      discoverLabel: 'Discover TT SECURITY',
    },
    company: {
      eyebrow: 'About TT SECURITY',
      title: 'Private security in Benin for over 15 years.',
      paragraph1:
        'TT SECURITY SARL has worked in private security in Benin for over 15 years. Its services include monitoring private and public equipment, guarding, securing movable and immovable property, and close protection.',
      paragraph2:
        'The company works with organisations seeking to protect their sites, equipment, property or people.',
      link: 'Explore our expertise',
      experience: 'The TT SECURITY experience',
      years: 'years of experience',
      summary: 'Monitoring and protection of people and property.',
    },
    services: {
      eyebrow: 'Our expertise',
      title: 'Security services',
      intro: 'Services communicated by TT SECURITY SARL, grouped by area of work.',
      groups: [
        {
          title: 'Monitoring and protection',
          items: [
            {
              title: 'Monitoring private and public equipment',
              description: 'Monitoring equipment and materials in public or private settings.',
            },
            { title: 'Guarding', description: 'Guarding sites and facilities.' },
            {
              title: 'Security of movable and immovable property',
              description: 'Protection of movable and immovable property.',
            },
          ],
        },
        {
          title: 'Personal protection',
          items: [
            { title: 'Close protection', description: 'Close protection for people.' },
          ],
        },
        {
          title: 'Electronic security',
          items: [
            {
              title: 'Video surveillance',
              description: 'Video monitoring of sites and facilities.',
            },
            {
              title: 'Access control',
              description: 'Control of access to relevant sites and areas.',
            },
            {
              title: 'Intrusion detection systems',
              description: 'Systems for detecting intrusions.',
            },
            {
              title: 'Anti-robbery systems',
              description: 'Systems designed to prevent robbery.',
            },
          ],
        },
        {
          title: 'Additional services',
          items: [
            {
              title: 'Fire protection',
              description: 'Services for protection against fire.',
            },
            { title: 'Geolocation', description: 'Geolocation services.' },
            {
              title: 'Ceremonial protocol',
              description: 'Protocol support for ceremonies.',
            },
          ],
        },
      ],
    },
    institutional: {
      domainsEyebrow: 'Areas of service',
      domainsTitle: 'A range of operating environments.',
      domainsIntro:
        'TT SECURITY SARL works with public and private organisations and provides for the protection of property and people.',
      domains: [
        {
          title: 'Public organisations',
          description:
            'Support for public institutions and services according to their equipment, materials and facilities monitoring needs.',
        },
        {
          title: 'Private companies and organisations',
          description:
            'Protection of sites, equipment and movable or immovable property entrusted to TT SECURITY teams.',
        },
        {
          title: 'Property and facilities',
          description:
            'Monitoring and guarding assignments organised to suit the locations and property to be protected.',
        },
        {
          title: 'Personal protection',
          description:
            'Close-protection services to support people in line with the security requirements communicated.',
        },
      ],
      whyEyebrow: 'Why TT SECURITY',
      whyTitle: 'More than 15 years of experience.',
      commitments: [
        {
          title: 'Monitoring and guarding',
          description: 'Services include equipment monitoring and guarding.',
        },
        {
          title: 'Property security',
          description: 'Security of movable and immovable property is among the services offered.',
        },
        {
          title: 'Close protection',
          description: 'Close protection is part of the service catalogue.',
        },
      ],
    },
    means: {
      eyebrow: 'Operational resources',
      title: 'An overview based on documented resources.',
      intro:
        'This section presents documented information about TT SECURITY SARL.',
      peopleTitle: 'People and organisation',
      peopleDescription:
        'The company lists a general manager, a director of financial affairs and activity coordination among its responsibilities.',
      equipmentAlt: 'Documented metal detector and screening equipment',
      equipmentLabel: 'Documented equipment',
      equipmentDescription:
        'A metal detector and related equipment shared by TT SECURITY SARL.',
    },
    leadership: {
      eyebrow: 'Governance',
      title: 'TT SECURITY SARL leadership.',
      intro: 'The people and functions named by the company.',
      roles: [
        'Statutory Manager and Chief Executive Officer',
        'Director of Financial Affairs',
        'Activity coordination',
      ],
      summaries: [
        'He serves as statutory manager and leads the company.',
        'He is responsible for financial affairs.',
        'He contributes to coordinating TT SECURITY SARL’s activities.',
      ],
      portraitAlt: 'Official portrait of',
    },
    references: {
      eyebrow: 'References',
      title: 'Experience with public and private organisations.',
      intro: 'The organisations below are listed among the references provided by TT SECURITY SARL.',
      public: 'Public sector',
      publicItems: [
        {
          name: 'MAEP (Ministère de l’Agriculture, de l’Élevage et de la Pêche)',
          description: 'Benin’s ministry responsible for agriculture, livestock and fisheries.',
          href: 'https://agriculture.gouv.bj/',
          logo: 'https://agri-impact.bj/wp-content/uploads/2024/04/MAEP.png',
          logoFallback: 'https://projets.boad.org/media/CACHE/images/projects/logo_ministere_de-l_agriculture_3FEu7ZZ_RAtXUDK/ca3b7b040846d991b3078b20208ae66c.jpg',
        },
        {
          name: 'Loterie Nationale du Bénin (LNB)',
          description: 'Benin’s national lottery operator.',
          href: 'https://loteriebenin.bj/',
          logo: '/lnb-logo.svg',
          logoFallback: undefined,
        },
        {
          name: 'Port Autonome de Cotonou (PAC)',
          description: 'The port authority of Cotonou.',
          href: 'https://portdecotonou.bj/',
          logo: '/pac-logo-2026.png',
          logoFallback: undefined,
        },
      ],
      private: 'Private sector',
      privateItems: [
        {
          name: 'SOBEBRA (Société Béninoise de Boissons Rafraîchissantes)',
          description: 'A brewing company in Benin.',
          href: 'https://www.sobebra.bj/',
          logo: 'https://www.sobebra.bj/app/uploads/2025/02/logo-footer.png',
          logoFallback: 'https://www.sobebra.bj/app/themes/sob/static_assets/images/icon-sobebra.png',
        },
        {
          name: 'Société NYM',
          description: 'Private company.',
          href: undefined,
          logo: undefined,
          logoFallback: undefined,
        },
        {
          name: 'Société DIFEZI',
          description: 'Private company.',
          href: undefined,
          logo: undefined,
          logoFallback: undefined,
        },
      ],
      officialSite: 'Official website',
    },
    quote: {
      eyebrow: 'Request a quote',
      title: 'Let’s discuss your security needs.',
      intro:
        'Every security need depends on the environment, the property to protect and the organisation’s requirements. Tell TT SECURITY SARL about your project to start a conversation suited to your situation.',
      formTitle: 'Prepare your request',
      organisation: 'Organisation',
      contactName: 'Contact name',
      telephone: 'Telephone',
      service: 'Service required',
      choose: 'Select',
      site: 'City and site location',
      period: 'Period or duration',
      needs: 'Describe your requirements',
      submit: 'Prepare my request on WhatsApp',
      whatsappNotice:
        'WhatsApp will open with the information you entered. Your request is sent only after you confirm it in WhatsApp.',
      sensitiveNotice:
        'For your security, do not send site plans, access codes, detailed instructions or sensitive operational information over WhatsApp.',
      whatsappMessage: [
        'Hello TT SECURITY, I would like to request a professional quote.',
        '',
        'Organisation:',
        'Contact name:',
        'Telephone:',
        'Service required:',
        'City and site location:',
        'Period or duration:',
        'Description of requirements:',
      ],
    },
    careers: {
      eyebrow: 'Careers',
      title: 'Interested in joining TT SECURITY?',
      intro:
        'Would you like to work in private security? Contact the company directly to share your background, experience and interest in the roles at TT SECURITY SARL.',
      apply: 'Submit an application',
      applyMessage:
        'Hello TT SECURITY, I would like to apply. Below I am sharing my background, experience and the role I am interested in:',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Contact TT SECURITY SARL.',
      intro:
        'For information or security service enquiries, contact TT SECURITY SARL directly by phone or WhatsApp.',
      writeWhatsapp: 'Message TT SECURITY',
      location: 'Location',
      locationTitle: 'TT SECURITY in Cotonou.',
      mapDirections: 'Find the exact location on Google Maps.',
      directions: 'Get directions',
      mapTitle: 'Official Google Maps location of TT SECURITY SARL in Cotonou',
      whatsappMessage: 'Hello TT SECURITY, I would like to discuss a security requirement.',
    },
    footer: {
      tagline: 'TT SECURITY SARL — Security Across Every Territory.',
    },
  },
  de: {
    meta: {
      title: 'TT SECURITY SARL | Sicherheit in ganz Benin',
      description:
        'TT SECURITY SARL bietet Sicherheitsdienstleistungen in Benin. Über 15 Jahre Erfahrung in Überwachung, Bewachung, Objektschutz und Personenschutz.',
      locale: 'de_BJ',
    },
    preferences: {
      language: 'Sprache',
      appearance: 'Erscheinungsbild',
      useLight: 'Helles Design aktivieren',
      useDark: 'Dunkles Design aktivieren',
      skip: 'Zum Inhalt springen',
      mainNav: 'Hauptnavigation',
      mobileNav: 'Mobile Navigation',
      footerNav: 'Fußnavigation',
      logo: 'TT SECURITY SARL, Startseite',
      openMenu: 'Menü öffnen',
      closeMenu: 'Menü schließen',
    },
    nav: [
      'Über uns',
      'Leistungen',
      'Einsatzbereiche',
      'Warum wir',
      'Einsatzmittel',
      'Unternehmensführung',
      'Referenzen',
      'Angebot',
      'Karriere',
      'Kontakt',
    ],
    common: {
      quote: 'Angebot anfordern',
      discover: 'Entdecken',
      exploreExpertise: 'Unsere Leistungen entdecken',
      call: 'Anrufen:',
      directContact: 'Direkter Kontakt',
      phone: 'Telefon',
      whatsapp: 'WhatsApp',
      backToTop: 'Nach oben',
      rights: 'Alle Rechte vorbehalten.',
    },
    hero: {
      strapline: 'Sicherheit in ganz Benin',
      headline: 'Schützen, was Ihnen gehört.',
      headlineContinuation: 'Bewahren Sie, ',
      headlineEmphasis: 'was wirklich zählt.',
      intro:
        'TT SECURITY SARL setzt seine Erfahrung für die Überwachung von Ausrüstung, Bewachung, Objektschutz und den Schutz von Personen ein.',
      discoverLabel: 'TT SECURITY entdecken',
    },
    company: {
      eyebrow: 'Über TT SECURITY',
      title: 'Private Sicherheit in Benin seit über 15 Jahren.',
      paragraph1:
        'TT SECURITY SARL ist seit über 15 Jahren im Bereich private Sicherheit in Benin tätig. Die Leistungen umfassen die Überwachung privater und öffentlicher Ausrüstung, Bewachung, den Schutz beweglicher und unbeweglicher Güter sowie Personenschutz.',
      paragraph2:
        'Das Unternehmen unterstützt Organisationen, die ihre Standorte, Ausrüstung, Güter oder Personen schützen möchten.',
      link: 'Unsere Leistungen entdecken',
      experience: 'Die Erfahrung von TT SECURITY',
      years: 'Jahre Erfahrung',
      summary: 'Überwachung und Schutz von Personen und Gütern.',
    },
    services: {
      eyebrow: 'Unsere Leistungen',
      title: 'Sicherheitsdienstleistungen',
      intro: 'Die von TT SECURITY SARL mitgeteilten Leistungen, gegliedert nach Einsatzbereich.',
      groups: [
        {
          title: 'Überwachung und Schutz',
          items: [
            {
              title: 'Überwachung privater und öffentlicher Ausrüstung',
              description: 'Überwachung von Ausrüstung in öffentlichen oder privaten Umgebungen.',
            },
            { title: 'Bewachung', description: 'Bewachung von Standorten und Anlagen.' },
            {
              title: 'Schutz beweglicher und unbeweglicher Güter',
              description: 'Schutz beweglicher und unbeweglicher Güter.',
            },
          ],
        },
        {
          title: 'Personenschutz',
          items: [
            { title: 'Personenschutz', description: 'Nahschutz für Personen.' },
          ],
        },
        {
          title: 'Elektronische Sicherheit',
          items: [
            {
              title: 'Videoüberwachung',
              description: 'Videoüberwachung von Standorten und Anlagen.',
            },
            {
              title: 'Zutrittskontrolle',
              description: 'Kontrolle des Zugangs zu Standorten und Bereichen.',
            },
            {
              title: 'Einbruchmeldesysteme',
              description: 'Systeme zur Erkennung von Einbrüchen.',
            },
            {
              title: 'Anti-Überfallsysteme',
              description: 'Systeme zur Vorbeugung von Überfällen.',
            },
          ],
        },
        {
          title: 'Ergänzende Leistungen',
          items: [
            {
              title: 'Brandschutz',
              description: 'Leistungen zum Schutz vor Bränden.',
            },
            { title: 'Geolokalisierung', description: 'Geolokalisierungsdienste.' },
            {
              title: 'Zeremonielles Protokoll',
              description: 'Unterstützung bei Protokoll und Ablauf von Zeremonien.',
            },
          ],
        },
      ],
    },
    institutional: {
      domainsEyebrow: 'Einsatzbereiche',
      domainsTitle: 'Einsätze in unterschiedlichen Umgebungen.',
      domainsIntro:
        'TT SECURITY SARL arbeitet mit öffentlichen und privaten Organisationen und bietet Schutz für Güter und Personen.',
      domains: [
        {
          title: 'Öffentliche Organisationen',
          description:
            'Unterstützung öffentlicher Einrichtungen und Dienste entsprechend ihrem Bedarf an Überwachung von Ausrüstung und Anlagen.',
        },
        {
          title: 'Private Unternehmen und Organisationen',
          description:
            'Schutz von Standorten, Ausrüstung und an TT SECURITY übergebenem beweglichem oder unbeweglichem Eigentum.',
        },
        {
          title: 'Güter und Anlagen',
          description:
            'Überwachungs- und Bewachungseinsätze, abgestimmt auf die zu schützenden Standorte und Güter.',
        },
        {
          title: 'Schutz von Personen',
          description:
            'Personenschutz zur Unterstützung von Menschen gemäß den mitgeteilten Sicherheitsanforderungen.',
        },
      ],
      whyEyebrow: 'Warum TT SECURITY',
      whyTitle: 'Mehr als 15 Jahre Erfahrung.',
      commitments: [
        {
          title: 'Überwachung und Bewachung',
          description: 'Zu den Leistungen gehören die Überwachung von Ausrüstung und Bewachung.',
        },
        {
          title: 'Schutz von Gütern',
          description: 'Der Schutz beweglicher und unbeweglicher Güter gehört zum Leistungsangebot.',
        },
        {
          title: 'Personenschutz',
          description: 'Personenschutz ist Teil des Leistungskatalogs.',
        },
      ],
    },
    means: {
      eyebrow: 'Operative Mittel',
      title: 'Ein Überblick über die nachgewiesenen Ressourcen.',
      intro:
        'Dieser Bereich stellt dokumentierte Informationen über TT SECURITY SARL vor.',
      peopleTitle: 'Personalorganisation',
      peopleDescription:
        'Die Unternehmensleitung, die Finanzleitung und die Koordination der Aktivitäten werden von den unten vorgestellten Verantwortlichen wahrgenommen.',
      equipmentAlt: 'Dokumentierter Metalldetektor und Kontrollausrüstung',
      equipmentLabel: 'Dokumentierte Ausrüstung',
      equipmentDescription:
        'Ein von TT SECURITY SARL vorgestellter Metalldetektor und zugehörige Ausrüstung.',
    },
    leadership: {
      eyebrow: 'Unternehmensführung',
      title: 'Geschäftsleitung von TT SECURITY SARL.',
      intro: 'Die vom Unternehmen genannten Verantwortlichen und Funktionen.',
      roles: [
        'Satzungsmäßiger Geschäftsführer und Generaldirektor',
        'Finanzdirektor',
        'Koordination der Aktivitäten',
      ],
      summaries: [
        'Er ist satzungsmäßiger Geschäftsführer und leitet das Unternehmen.',
        'Er ist für die Finanzangelegenheiten zuständig.',
        'Er wirkt an der Koordination der Aktivitäten von TT SECURITY SARL mit.',
      ],
      portraitAlt: 'Offizielles Porträt von',
    },
    references: {
      eyebrow: 'Referenzen',
      title: 'Erfahrung mit öffentlichen und privaten Organisationen.',
      intro: 'Die folgenden Organisationen werden von TT SECURITY SARL als Referenzen genannt.',
      public: 'Öffentlicher Sektor',
      publicItems: [
        {
          name: 'MAEP (Ministère de l’Agriculture, de l’Élevage et de la Pêche)',
          description: 'Ministerium in Benin für Landwirtschaft, Viehzucht und Fischerei.',
          href: 'https://agriculture.gouv.bj/',
          logo: 'https://agri-impact.bj/wp-content/uploads/2024/04/MAEP.png',
          logoFallback: 'https://projets.boad.org/media/CACHE/images/projects/logo_ministere_de-l_agriculture_3FEu7ZZ_RAtXUDK/ca3b7b040846d991b3078b20208ae66c.jpg',
        },
        {
          name: 'Loterie Nationale du Bénin (LNB)',
          description: 'Nationale Lotteriegesellschaft von Benin.',
          href: 'https://loteriebenin.bj/',
          logo: '/lnb-logo.svg',
          logoFallback: undefined,
        },
        {
          name: 'Port Autonome de Cotonou (PAC)',
          description: 'Hafenbehörde von Cotonou.',
          href: 'https://portdecotonou.bj/',
          logo: '/pac-logo-2026.png',
          logoFallback: undefined,
        },
      ],
      private: 'Privater Sektor',
      privateItems: [
        {
          name: 'SOBEBRA (Société Béninoise de Boissons Rafraîchissantes)',
          description: 'Brauereiunternehmen in Benin.',
          href: 'https://www.sobebra.bj/',
          logo: 'https://www.sobebra.bj/app/uploads/2025/02/logo-footer.png',
          logoFallback: 'https://www.sobebra.bj/app/themes/sob/static_assets/images/icon-sobebra.png',
        },
        {
          name: 'Société NYM',
          description: 'Privates Unternehmen.',
          href: undefined,
          logo: undefined,
          logoFallback: undefined,
        },
        {
          name: 'Société DIFEZI',
          description: 'Privates Unternehmen.',
          href: undefined,
          logo: undefined,
          logoFallback: undefined,
        },
      ],
      officialSite: 'Offizielle Website',
    },
    quote: {
      eyebrow: 'Angebotsanfrage',
      title: 'Sprechen wir über Ihr Sicherheitsprojekt.',
      intro:
        'Der Sicherheitsbedarf hängt von der Umgebung, den zu schützenden Gütern und den Anforderungen der Organisation ab. Beschreiben Sie TT SECURITY SARL Ihr Vorhaben, um ein passendes Gespräch zu beginnen.',
      formTitle: 'Anfrage vorbereiten',
      organisation: 'Organisation',
      contactName: 'Ansprechpartner/in',
      telephone: 'Telefon',
      service: 'Gewünschte Leistung',
      choose: 'Bitte auswählen',
      site: 'Stadt und Standort',
      period: 'Zeitraum oder Dauer',
      needs: 'Beschreibung des Bedarfs',
      submit: 'Anfrage mit WhatsApp vorbereiten',
      whatsappNotice:
        'WhatsApp öffnet sich mit den eingegebenen Angaben. Die Anfrage wird erst nach Ihrer Bestätigung in WhatsApp gesendet.',
      sensitiveNotice:
        'Übermitteln Sie zu Ihrer Sicherheit keine Lagepläne, Zugangscodes, detaillierten Anweisungen oder vertraulichen operativen Informationen per WhatsApp.',
      whatsappMessage: [
        'Guten Tag TT SECURITY, ich möchte ein professionelles Angebot anfordern.',
        '',
        'Organisation:',
        'Ansprechpartner/in:',
        'Telefon:',
        'Gewünschte Leistung:',
        'Stadt und Standort:',
        'Zeitraum oder Dauer:',
        'Beschreibung des Bedarfs:',
      ],
    },
    careers: {
      eyebrow: 'Karriere',
      title: 'Möchten Sie Teil von TT SECURITY werden?',
      intro:
        'Möchten Sie im Bereich private Sicherheit arbeiten? Kontaktieren Sie das Unternehmen direkt und stellen Sie Ihren Werdegang, Ihre Erfahrung und Ihr Interesse an den Tätigkeiten bei TT SECURITY SARL vor.',
      apply: 'Bewerbung vorstellen',
      applyMessage:
        'Guten Tag TT SECURITY, ich möchte mich bewerben. Nachfolgend teile ich meinen Werdegang, meine Erfahrung und die Stelle mit, für die ich mich interessiere:',
    },
    contact: {
      eyebrow: 'Kontakt',
      title: 'Kontaktieren Sie TT SECURITY SARL.',
      intro:
        'Bei Fragen oder Anfragen zu Sicherheitsdienstleistungen erreichen Sie TT SECURITY SARL direkt per Telefon oder WhatsApp.',
      writeWhatsapp: 'TT SECURITY schreiben',
      location: 'Standort',
      locationTitle: 'TT SECURITY in Cotonou.',
      mapDirections: 'Den genauen Standort finden Sie auf Google Maps.',
      directions: 'Route anzeigen',
      mapTitle: 'Offizieller Google-Maps-Standort von TT SECURITY SARL in Cotonou',
      whatsappMessage: 'Guten Tag TT SECURITY, ich möchte mit Ihnen über einen Sicherheitsbedarf sprechen.',
    },
    footer: {
      tagline: 'TT SECURITY SARL — Sicherheit in ganz Benin.',
    },
  },
} as const;

export type SiteCopy = (typeof translations)[Language];

type SitePreferencesValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  theme: Theme;
  toggleTheme: () => void;
  copy: SiteCopy;
};

const SitePreferencesContext = createContext<SitePreferencesValue | null>(null);

function getStoredLanguage(): Language {
  try {
    const stored = window.localStorage.getItem('tt-security-language');
    return stored === 'en' || stored === 'de' || stored === 'fr' ? stored : 'fr';
  } catch {
    return 'fr';
  }
}

function getInitialTheme(): Theme {
  try {
    const stored = window.localStorage.getItem('tt-security-theme');
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {
    // Use the system preference when browser storage is unavailable.
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getFollowsSystemPreference() {
  try {
    const stored = window.localStorage.getItem('tt-security-theme');
    return stored !== 'light' && stored !== 'dark';
  } catch {
    return true;
  }
}

export function SitePreferencesProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(getStoredLanguage);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [followsSystemPreference, setFollowsSystemPreference] = useState(getFollowsSystemPreference);
  const copy = translations[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = copy.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', copy.meta.description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', copy.meta.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', copy.meta.description);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', copy.meta.title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', copy.meta.description);
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', copy.meta.locale);
    try {
      window.localStorage.setItem('tt-security-language', language);
    } catch {
      // The selected language remains active for the current page view.
    }
  }, [copy.meta.description, copy.meta.locale, copy.meta.title, language]);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.classList.toggle('dark', theme === 'dark');
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content',
      theme === 'dark' ? '#0B1220' : '#F8FAFE'
    );
  }, [theme]);

  useEffect(() => {
    if (!followsSystemPreference) return;
    const preference = window.matchMedia('(prefers-color-scheme: dark)');
    const updateTheme = (event: MediaQueryListEvent) => setTheme(event.matches ? 'dark' : 'light');
    preference.addEventListener('change', updateTheme);
    return () => preference.removeEventListener('change', updateTheme);
  }, [followsSystemPreference]);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      theme,
      toggleTheme: () => {
        const next = theme === 'dark' ? 'light' : 'dark';
        setFollowsSystemPreference(false);
        setTheme(next);
        try {
          window.localStorage.setItem('tt-security-theme', next);
        } catch {
          // The selected theme remains active for the current page view.
        }
      },
      copy,
    }),
    [copy, followsSystemPreference, language, theme]
  );

  return <SitePreferencesContext.Provider value={value}>{children}</SitePreferencesContext.Provider>;
}

export function useSitePreferences() {
  const value = useContext(SitePreferencesContext);
  if (!value) {
    throw new Error('useSitePreferences must be used within SitePreferencesProvider');
  }
  return value;
}
