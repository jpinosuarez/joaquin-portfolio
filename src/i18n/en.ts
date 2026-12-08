/**
 * English dictionary — the default locale (served at `/`).
 *
 * The `Dictionary` interface is the single typed shape shared with `de.ts`.
 * It lives here so German copy is asserted against the English source of truth.
 */
export interface Dictionary {
  meta: {
    siteName: string;
    defaultDescription: string;
    skipToContent: string;
  };
  nav: {
    services: string;
    projects: string;
    architecture: string;
    about: string;
    contact: string;
    ctaPrimary: string;
    menuOpen: string;
    menuClose: string;
    languageLabel: string;
  };
  footer: {
    tagline: string;
    navigationHeading: string;
    legalHeading: string;
    impressum: string;
    privacy: string;
    cookieSettings: string;
    rightsReserved: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    trustCardTitle: string;
    trustSignals: string[];
    trustStrip: string;
  };
  dualRouter: {
    heading: string;
    businessCard: {
      badge: string;
      title: string;
      description: string;
      highlights: string[];
      ctaLabel: string;
    };
    techCard: {
      badge: string;
      title: string;
      description: string;
      highlights: string[];
      ctaLabel: string;
    };
  };
  services: {
    header: { eyebrow: string; title: string; subtitle: string };
    packages: Array<{
      number: string;
      title: string;
      price: string;
      scope: string;
      deliverables: string[];
      timeline: string;
      exclusions: string;
    }>;
    process: { heading: string; steps: Array<{ title: string; description: string }> };
    faq: { heading: string; items: Array<{ question: string; answer: string }> };
  };
  projects: {
    header: { eyebrow: string; title: string; subtitle: string };
    filterLabels: { all: string; web_cro: string; tracking_dsgvo: string; data_analytics: string };
    viewCaseLabel: string;
    backToProjectsLabel: string;
    blockHeadings: {
      summary: string;
      context: string;
      architecture: string;
      artifacts: string;
      impact: string;
    };
  };
  architecture: {
    header: { eyebrow: string; title: string; subtitle: string };
    metrics: Array<{ value: string; label: string }>;
    sections: Array<{ title: string; body: string }>;
  };
  about: {
    header: { eyebrow: string; title: string; subtitle: string };
    storyParagraphs: string[];
    downloadCvLabel: string;
    downloadPortfolioLabel: string;
    spanishNote: string;
    experienceHeading: string;
    credentialsHeading: string;
  };
  contact: {
    header: { title: string; subtitle: string };
    formLabels: {
      intentLabel: string;
      intentOptions: string[];
      budgetLabel: string;
      budgetOptions: string[];
      nameLabel: string;
      emailLabel: string;
      messageLabel: string;
      privacyConsentLabel: string;
      submitLabel: string;
    };
    calCard: {
      heading: string;
      description: string;
      ctaLabel: string;
      directEmailLabel: string;
    };
  };
  consentBanner: {
    message: string;
    acceptLabel: string;
    declineLabel: string;
  };
  legal: {
    impressumTitle: string;
    impressumIntro: string;
    civilName: string;
    brandNote: string;
    privacyTitle: string;
    privacyIntro: string;
  };
}

