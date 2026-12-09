/**
 * English dictionary — the default locale (served at `/`).
 *
 * The `Dictionary` interface is the single typed shape shared with `de.ts`.
 * It lives here so German copy is asserted against the English source of truth.
 */

/**
 * A single card in the Home page "Featured Work" grid.
 * `routeKey` is a deliberate subset of the canonical `RouteKey` union in
 * `@i18n/routes` (featured work only links to Projects or Architecture).
 */
export interface HomeFeaturedCard {
  id: string;
  badge: string;
  title: string;
  audienceTag: string;
  summary: string;
  metrics: string[];
  stack: string[];
  ctaLabel: string;
  routeKey: 'projects' | 'architecture';
}

/**
 * One numbered step in the Home page "How We Work Together" process.
 */
export interface HomeProcessStep {
  number: '01' | '02' | '03';
  title: string;
  description: string;
}

/**
 * One grouped row in the Home page "Production Stack" matrix.
 */
export interface HomeStackGroup {
  category: string;
  items: string[];
}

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
  home: {
    featuredHeading: string;
    featuredSubtitle: string;
    featuredViewAllLabel: string;
    featuredCards: HomeFeaturedCard[];
    processHeading: string;
    processSubtitle: string;
    processSteps: HomeProcessStep[];
    stackHeading: string;
    stackGroups: HomeStackGroup[];
    architectureTeaserEyebrow: string;
    architectureTeaserTitle: string;
    architectureTeaserBody: string;
    architectureTeaserCta: string;
    closingEyebrow: string;
    closingHeadline: string;
    closingSubheadline: string;
    closingPrimaryCta: string;
    closingSecondaryCta: string;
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
    decisionsHeading: string;
    sections: Array<{ title: string; body: string; tags: string[] }>;
    telemetry: {
      heading: string;
      intro: string;
      legalNote: string;
      rows: Array<{ label: string; value: string }>;
    };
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
      'Conversion-focused websites, privacy-friendly tracking, and business analytics — based in Berlin, working across DACH & EU.',
    skipToContent: 'Skip to main content',
  },
  nav: {
    services: 'Services',
    projects: 'Projects',
    architecture: 'Architecture',
    about: 'About',
    contact: 'Contact',
    ctaPrimary: 'Start a project',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    languageLabel: 'Language',
  },
  footer: {
    tagline:
      'Conversion-focused websites & business analytics — based in Berlin, working across DACH & EU.',
    navigationHeading: 'Navigation',
    legalHeading: 'Legal',
    impressum: 'Legal Notice (Impressum)',
    privacy: 'Privacy Policy (Datenschutz)',
    cookieSettings: 'Privacy & Cookie Settings',
    rightsReserved: 'All rights reserved.',
  },
  hero: {
    eyebrow: 'WEB DESIGN & BUSINESS ANALYTICS',
    headline: 'Websites & Data that bring you clients — clear, fast, and built to convert.',
    subheadline:
      'I help founders, independent businesses, and digital teams turn visitors into bookings and leads—combining clean web design with clear, actionable business data.',
    ctaPrimary: 'Start a project',
    ctaSecondary: 'Explore real projects',
    trustCardTitle: 'Why clients work with me',
    trustSignals: [
      'Fast & Mobile-First',
      'Privacy-Friendly by Default',
      'Based in Berlin · EN / DE / ES',
    ],
    trustStrip:
      'Based in Berlin · Remote across DACH & EU (EN / DE / ES) · Fast & mobile-first · 100 % code ownership',
  },
  home: {
    featuredHeading: 'Featured Work',
    featuredSubtitle:
      'Real outcomes across conversion web design, privacy-friendly analytics, and business intelligence.',
    featuredViewAllLabel: 'View all projects',
    featuredCards: [
      {
        id: 'solana-del-mar',
        badge: 'Web / CRO',
        title: 'Solana del Mar — conversion site & booking router',
        audienceTag: 'For solo founders & local businesses',
        summary:
          'A bilingual Astro 7 conversion site with an anti-drop-off booking router for a Berlin nail artist across two studios in Charlottenburg and Prenzlauer Berg.',
        metrics: ['2 studios', 'EN / DE', '0 KB core JS'],
        stack: ['Astro 7', 'TypeScript', 'Tailwind CSS v4', 'Cloudflare Pages'],
        ctaLabel: 'View case study',
        routeKey: 'projects',
      },
      {
        id: 'glow-studio-bi',
        badge: 'Data & Analytics',
        title: 'Glow Studio BI — retention analytics pipeline',
        audienceTag: 'For growing companies & data teams',
        summary:
          'An end-to-end Power BI & retention analytics pipeline that turns raw booking and POS exports into client cohort and rebooking KPIs.',
        metrics: ['Cohort model', 'Power BI dashboard', 'SQL pipeline'],
        stack: ['Power BI', 'dbt', 'Python', 'SQL'],
        ctaLabel: 'View case study',
        routeKey: 'projects',
      },
      {
        id: 'project-0-architecture',
        badge: 'Open Benchmark',
        title: 'Project 0 — live architecture',
        audienceTag: 'For founders & technical teams',
        summary:
          'This site itself, engineered as a verifiable benchmark: 0 KB core JavaScript, self-hosted fonts, and § 25 TDDDG opt-in telemetry with PostHog Cloud EU.',
        metrics: ['0 KB core JS', '100 % self-hosted fonts', 'EU / Frankfurt'],
        stack: ['Astro 7', 'Cloudflare Pages', 'PostHog Cloud EU', '§ 25 TDDDG'],
        ctaLabel: 'Inspect live architecture',
        routeKey: 'architecture',
      },
    ],
    processHeading: 'How We Work Together',
    processSubtitle: 'Clear scope, fixed milestones, and measurable outcomes—without agency bloat.',
    processSteps: [
      {
        number: '01',
        title: 'Discovery & Measurement Plan',
        description:
          'A short call to understand your goals, audience, and current numbers—then a clear measurement plan so success is visible from day one.',
      },
      {
        number: '02',
        title: 'Fast Iterative Build',
        description:
          'Mobile-first design and build in focused sprints, with regular checkpoints so you see progress and there are no surprises at the end.',
      },
      {
        number: '03',
        title: 'Launch, QA & 30-Day Review',
        description:
          'Deploy, run quality checks for performance and accessibility, and review the first 30 days of real data together.',
      },
    ],
    stackHeading: 'Production Stack',
    stackGroups: [
      {
        category: 'Web & Performance',
        items: ['Astro 7', 'TypeScript', 'Tailwind CSS v4', 'Cloudflare Edge'],
      },
      {
        category: 'Privacy-Friendly Tracking',
        items: ['PostHog Cloud EU', 'GTM Server-Side', 'Consent Mode v2', '§ 25 TDDDG'],
      },
      {
        category: 'Data & Business Analytics',
        items: ['SQL (BigQuery / Postgres)', 'dbt', 'Python', 'Power BI / Looker Studio'],
      },
    ],
    architectureTeaserEyebrow: 'PROJECT 0 · OPEN BENCHMARK',
    architectureTeaserTitle: 'Built like a production data product, not a black box.',
    architectureTeaserBody:
      'Every architectural decision on this site—from zero-cookie defaults to WCAG 2.1 AA contrast—is documented and verifiable.',
    architectureTeaserCta: 'Inspect live architecture',
    closingEyebrow: 'READY TO START?',
    closingHeadline: 'Let’s turn your website and data into a reliable growth engine.',
    closingSubheadline:
      'Answer 5 quick questions about your website or analytics goals—I will review your setup beforehand and follow up within 1 business day.',
    closingPrimaryCta: 'Start a project',
    closingSecondaryCta: 'Learn more about my background',
  },
  dualRouter: {
    heading: 'How can I help you today?',
    businessCard: {
      badge: 'WEBSITES & CONVERSION',
      title: 'Need a fast website that turns visitors into clients?',
      description:
        'For independent studios, local businesses, and growing companies that want a fast, credible website with a clear offer—built to turn visits into bookings and leads.',
      highlights: [
        'Conversion-focused design and copy',
        'Fast, mobile-first performance (Core Web Vitals)',
        'Bilingual websites (EN / DE)',
      ],
      ctaLabel: 'Explore web packages',
    },
    techCard: {
      badge: 'TRACKING & ANALYTICS',
      title: 'Want reliable numbers on what actually drives revenue?',
      description:
        'Privacy-friendly, EU-hosted tracking and clear Power BI / Looker Studio dashboards that turn traffic and customer data into decisions.',
      highlights: [
        'Privacy-friendly, EU-hosted tracking',
        'Power BI / Looker Studio dashboards',
        'Tracking & analytics audits',
      ],
      ctaLabel: 'See analytics services',
    },
  },
  services: {
    header: {
      eyebrow: 'SERVICES',
      title: 'Clear scope, clear outcomes, transparent pricing',
      subtitle:
        'Designed for founders, independent businesses, and growing teams across DACH and the EU. Every project includes full code ownership, fast performance, and clean privacy-friendly setup.',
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
          title: 'Quick Project Brief & Assessment Call',
          description:
            'Complete the 2-minute interactive project brief so I can review your current website and goals beforehand, followed by a focused 20-minute video call to walk through initial findings and next steps.',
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
    decisionsHeading: 'Architectural decisions & stack guardrails',
    sections: [
      {
        title: 'Static-first performance',
        body: 'Built with Astro as a static site and deployed to Cloudflare Pages, so pages ship as pre-rendered HTML with no client-side data fetching and no framework runtime in the core.',
        tags: ['Astro static', 'Cloudflare Pages', '0 KB core JS'],
      },
      {
        title: 'Self-hosted fonts',
        body: 'All fonts are self-hosted and served from the same origin—no requests to third-party font or CDN hosts—keeping privacy intact and load times fast.',
        tags: ['Fontsource', 'No Google Fonts', 'Same-origin'],
      },
      {
        title: 'Privacy-friendly analytics',
        body: 'Analytics is opt-in and EU-hosted (PostHog Cloud EU, Frankfurt am Main). Nothing loads and no cookies are set until you explicitly accept.',
        tags: ['PostHog Cloud EU', 'Opt-in', '§ 25 TDDDG'],
      },
      {
        title: 'Accessibility by design',
        body: 'Semantic landmarks, visible focus states, 44×44 px touch targets, and reduced-motion support are built in—targeting WCAG 2.1 AA, with AAA where a compliant token exists.',
        tags: ['WCAG 2.1 AA', 'BFSG', '44 px targets'],
      },
    ],
    telemetry: {
      heading: 'Privacy-by-design telemetry (§ 25 TDDDG)',
      intro:
        'This site runs no analytics, no cookies, and no third-party requests before you actively opt in. When you do, only EU-hosted PostHog Cloud (Frankfurt am Main) receives pseudonymous events. Technical measures are documented here; they are not legal certification or legal advice.',
      legalNote:
        'Documented technical implementation only — not legal advice (keine Rechtsberatung). Review your specific setup with a qualified lawyer.',
      rows: [
        {
          label: 'Analytics provider',
          value: 'PostHog Cloud EU (Frankfurt am Main)',
        },
        {
          label: 'Legal basis for access',
          value: '§ 25 TDDDG (opt-in consent)',
        },
        {
          label: 'Data processed',
          value: 'Pseudonymous events; no IP storage',
        },
        {
          label: 'Tracked events',
          value: 'Explicit custom events only (zero PII, autocapture disabled)',
        },
        {
          label: 'Cookies before opt-in',
          value: '0',
        },
        {
          label: 'Retention',
          value: 'Configurable; minimum necessary',
        },
      ],
    },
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
        'Advisory, collaboration, or custom inquiry',
      ],
      budgetLabel: 'Budget range',
      budgetOptions: [
        '< 1.500 €',
        '1.500 – 3.500 €',
        '3.500 €+',
        'Not applicable (Advisory / Collaboration)',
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
