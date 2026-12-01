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
      photoAlt: 'Entrée des locaux TT SECURITY avec véhicule de service',
      photoCaption: 'Présence professionnelle',
      discoverLabel: 'Découvrir TT SECURITY',
    },
    company: {
      eyebrow: 'À propos de TT SECURITY',
      title: 'Une entreprise de sécurité, ancrée dans la durée.',
      paragraph1:
        'Depuis plus de 15 ans, TT SECURITY SARL évolue dans le domaine de la sécurité privée au Bénin. Son expérience s’appuie sur quatre domaines d’intervention : la surveillance des matériels privés et publics, le gardiennage, la sûreté des biens meubles et immeubles ainsi que la garde rapprochée.',
      paragraph2:
        'À travers ces activités, l’entreprise répond aux besoins de protection des organisations, de leurs installations, de leurs équipements et des personnes.',
      link: 'Découvrir les expertises',
      experience: 'L’expérience TT SECURITY',
      years: 'années d’expérience',
      summary:
        'Une expérience construite dans le domaine de la surveillance et de la protection des personnes et des biens.',
    },
    services: {
      eyebrow: 'Nos expertises',
      title: 'Des expertises organisées autour de vos enjeux.',
      intro: 'Les domaines d’intervention de TT SECURITY SARL, réunis dans une présentation claire.',
      items: [
        {
          title: 'Surveillance des matériels privés et publics',
          description:
            'Une vigilance portée sur les matériels, les équipements et les biens confiés à la surveillance de TT SECURITY, dans les environnements publics comme privés.',
        },
        {
          title: 'Gardiennage',
          description:
            'Une présence de sécurité organisée autour des sites et installations confiés à TT SECURITY, dans le respect des consignes et des exigences propres à chaque environnement.',
        },
        {
          title: 'Sûreté des biens meubles et immeubles',
          description:
            'La protection des biens mobiliers et immobiliers des organisations, en tenant compte de la nature des lieux, des biens et des enjeux de sûreté.',
        },
        {
          title: 'Garde rapprochée',
          description:
            'Un accompagnement de protection rapprochée destiné à préserver l’intégrité et la sécurité des personnes concernées.',
        },
      ],
    },
    institutional: {
      domainsEyebrow: 'Domaines d’intervention',
      domainsTitle: 'Une réponse adaptée aux environnements à sécuriser.',
      domainsIntro:
        'Chaque mission est étudiée selon la nature du site, des biens concernés et des besoins de protection communiqués par l’organisation.',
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
      whyTitle: 'Une société fondée sur l’expérience et la rigueur.',
      commitments: [
        {
          title: 'Une expérience de plus de 15 ans',
          description:
            'Une expérience mise au service des organisations publiques et privées dans les domaines de la surveillance et de la protection.',
        },
        {
          title: 'Une organisation structurée',
          description:
            'Une gouvernance assurée par une direction générale, une direction financière et une coordination des activités.',
        },
        {
          title: 'Quatre domaines officiels',
          description:
            'Des prestations de surveillance, de gardiennage, de sûreté des biens et de garde rapprochée clairement identifiées.',
        },
      ],
    },
    means: {
      eyebrow: 'Moyens opérationnels',
      title: 'Une organisation présentée avec ses moyens réels.',
      intro:
        'Cette rubrique présente l’organisation humaine et les moyens documentés de TT SECURITY sans inventer d’effectifs, de matériels ou de capacités.',
      premisesAlt: 'Locaux et véhicule de service TT SECURITY',
      premisesCaption:
        'Locaux et véhicule de service présentés comme moyens identifiés de l’entreprise.',
      peopleTitle: 'Organisation humaine',
      peopleDescription:
        'Une direction générale, une direction financière et une coordination des activités structurent les interventions et les relations contractuelles.',
      equipmentAlt: 'Détecteur de métaux et équipements de contrôle documentés',
      equipmentLabel: 'Équipement documenté',
      equipmentDescription:
        'Présentation d’un détecteur de métaux et d’équipements associés communiqués par TT SECURITY SARL.',
    },
    leadership: {
      eyebrow: 'Gouvernance',
      title: 'Une direction engagée au service de l’entreprise.',
      intro:
        'Une direction qui assure la conduite de l’entreprise, la gestion financière et la coordination de ses activités.',
      roles: [
        'Gérant statutaire et Directeur Général',
        'Directeur des Affaires Financières',
        'Associé — Coordination des activités',
      ],
      portraitAlt: 'Portrait officiel de',
      portraitPlaceholder: 'Portrait officiel à intégrer',
    },
    references: {
      eyebrow: 'Références',
      title: 'Une expérience auprès d’organisations publiques et privées.',
      intro:
        'Au fil de son parcours, TT SECURITY SARL a développé son expérience auprès d’organisations publiques et privées, dans différents environnements professionnels.',
      public: 'Secteur public',
      publicNames: [
        'MINISTÈRE DE L’AGRICULTURE, DE L’ÉLEVAGE ET DE LA PÊCHE (MAEP)',
        'LOTERIE NATIONALE DU BÉNIN',
        'PORT AUTONOME DE COTONOU',
      ],
      publicSummary:
        'Une expérience auprès d’acteurs institutionnels et d’organisations du secteur public.',
      private: 'Secteur privé',
      privateNames: ['SOBEBRA', 'SOCIÉTÉ NYM', 'SOCIÉTÉ DIFEZI'],
      privateSummary:
        'Une expérience auprès d’entreprises et d’organisations du secteur privé.',
      disclaimer:
        'Ces organisations sont citées parmi les références communiquées par TT SECURITY SARL. Cette présentation n’implique aucune information relative à une relation contractuelle ou partenariale actuellement active.',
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
      photoAlt: 'Entrance to TT SECURITY premises with a service vehicle',
      photoCaption: 'Professional presence',
      discoverLabel: 'Discover TT SECURITY',
    },
    company: {
      eyebrow: 'About TT SECURITY',
      title: 'A security company built to last.',
      paragraph1:
        'For more than 15 years, TT SECURITY SARL has operated in the private security sector in Benin. Its experience spans four areas: monitoring private and public equipment, guarding, securing movable and immovable property, and close protection.',
      paragraph2:
        'Through these services, the company meets organisations’ needs to protect their facilities, equipment, property and people.',
      link: 'Explore our expertise',
      experience: 'The TT SECURITY experience',
      years: 'years of experience',
      summary:
        'Experience built in the monitoring and protection of people and property.',
    },
    services: {
      eyebrow: 'Our expertise',
      title: 'Expertise focused on your security needs.',
      intro: 'A clear overview of TT SECURITY SARL’s areas of service.',
      items: [
        {
          title: 'Monitoring private and public equipment',
          description:
            'Attentive monitoring of equipment and property entrusted to TT SECURITY, in both public and private environments.',
        },
        {
          title: 'Guarding',
          description:
            'A security presence organised around sites and facilities entrusted to TT SECURITY, following the instructions and requirements of each environment.',
        },
        {
          title: 'Security of movable and immovable property',
          description:
            'Protection of organisations’ movable and immovable property, taking into account the sites, assets and security considerations involved.',
        },
        {
          title: 'Close protection',
          description:
            'Close-protection support intended to safeguard the integrity and security of the people concerned.',
        },
      ],
    },
    institutional: {
      domainsEyebrow: 'Areas of service',
      domainsTitle: 'A response tailored to the environments to be secured.',
      domainsIntro:
        'Each assignment is considered in light of the site, the property concerned and the organisation’s stated protection needs.',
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
      whyTitle: 'A company grounded in experience and rigour.',
      commitments: [
        {
          title: 'More than 15 years of experience',
          description:
            'Experience serving public and private organisations in monitoring and protection.',
        },
        {
          title: 'A structured organisation',
          description:
            'Governance through general management, financial management and activity coordination.',
        },
        {
          title: 'Four defined areas of service',
          description:
            'Clearly identified services in monitoring, guarding, property security and close protection.',
        },
      ],
    },
    means: {
      eyebrow: 'Operational resources',
      title: 'An overview based on documented resources.',
      intro:
        'This section describes TT SECURITY’s human organisation and documented resources without inventing staffing, equipment or capabilities.',
      premisesAlt: 'TT SECURITY premises and service vehicle',
      premisesCaption: 'Premises and service vehicle identified as company resources.',
      peopleTitle: 'People and organisation',
      peopleDescription:
        'General management, financial management and activity coordination structure operations and contractual relationships.',
      equipmentAlt: 'Documented metal detector and screening equipment',
      equipmentLabel: 'Documented equipment',
      equipmentDescription:
        'A metal detector and related equipment shared by TT SECURITY SARL.',
    },
    leadership: {
      eyebrow: 'Governance',
      title: 'Leadership committed to serving the company.',
      intro:
        'Leadership responsible for running the company, managing finances and coordinating its activities.',
      roles: [
        'Statutory Manager and Chief Executive Officer',
        'Director of Financial Affairs',
        'Partner — Activity Coordination',
      ],
      portraitAlt: 'Official portrait of',
      portraitPlaceholder: 'Official portrait to be added',
    },
    references: {
      eyebrow: 'References',
      title: 'Experience with public and private organisations.',
      intro:
        'Over the course of its work, TT SECURITY SARL has gained experience with public and private organisations across different professional environments.',
      public: 'Public sector',
      publicNames: [
        'MINISTÈRE DE L’AGRICULTURE, DE L’ÉLEVAGE ET DE LA PÊCHE (MAEP)',
        'LOTERIE NATIONALE DU BÉNIN',
        'PORT AUTONOME DE COTONOU',
      ],
      publicSummary: 'Experience with public-sector organisations and institutions.',
      private: 'Private sector',
      privateNames: ['SOBEBRA', 'SOCIÉTÉ NYM', 'SOCIÉTÉ DIFEZI'],
      privateSummary: 'Experience with private-sector companies and organisations.',
      disclaimer:
        'These organisations are listed among the references provided by TT SECURITY SARL. This presentation does not imply that any contractual or partnership relationship is currently active.',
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
      photoAlt: 'Eingang des TT-SECURITY-Geländes mit Dienstfahrzeug',
      photoCaption: 'Professionelle Präsenz',
      discoverLabel: 'TT SECURITY entdecken',
    },
    company: {
      eyebrow: 'Über TT SECURITY',
      title: 'Ein Sicherheitsunternehmen mit langfristiger Perspektive.',
      paragraph1:
        'Seit mehr als 15 Jahren ist TT SECURITY SARL im Bereich private Sicherheit in Benin tätig. Die Erfahrung umfasst vier Einsatzbereiche: Überwachung privater und öffentlicher Ausrüstung, Bewachung, Schutz beweglicher und unbeweglicher Güter sowie Personenschutz.',
      paragraph2:
        'Mit diesen Leistungen unterstützt das Unternehmen Organisationen beim Schutz ihrer Anlagen, Ausrüstung, Güter und Personen.',
      link: 'Unsere Leistungen entdecken',
      experience: 'Die Erfahrung von TT SECURITY',
      years: 'Jahre Erfahrung',
      summary:
        'Erfahrung in der Überwachung und im Schutz von Personen und Gütern.',
    },
    services: {
      eyebrow: 'Unsere Leistungen',
      title: 'Leistungen, die auf Ihre Sicherheitsanforderungen ausgerichtet sind.',
      intro: 'Ein klarer Überblick über die Einsatzbereiche von TT SECURITY SARL.',
      items: [
        {
          title: 'Überwachung privater und öffentlicher Ausrüstung',
          description:
            'Sorgfältige Überwachung von Ausrüstung und Gütern, die TT SECURITY anvertraut wurden – in öffentlichen wie privaten Umgebungen.',
        },
        {
          title: 'Bewachung',
          description:
            'Eine auf Standorte und Anlagen abgestimmte Sicherheitspräsenz, die Vorgaben und Anforderungen der jeweiligen Umgebung berücksichtigt.',
        },
        {
          title: 'Schutz beweglicher und unbeweglicher Güter',
          description:
            'Schutz des beweglichen und unbeweglichen Eigentums von Organisationen unter Berücksichtigung der Standorte, Güter und Sicherheitsanforderungen.',
        },
        {
          title: 'Personenschutz',
          description:
            'Begleitender Personenschutz zum Schutz der Unversehrtheit und Sicherheit der betreffenden Personen.',
        },
      ],
    },
    institutional: {
      domainsEyebrow: 'Einsatzbereiche',
      domainsTitle: 'Passende Lösungen für unterschiedliche Sicherheitsumgebungen.',
      domainsIntro:
        'Jeder Einsatz wird anhand des Standorts, der betroffenen Güter und des von der Organisation mitgeteilten Schutzbedarfs betrachtet.',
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
      whyTitle: 'Ein Unternehmen, das auf Erfahrung und Sorgfalt setzt.',
      commitments: [
        {
          title: 'Mehr als 15 Jahre Erfahrung',
          description:
            'Erfahrung in der Überwachung und im Schutz für öffentliche und private Organisationen.',
        },
        {
          title: 'Klare Organisationsstruktur',
          description:
            'Unternehmensführung durch Geschäftsleitung, Finanzleitung und Einsatzkoordination.',
        },
        {
          title: 'Vier klar definierte Einsatzbereiche',
          description:
            'Klar benannte Leistungen in Überwachung, Bewachung, Objektschutz und Personenschutz.',
        },
      ],
    },
    means: {
      eyebrow: 'Operative Mittel',
      title: 'Ein Überblick über die nachgewiesenen Ressourcen.',
      intro:
        'Dieser Bereich beschreibt die Personalorganisation und dokumentierten Ressourcen von TT SECURITY, ohne Angaben zu Personalbestand, Ausrüstung oder Fähigkeiten zu erfinden.',
      premisesAlt: 'TT-SECURITY-Gelände und Dienstfahrzeug',
      premisesCaption: 'Gelände und Dienstfahrzeug als bekannte Unternehmensressourcen.',
      peopleTitle: 'Personalorganisation',
      peopleDescription:
        'Geschäftsleitung, Finanzleitung und Einsatzkoordination strukturieren Einsätze und vertragliche Beziehungen.',
      equipmentAlt: 'Dokumentierter Metalldetektor und Kontrollausrüstung',
      equipmentLabel: 'Dokumentierte Ausrüstung',
      equipmentDescription:
        'Ein von TT SECURITY SARL vorgestellter Metalldetektor und zugehörige Ausrüstung.',
    },
    leadership: {
      eyebrow: 'Unternehmensführung',
      title: 'Eine engagierte Unternehmensleitung.',
      intro:
        'Die Leitung verantwortet die Unternehmensführung, das Finanzmanagement und die Koordination der Aktivitäten.',
      roles: [
        'Satzungsmäßiger Geschäftsführer und Generaldirektor',
        'Finanzdirektor',
        'Gesellschafter — Einsatzkoordination',
      ],
      portraitAlt: 'Offizielles Porträt von',
      portraitPlaceholder: 'Offizielles Porträt folgt',
    },
    references: {
      eyebrow: 'Referenzen',
      title: 'Erfahrung mit öffentlichen und privaten Organisationen.',
      intro:
        'Im Laufe seiner Tätigkeit hat TT SECURITY SARL Erfahrungen mit öffentlichen und privaten Organisationen in unterschiedlichen beruflichen Umfeldern gesammelt.',
      public: 'Öffentlicher Sektor',
      publicNames: [
        'MINISTÈRE DE L’AGRICULTURE, DE L’ÉLEVAGE ET DE LA PÊCHE (MAEP)',
        'LOTERIE NATIONALE DU BÉNIN',
        'PORT AUTONOME DE COTONOU',
      ],
      publicSummary: 'Erfahrung mit Institutionen und Organisationen des öffentlichen Sektors.',
      private: 'Privater Sektor',
      privateNames: ['SOBEBRA', 'SOCIÉTÉ NYM', 'SOCIÉTÉ DIFEZI'],
      privateSummary: 'Erfahrung mit Unternehmen und Organisationen des privaten Sektors.',
      disclaimer:
        'Diese Organisationen werden als von TT SECURITY SARL mitgeteilte Referenzen aufgeführt. Daraus geht nicht hervor, dass derzeit ein Vertrags- oder Partnerschaftsverhältnis besteht.',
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