export const en: Dictionary = {
  meta: {
    siteName: 'Joaquín Pino Suárez',
    defaultDescription:
      'Conversion-focused websites and privacy-friendly business analytics for freelancers, local businesses, and startups in Berlin.',
    skipToContent: 'Skip to main content',
  },
  nav: {
    services: 'Services',
    projects: 'Projects',
    architecture: 'Architecture',
    about: 'About',
    contact: 'Contact',
    ctaPrimary: 'Book a 20-min Call',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    languageLabel: 'Language',
  },
  footer: {
    tagline: 'Conversion-focused websites & business analytics in Berlin.',
    navigationHeading: 'Navigation',
    legalHeading: 'Legal',
    impressum: 'Legal Notice (Impressum)',
    privacy: 'Privacy Policy (Datenschutz)',
    cookieSettings: 'Privacy & Cookie Settings',
    rightsReserved: 'All rights reserved.',
  },
  hero: {
    eyebrow: 'BERLIN · WEB DESIGN & BUSINESS ANALYTICS',
    headline: 'Websites & Data that bring you clients — clear, fast, and built to convert.',
    subheadline:
      'I help freelancers, local businesses, and startups in Berlin turn visitors into bookings and leads—combining clean web design with clear, actionable business data.',
    ctaPrimary: 'Book a free 20-min call',
    ctaSecondary: 'Explore real projects',
    trustCardTitle: 'Why clients work with me',
    trustSignals: ['Fast & Mobile-First', 'Privacy-Friendly by Default', 'Berlin · EN / DE / ES'],
    trustStrip:
      'Based in Berlin (EN / DE / ES) · Fast & mobile-first · Privacy-friendly by default · 100 % code ownership',
  },
  dualRouter: {
    heading: 'How can I help you today?',
    businessCard: {
      badge: 'For your business',
      title: 'A website that turns visitors into clients',
      description:
        'For freelancers, local businesses, and startups that need a fast, credible website with a clear offer and transparent pricing.',
      highlights: [
        'Conversion-focused design and copy',
        'Core Web Vitals performance work',
        'Transparent, fixed-scope pricing',
      ],
      ctaLabel: 'See website services',
    },
    techCard: {
      badge: 'For tech & data teams',
      title: 'Analytics and engineering you can act on',
      description:
        'For tech and data hiring teams that want proof of production-grade front-end work and privacy-friendly analytics depth.',
      highlights: [
        'Privacy-friendly, EU-hosted analytics',
        'Dashboards that drive decisions',
        'Accessible, maintainable front-end code',
      ],
      ctaLabel: 'See the technical work',
    },
  },
  services: {
    header: {
      eyebrow: 'SERVICES',
      title: 'Clear scope, clear outcomes, transparent pricing',
      subtitle:
        'Pick the support you need right now—from a focused audit to a full conversion build and ongoing care. No agency overhead, no jargon.',
    },
    packages: [
      {
        number: '#1',
        title: 'Website UX, Speed & Analytics Check',
        price: 'From 590 € net',
        scope:
          'A fixed-scope audit of one existing website covering UX friction, Core Web Vitals, accessibility, and analytics readiness.',
        deliverables: [
          'Prioritised UX friction report with screenshots',
          'Core Web Vitals (LCP, INP, CLS) measurements and fixes',
          'Accessibility quick-scan (WCAG 2.1 AA) with a fix list',
          'Analytics readiness review (privacy-friendly setup)',
          'A 45-minute walkthrough call',
        ],
        timeline: 'Delivered within 5–7 business days',
        exclusions:
          'Does not include implementation work or formal legal advice; technical privacy measures are described, not legally certified.',
      },
      {
        number: '#2',
        title: 'Conversion Website Design + Analytics',
        price: 'From 1.900 € net',
        scope:
          'A fast, accessible, editorial-grade website built to convert, with analytics wired in from day one.',
        deliverables: [
          'Astro/Tailwind design and build (mobile-first)',
          'Clear offer and pricing structure',
          'Privacy-friendly analytics setup (opt-in)',
          'SEO foundations and structured metadata',
          'Deployment to Cloudflare Pages',
        ],
        timeline: 'Typically 2–4 weeks',
        exclusions:
          'Does not include long-form copywriting or formal legal advice; privacy implementation is documented, not legally certified.',
      },
      {
        number: '#3',
        title: 'Business Dashboards & Privacy-Friendly Analytics',
        price: 'From 1.200 € net',
        scope:
          'Turn traffic into decisions with a privacy-friendly measurement setup and a clear business dashboard.',
        deliverables: [
          'Event and funnel definition',
          'EU-hosted, cookieless-first analytics configuration',
          'Business dashboard (traffic, conversions, retention)',
          'Documentation of processors and data location',
          'A handover session for your team',
        ],
        timeline: 'Typically 1–2 weeks',
        exclusions:
          'Does not include a formal GDPR audit or legal review; documentation of technical measures only.',
      },
      {
        number: '#4',
        title: 'Monthly Website Care & Conversion Retainer',
        price: 'From 290 € net / month',
        scope:
          'Ongoing care to keep your site fast, secure, and improving—measured against clear conversion goals.',
        deliverables: [
          'Monthly performance and uptime checks',
          'Small UI and copy improvements',
          'Analytics review with actionable notes',
          'Dependency and security updates',
          'A short monthly summary',
        ],
        timeline: 'Ongoing, month-to-month',
        exclusions:
          'Does not include large feature builds or legal advice; larger work is quoted separately.',
      },
    ],
    process: {
      heading: 'A simple, predictable process',
      steps: [
        {
          title: 'Intro call',
          description: 'A free 20-minute call to understand your goals, audience, and constraints.',
        },
        {
          title: 'Clear proposal',
          description: 'A fixed scope, timeline, and price—no hidden costs or vague deliverables.',
        },
        {
          title: 'Design & build',
          description: 'Mobile-first design and build, with regular checkpoints and no surprises.',
        },
        {
          title: 'Launch & measure',
          description:
            'Deploy, set up privacy-friendly analytics, and confirm the numbers that matter.',
        },
        {
          title: 'Improve',
          description: 'Review results and iterate on the details that move bookings and leads.',
        },
      ],
    },
    faq: {
      heading: 'Frequently asked questions',
      items: [
        {
          question: 'Do you provide legally compliant privacy or a GDPR audit?',
          answer:
            'No. I implement and document privacy-friendly technical measures (for example EU-hosted, cookieless-first analytics), but I do not provide formal legal advice or a GDPR audit. Please have legal questions reviewed by a lawyer—this is not legal advice (keine Rechtsberatung).',
        },
        {
          question: 'How fast will my website be?',
          answer:
            'Speed is a core goal, not an afterthought. I measure Core Web Vitals before and after and target fast, mobile-first performance, with self-hosted fonts and minimal JavaScript.',
        },
        {
          question: 'Do you work with existing websites?',
          answer:
            'Yes. Many projects start with an audit of your current site (package #1), followed by targeted fixes or a focused rebuild depending on what will move your numbers.',
        },
        {
          question: 'Which languages do you work in?',
          answer:
            'I work in English, German, and Spanish. Your site can be bilingual (EN/DE) with careful copy in each language.',
        },
      ],
    },
  },
  projects: {
    header: {
      eyebrow: 'PROJECTS',
      title: 'Real projects, real outcomes',
      subtitle:
        'A selection of work across conversion web design, privacy-friendly tracking, and business analytics—described honestly, without inflated claims.',
    },
    filterLabels: {
      all: 'All',
      web_cro: 'Web / CRO',
      tracking_dsgvo: 'Tracking (privacy)',
      data_analytics: 'Data & Analytics',
    },
    viewCaseLabel: 'View case study',
    backToProjectsLabel: 'Back to all projects',
    blockHeadings: {
      summary: 'Executive Summary',
      context: 'Business Context & Stakes',
      architecture: 'Architecture & Key Trade-offs',
      artifacts: 'Verifiable Artifacts',
      impact: 'Impact & Actionable Next Steps',
    },
  },
  architecture: {
    header: {
      eyebrow: 'ARCHITECTURE',
      title: 'The engineering behind this site',
      subtitle:
        'This website is its own case study: static-first, accessible, and privacy-friendly by default. Here is how it is built and measured.',
    },
    metrics: [
      { value: '0 KB', label: 'Core JavaScript' },
      { value: '100 %', label: 'Self-Hosted Fonts' },
      { value: 'EU / Frankfurt', label: 'Analytics Data Location' },
    ],
    sections: [
      {
        title: 'Static-first performance',
        body: 'Built with Astro as a static site and deployed to Cloudflare Pages, so pages ship as pre-rendered HTML with no client-side data fetching and no framework runtime in the core.',
      },
      {
        title: 'Self-hosted fonts',
        body: 'All fonts are self-hosted and served from the same origin—no requests to third-party font or CDN hosts—keeping privacy intact and load times fast.',
      },
      {
        title: 'Privacy-friendly analytics',
        body: 'Analytics is opt-in and EU-hosted (PostHog Cloud EU, Frankfurt am Main). Nothing loads and no cookies are set until you explicitly accept.',
      },
      {
        title: 'Accessibility by design',
        body: 'Semantic landmarks, visible focus states, 44×44 px touch targets, and reduced-motion support are built in—targeting WCAG 2.1 AA, with AAA where a compliant token exists.',
      },
    ],
  },
  about: {
    header: {
      eyebrow: 'ABOUT',
      title: 'Hi, I’m Joaquín Pino Suárez',
      subtitle:
        'A Berlin-based designer and engineer combining conversion web design with privacy-friendly business analytics.',
    },
    storyParagraphs: [
      'I’m a Berlin-based freelancer working at the intersection of web design and business analytics. I build fast, accessible websites that turn visitors into bookings and leads—and I make the results measurable.',
      'My background spans Astro and Tailwind front-end work, Cloudflare edge hosting, TypeScript tooling, and BI reporting. That means the site and the numbers behind it are designed together, not bolted on later.',
      'I work in plain language, with clear scope and transparent pricing. No agency overhead, no jargon walls, and no fear-based urgency—just a clear plan to help your business grow.',
    ],
    downloadCvLabel: 'Download Tech CV (PDF)',
    downloadPortfolioLabel: 'Download 3-Min Portfolio (PDF)',
    spanishNote:
      '¿Hablas español? I also work with Spanish-speaking founders in Berlin and with DACH–LATAM companies that want a bilingual, privacy-friendly presence. Happy to chat in Spanish.',
    experienceHeading: 'Experience',
    credentialsHeading: 'Credentials',
  },
  contact: {
    header: {
      title: 'Let’s talk about your project',
      subtitle:
        'Tell me a little about your goal and budget. A short 20-minute call is often the fastest way to see if we are a good fit.',
    },
    formLabels: {
      intentLabel: 'What do you need?',
      intentOptions: [
        'Website UX, Speed & Analytics Check',
        'Conversion Website Design + Analytics',
        'Business Dashboards & Privacy-Friendly Analytics',
        'Monthly Website Care & Conversion Retainer',
      ],
      budgetLabel: 'Budget range',
      budgetOptions: [
        '< 1.500 €',
        '1.500 – 3.500 €',
        '3.500 €+',
        'Not applicable (Hiring / Advisory)',
      ],
      nameLabel: 'Your name',
      emailLabel: 'Email address',
      messageLabel: 'About your project',
      privacyConsentLabel:
        'I agree that my details may be used to respond to my request. No analytics or cookies are set before I opt in to them.',
      submitLabel: 'Send message',
    },
    calCard: {
      heading: 'Prefer to book directly?',
      description:
        'You can schedule a free 20-minute call. The booking link opens an external service and does not load any third-party cookies before you click it.',
      ctaLabel: 'Open booking calendar',
      directEmailLabel: 'Or email me directly',
    },
  },
  consentBanner: {
    message:
      'This site uses privacy-friendly analytics (PostHog Cloud EU, Frankfurt am Main). We store no IP addresses and set zero cookies by default—analytics only runs if you accept.',
    acceptLabel: 'Accept Analytics',
    declineLabel: 'Decline',
  },
  legal: {
    impressumTitle: 'Legal Notice (Impressum)',
    impressumIntro: 'Information pursuant to § 5 DDG (Digitale-Dienste-Gesetz)',
    civilName: 'Dante Joaquín Pino Suárez',
    brandNote: 'Public brand appearance: Joaquín Pino Suárez',
    privacyTitle: 'Privacy Policy (Datenschutz)',
    privacyIntro: 'Data processing overview pursuant to Art. 13 GDPR (DSGVO) and § 25 TDDDG',
  },
};
