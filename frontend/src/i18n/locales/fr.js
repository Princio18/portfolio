export default {
  meta: {
    title: 'Princio Kwassi DOKPO — Développeur Full Stack',
    description:
      'Portfolio de Princio Kwassi DOKPO, développeur full stack : compétences, projets, parcours et contact.',
  },
  nav: {
    main: 'Navigation principale',
    home: 'Accueil',
    about: 'À propos',
    skills: 'Compétences',
    projects: 'Projets',
    experience: 'Parcours',
    contact: 'Contact',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    switchToEnglish: "Passer en anglais",
    switchToFrench: 'Passer en français',
  },
  hero: {
    greeting: 'Bonjour, je suis',
    title: 'Développeur Full Stack · 3 ans d’expérience',
    tagline:
      "Je conçois et développe des applications web rapides, fiables et agréables à utiliser, du frontend React jusqu'à l'API Node.js.",
    viewProjects: 'Voir mes projets',
    contactMe: 'Me contacter',
    github: 'GitHub (nouvel onglet)',
    linkedin: 'LinkedIn (nouvel onglet)',
  },
  about: {
    title: 'À propos',
    years_one: '{{count}} an d’expérience',
    years_other: '{{count}} ans d’expérience',
    specialities: 'Spécialisations',
    paragraphs: [
      "Développeur full stack avec 3 ans d'expérience, j'interviens sur l'ensemble du cycle de vie d'un produit : analyse du besoin, conception, développement, tests et mise en production.",
      "Je privilégie un code lisible et maintenable, des interfaces accessibles et des API simples à consommer. J'aime travailler en équipe, partager ce que j'apprends et livrer par petites itérations.",
    ],
    specialitiesList: [
      'Applications web React',
      'API REST avec Node.js et Express',
      'Modélisation de bases de données SQL',
      'Performance et accessibilité',
    ],
  },
  skills: {
    title: 'Compétences',
    subtitle: "Les technologies que j'utilise au quotidien.",
    categories: {
      frontend: 'Frontend',
      backend: 'Backend',
      database: 'Bases de données',
      tools: 'Outils',
    },
  },
  projects: {
    title: 'Projets',
    subtitle: 'Une sélection de réalisations représentatives.',
    view: 'Voir le projet',
    source: 'GitHub',
    screenshotAlt: 'Capture d’écran du projet {{title}}',
    viewLabel: 'Voir le projet {{title}}',
    sourceLabel: 'Code source de {{title}} sur GitHub',
    items: {
      taskflow: {
        title: 'Plateforme de gestion de tâches',
        description:
          'Application collaborative de suivi de tâches avec tableaux, filtres et authentification.',
      },
      shop: {
        title: 'Boutique en ligne',
        description:
          'Catalogue produits, panier et tunnel de commande avec paiement sécurisé.',
      },
      analytics: {
        title: 'Tableau de bord analytique',
        description:
          'Visualisation de données en temps réel avec graphiques interactifs et exports.',
      },
    },
  },
  experience: {
    title: 'Parcours',
    subtitle: 'Expériences professionnelles, stages et formations.',
    types: {
      work: 'Expérience',
      internship: 'Stage',
      education: 'Formation',
    },
    items: {
      fullstack: {
        period: '2024 — Aujourd’hui',
        role: 'Développeur Full Stack',
        place: 'Entreprise (à compléter)',
        description:
          "Développement de fonctionnalités frontend et backend, conception d'API REST, revues de code et déploiements.",
      },
      webdev: {
        period: '2023 — 2024',
        role: 'Développeur Web',
        place: 'Entreprise (à compléter)',
        description:
          "Intégration d'interfaces React, maintenance d'applications existantes et optimisation des performances.",
      },
      internship: {
        period: '2023',
        role: 'Stage de développement web',
        place: 'Entreprise (à compléter)',
        description:
          'Participation à un projet client : développement de composants et tests.',
      },
      education: {
        period: '2020 — 2023',
        role: 'Diplôme en informatique',
        place: 'École / Université (à compléter)',
        description:
          'Formation en développement logiciel, bases de données et architecture web.',
      },
    },
  },
  contact: {
    title: 'Contact',
    subtitle: 'Un projet, une opportunité ou une question ? Écrivez-moi.',
    name: 'Nom',
    namePlaceholder: 'Votre nom',
    email: 'E-mail',
    emailPlaceholder: 'vous@exemple.com',
    subject: 'Sujet',
    subjectPlaceholder: 'Objet du message',
    message: 'Message',
    messagePlaceholder: 'Votre message…',
    website: 'Site web',
    send: 'Envoyer le message',
    sending: 'Envoi…',
    downloadCv: 'Télécharger mon CV',
    errors: {
      name: 'Indiquez votre nom (2 caractères minimum).',
      email: 'Indiquez une adresse e-mail valide.',
      subject: 'Indiquez un sujet (3 caractères minimum).',
      message: 'Votre message doit contenir au moins 10 caractères.',
      fix: 'Merci de vérifier les champs indiqués avant l’envoi.',
      failure:
        "L'envoi a échoué. Vous pouvez aussi m'écrire directement à {{email}}.",
    },
    status: {
      success: 'Merci ! Votre message a bien été envoyé.',
    },
  },
  footer: {
    rights: '© {{year}} {{name}}. Tous droits réservés.',
  },
  theme: {
    toLight: 'Activer le thème clair',
    toDark: 'Activer le thème sombre',
  },
}
