export default {
  meta: {
    title: 'Princio Kwassi DOKPO — Full Stack Developer',
    description:
      'Portfolio of Princio Kwassi DOKPO, full stack developer: skills, projects, experience and contact.',
  },
  nav: {
    main: 'Main navigation',
    home: 'Home',
    about: 'About',
    skills: 'Skills',
    projects: 'Projects',
    experience: 'Experience',
    contact: 'Contact',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    switchToEnglish: 'Switch to English',
    switchToFrench: 'Switch to French',
  },
  hero: {
    greeting: "Hello, I'm",
    title: 'Full Stack Developer · 3 years of experience',
    tagline:
      'I design and build fast, reliable and enjoyable web applications, from the React frontend to the Node.js API.',
    viewProjects: 'View my projects',
    contactMe: 'Contact me',
    github: 'GitHub (new tab)',
    linkedin: 'LinkedIn (new tab)',
  },
  about: {
    title: 'About',
    years_one: '{{count}} year of experience',
    years_other: '{{count}} years of experience',
    specialities: 'Specialities',
    paragraphs: [
      'Full stack developer with 3 years of experience, I work across the entire product lifecycle: requirements analysis, design, development, testing and deployment.',
      'I favour readable and maintainable code, accessible interfaces and APIs that are easy to consume. I enjoy working in a team, sharing what I learn and delivering in small iterations.',
    ],
    specialitiesList: [
      'React web applications',
      'REST APIs with Node.js and Express',
      'SQL database modelling',
      'Performance and accessibility',
    ],
  },
  skills: {
    title: 'Skills',
    subtitle: 'The technologies I use every day.',
    categories: {
      frontend: 'Frontend',
      backend: 'Backend',
      database: 'Databases',
      tools: 'Tools',
    },
  },
  projects: {
    title: 'Projects',
    subtitle: 'A selection of representative work.',
    view: 'View project',
    source: 'GitHub',
    screenshotAlt: 'Screenshot of the {{title}} project',
    viewLabel: 'View the {{title}} project',
    sourceLabel: 'Source code for {{title}} on GitHub',
    items: {
      taskflow: {
        title: 'Task management platform',
        description:
          'Collaborative task-tracking application with boards, filters and authentication.',
      },
      shop: {
        title: 'Online store',
        description:
          'Product catalogue, shopping cart and checkout flow with secure payment.',
      },
      analytics: {
        title: 'Analytics dashboard',
        description:
          'Real-time data visualisation with interactive charts and exports.',
      },
    },
  },
  experience: {
    title: 'Experience',
    subtitle: 'Professional experience, internships and education.',
    types: {
      work: 'Experience',
      internship: 'Internship',
      education: 'Education',
    },
    items: {
      fullstack: {
        period: '2024 — Present',
        role: 'Full Stack Developer',
        place: 'Company (to be completed)',
        description:
          'Developing frontend and backend features, designing REST APIs, code reviews and deployments.',
      },
      webdev: {
        period: '2023 — 2024',
        role: 'Web Developer',
        place: 'Company (to be completed)',
        description:
          'Building React interfaces, maintaining existing applications and optimising performance.',
      },
      internship: {
        period: '2023',
        role: 'Web Development Internship',
        place: 'Company (to be completed)',
        description:
          'Contributing to a client project: developing components and writing tests.',
      },
      education: {
        period: '2020 — 2023',
        role: 'Degree in Computer Science',
        place: 'School / University (to be completed)',
        description:
          'Studies in software development, databases and web architecture.',
      },
    },
  },
  contact: {
    title: 'Contact',
    subtitle: 'A project, an opportunity or a question? Write to me.',
    name: 'Name',
    namePlaceholder: 'Your name',
    email: 'Email',
    emailPlaceholder: 'you@example.com',
    subject: 'Subject',
    subjectPlaceholder: 'Message subject',
    message: 'Message',
    messagePlaceholder: 'Your message…',
    website: 'Website',
    send: 'Send message',
    sending: 'Sending…',
    downloadCv: 'Download my CV',
    errors: {
      name: 'Please enter your name (at least 2 characters).',
      email: 'Please enter a valid email address.',
      subject: 'Please enter a subject (at least 3 characters).',
      message: 'Your message must be at least 10 characters long.',
      fix: 'Please check the highlighted fields before sending.',
      failure:
        'Sending failed. You can also email me directly at {{email}}.',
    },
    status: {
      success: 'Thank you! Your message has been sent.',
    },
  },
  footer: {
    rights: '© {{year}} {{name}}. All rights reserved.',
  },
  theme: {
    toLight: 'Switch to light theme',
    toDark: 'Switch to dark theme',
  },
}
