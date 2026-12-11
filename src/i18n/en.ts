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

/**
 * One single-click option in Step 01 (`problem`) of the project-brief wizard.
 * `keyLabel` is the visible keyboard shortcut shown on the card.
 */
export interface WizardProblemOption {
  id: 'low_inquiries' | 'no_website' | 'broken_analytics' | 'second_opinion';
  keyLabel: 'A' | 'B' | 'C' | 'D';
  title: string;
  description: string;
}

/**
 * One single-click option in Step 02 (`intent`) of the project-brief wizard.
 * The `id` doubles as the contextual `?intent=` query contract used by the
 * Services page package CTAs.
 */
export interface WizardIntentOption {
  id: 'web_design' | 'audit' | 'tracking_analytics' | 'retainer_advisory';
  keyLabel: 'A' | 'B' | 'C' | 'D';
  title: string;
  description?: string;
}

/**
 * One single-click option in Step 03 (`timeline`) of the project-brief wizard.
 */
export interface WizardTimelineOption {
  id: 'asap_2_4w' | '1_3_months' | 'flexible';
  keyLabel: 'A' | 'B' | 'C';
  title: string;
}

/**
 * One single-click option in Step 04 (`budget`) of the project-brief wizard.
 * The step is skipped automatically for the `audit` and `retainer_advisory`
 * intents.
 */
export interface WizardBudgetOption {
  id: 'under_1500' | '1500_3500' | 'over_3500' | 'unsure_scope';
  keyLabel: 'A' | 'B' | 'C' | 'D';
  title: string;
}

/**
 * Inline validation messages for Step 05 (`contact`) of the wizard.
 */
export interface WizardValidationErrors {
  nameRequired: string;
  emailInvalid: string;
  urlInvalid: string;
  consentRequired: string;
  submitError: string;
}

/**
 * Post-submission confirmation screen of the wizard.
 */
export interface WizardConfirmation {
  eyebrow: string;
  heading: string;
  body: string;
  summaryHeading: string;
  calCtaLabel: string;
  calPrivacyNote: string;
  resetLabel: string;
  simulatedNotice: string;
}

/**
 * Full copy set for the 5-step native React project-brief wizard
 * (`ProjectBriefWizard.tsx`, hydrated with `client:visible`).
 */
export interface ContactWizard {
  stepLabel: string;
  ofLabel: string;
  backLabel: string;
  continueLabel: string;
  optionalLabel: string;
  keyboardHint: string;
  preselectedBanner: string;
  steps: {
    problem: {
      heading: string;
      subtitle: string;
      options: WizardProblemOption[];
    };
    intent: {
      heading: string;
      subtitle: string;
      urlLabel: string;
      urlPlaceholder: string;
      options: WizardIntentOption[];
    };
    timeline: {
      heading: string;
      subtitle: string;
      options: WizardTimelineOption[];
    };
    budget: {
      heading: string;
      subtitle: string;
      options: WizardBudgetOption[];
    };
    contact: {
      heading: string;
      subheading: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      messageCounterLabel: string;
      privacyConsentLabel: string;
      privacyConsentLinkLabel: string;
      submitLabel: string;
      submittingLabel: string;
      turnstilePendingLabel: string;
      validationErrors: WizardValidationErrors;
      confirmation: WizardConfirmation;
    };
  };
}

/**
 * Copy set for the interactive Data Lab conversion & revenue lift simulator
 * (`DataLabCalculator.tsx`, hydrated with `client:visible` on `/architecture`
 * and `/de/architektur`).
 *
 * `leadsDeltaTemplate`, `monthlyLiftTemplate`, `annualLiftTemplate`, and
 * `chart.ariaLabelTemplate` carry `{token}` placeholders that the island fills
 * with locale-formatted numbers, so translators keep control of spacing and
 * units (for example `{value} € / mo` versus `{value} € / Monat`).
 */
export interface DataLabCopy {
  eyebrow: string;
  heading: string;
  subtitle: string;
  controls: {
    monthlyVisitorsLabel: string;
    monthlyVisitorsUnit: string;
    baselineRateLabel: string;
    baselineRateUnit: string;
    targetRateLabel: string;
    targetRateUnit: string;
    avgDealValueLabel: string;
    avgDealValueUnit: string;
  };
  presets: {
    groupLabel: string;
    localStudio: string;
    b2bConsultancy: string;
    ecommerceSaaS: string;
    resetLabel: string;
  };
  outputs: {
    currentLeadsLabel: string;
    projectedLeadsLabel: string;
    leadsUnit: string;
    leadsDeltaTemplate: string;
    monthlyLiftLabel: string;
    monthlyLiftTemplate: string;
    annualLiftLabel: string;
    annualLiftTemplate: string;
  };
  chart: {
    ariaLabelTemplate: string;
    baselineLegend: string;
    projectedLegend: string;
    verticalLabel: string;
  };
  disclaimer: string;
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
    filterGroupLabel: string;
    resultCountSingular: string;
    resultCountPlural: string;
    emptyTitle: string;
    emptyBody: string;
    emptyResetLabel: string;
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
    dataLab: DataLabCopy;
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
    wizard: ContactWizard;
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
    privacyLinkLabel: string;
    ariaLabel: string;
  };
  legal: {
    impressumTitle: string;
    impressumIntro: string;
    civilName: string;
    brandNote: string;
    privacyTitle: string;
    privacyIntro: string;
    impressum: {
      contactHeading: string;
      addressLabel: string;
      addressValue: string;
      phoneLabel: string;
      phoneValue: string;
      emailLabel: string;
      taxHeading: string;
      taxVatId: string;
      taxKleinunternehmer: string;
    };
    privacy: {
      sections: Array<{ heading: string; paragraphs: string[] }>;
      consentHeading: string;
      consentBody: string;
      rightsHeading: string;
      rightsIntro: string;
      rightsItems: string[];
      authorityNote: string;
    };
  };
}

export const en: Dictionary = {
  meta: {
    siteName: 'Joaquín Pino Suárez',
    defaultDescription:
      'Websites built to bring inquiries and bookings, privacy-friendly tracking, and clear business dashboards — based in Berlin, working across DACH & EU.',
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
      'Websites built to bring inquiries & clear business dashboards — based in Berlin, working across DACH & EU.',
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
      'Real outcomes: websites built to bring inquiries, privacy-friendly analytics, and clear business dashboards.',
    featuredViewAllLabel: 'View all projects',
    featuredCards: [
      {
        id: 'solana-del-mar',
        badge: 'Websites & Booking',
        title: 'Solana del Mar — guided two-studio booking flow',
        audienceTag: 'For solo founders & local businesses',
        summary:
          'A bilingual booking flow that guides clients of a Berlin nail artist to the right studio — two locations, one clear path to book, without drop-offs.',
        metrics: ['2 studios', 'EN / DE', 'Loads almost instantly on mobile'],
        stack: ['Astro 7', 'TypeScript', 'Tailwind CSS v4', 'Cloudflare Pages'],
        ctaLabel: 'View case study',
        routeKey: 'projects',
      },
      {
        id: 'glow-studio-bi',
        badge: 'Data & Analytics',
        title: 'Glow Studio — profitability, repeat-client & pricing system',
        audienceTag: 'For growing companies & data teams',
        summary:
          'Turned 36 months of raw booking records into clear profit, repeat-client, and pricing dashboards — and ran the studio through a profitable exit.',
        metrics: ['51.7% net margin', '86.5% returning clients', '−59.2% no-shows'],
        stack: ['Power BI (DAX)', 'Power Query (M)', 'Excel'],
        ctaLabel: 'View case study',
        routeKey: 'projects',
      },
      {
        id: 'project-0-architecture',
        badge: 'Open Benchmark',
        title: 'Project 0 — live architecture',
        audienceTag: 'For founders & technical teams',
        summary:
          'This site itself, built as a verifiable case study: it loads almost instantly on mobile, uses fonts from its own server, and runs privacy-friendly analytics only after you opt in.',
        metrics: ['Loads almost instantly', '100 % self-hosted fonts', 'EU / Frankfurt'],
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
        title: 'Understand your goals & numbers',
        description:
          'A short call to understand your goals, audience, and current numbers—then a clear measurement plan so success is visible from day one.',
      },
      {
        number: '02',
        title: 'Design & build, mobile-first',
        description:
          'Mobile-first design and build in focused sprints, with regular checkpoints so you see progress and there are no surprises at the end.',
      },
      {
        number: '03',
        title: 'Launch, test & review the first 30 days',
        description:
          'Deploy, run quality checks for performance and accessibility, and review the first 30 days of real data together.',
      },
    ],
    stackHeading: 'Tools & Technology',
    stackGroups: [
      {
        category: 'Web & Performance',
        items: ['Astro 7', 'TypeScript', 'Tailwind CSS v4', 'Cloudflare'],
      },
      {
        category: 'Privacy-Friendly Tracking',
        items: ['PostHog Cloud EU', '§ 25 TDDDG'],
      },
      {
        category: 'Data & Business Analytics',
        items: ['Power BI', 'Power Query (M)', 'Excel'],
      },
    ],
    architectureTeaserEyebrow: 'PROJECT 0 · OPEN BENCHMARK',
    architectureTeaserTitle: 'Built to be verifiable — not a black box.',
    architectureTeaserBody:
      'Every design and engineering choice on this site — from the no-cookie default to accessible contrast — is documented and verifiable.',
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
      badge: 'WEBSITES & BOOKINGS',
      title: 'Need a fast website that turns visitors into clients?',
      description:
        'For independent studios, local businesses, and growing companies that want a fast, credible website with a clear offer—built to turn visits into bookings and leads.',
      highlights: [
        'Built to bring inquiries & bookings',
        'Fast mobile loading speed',
        'Bilingual websites (EN / DE)',
      ],
      ctaLabel: 'Explore web packages',
    },
    techCard: {
      badge: 'TRACKING & ANALYTICS',
      title: 'Want reliable numbers on what actually drives revenue?',
      description:
        'Privacy-friendly, EU-hosted tracking and clear business dashboards (Power BI / Looker Studio) that turn traffic and customer data into decisions.',
      highlights: [
        'Privacy-friendly, EU-hosted tracking',
        'Clear business dashboards (Power BI / Looker Studio)',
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
        title: 'Website Speed, Usability & Analytics Check',
        price: 'From 590 € net',
        scope:
          'A fixed-scope audit of one existing website covering mobile loading speed, usability, accessibility, and analytics readiness.',
        deliverables: [
          'Prioritised usability report with screenshots',
          'Mobile loading speed measurements (Core Web Vitals) and prioritized fixes',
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
        title: 'Website Design + Analytics (Built to Bring Inquiries)',
        price: 'From 1.900 € net',
        scope:
          'A fast, accessible website designed to bring inquiries and bookings, with analytics set up from day one.',
        deliverables: [
          'Astro/Tailwind design and build (mobile-first)',
          'Clear offer and pricing structure',
          'Privacy-friendly analytics setup (opt-in)',
          'SEO foundations (search visibility) and structured metadata',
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
          'Clear definition of the actions and steps to measure',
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
        title: 'Monthly Website Care & Improvement Retainer',
        price: 'From 290 € net / month',
        scope:
          'Ongoing care to keep your site fast, secure, and improving — measured against clear goals for bookings and inquiries.',
        deliverables: [
          'Monthly performance and uptime checks',
          'Checking contact forms, booking links, and tracking after updates',
          'Monthly usability and search improvements',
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
            'Speed is a core goal, not an afterthought. I measure mobile loading speed (Core Web Vitals) before and after and target fast, mobile-first performance, with self-hosted fonts and minimal JavaScript.',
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
        'A selection of work across websites built to bring inquiries, privacy-friendly tracking, and clear business dashboards — described honestly, without inflated claims.',
    },
    filterLabels: {
      all: 'All',
      web_cro: 'Websites & Booking',
      tracking_dsgvo: 'Privacy & Tracking',
      data_analytics: 'Business Data & BI',
    },
    filterGroupLabel: 'Filter case studies by specialty',
    resultCountSingular: '{count} project',
    resultCountPlural: '{count} projects',
    emptyTitle: 'No case study in this specialty yet',
    emptyBody:
      'This focus area is in the works. Meanwhile, inspect the live Project 0 architecture or show all projects.',
    emptyResetLabel: 'Show all projects',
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
      title: 'How this website works — built for speed and privacy',
      subtitle:
        'This website is its own open case study: fast, accessible, and privacy-friendly by default. Here is how it is built and measured.',
    },
    metrics: [
      { value: '0 KB', label: 'Client-side JavaScript (core pages)' },
      { value: '100 %', label: 'Self-Hosted Fonts' },
      { value: 'EU / Frankfurt', label: 'Analytics Data Location' },
    ],
    decisionsHeading: 'Architectural decisions & stack guardrails',
    sections: [
      {
        title: 'Loads almost instantly on mobile',
        body: 'Built with Astro as a static site and deployed to Cloudflare Pages, so pages ship as pre-rendered HTML with no client-side data fetching and no framework runtime in the core.',
        tags: ['Astro static', 'Cloudflare Pages', '0 KB core JS'],
      },
      {
        title: 'Fonts served from our own server',
        body: 'All fonts are self-hosted and served from the same origin—no requests to third-party font or CDN hosts—keeping privacy intact and load times fast.',
        tags: ['Fontsource', 'No Google Fonts', 'Same-origin'],
      },
      {
        title: 'Analytics only after you opt in',
        body: 'Analytics is opt-in and EU-hosted (PostHog Cloud EU, Frankfurt am Main). Nothing loads and no cookies are set until you explicitly accept.',
        tags: ['PostHog Cloud EU', 'Opt-in', '§ 25 TDDDG'],
      },
      {
        title: 'Accessible to everyone',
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
    dataLab: {
      eyebrow: 'DATA LAB',
      heading: 'What could better conversion mean for your revenue?',
      subtitle:
        'Move the sliders to model your own website. This simple estimate shows how a higher inquiry and booking rate changes your monthly inquiries and revenue — no data upload required.',
      controls: {
        monthlyVisitorsLabel: 'Monthly qualified visitors',
        monthlyVisitorsUnit: 'visitors / mo',
        baselineRateLabel: 'Current inquiry / booking rate',
        baselineRateUnit: '%',
        targetRateLabel: 'Target inquiry / booking rate',
        targetRateUnit: '%',
        avgDealValueLabel: 'Average client / order value',
        avgDealValueUnit: ' €',
      },
      presets: {
        groupLabel: 'Try a realistic scenario',
        localStudio: 'Local Studio / Service',
        b2bConsultancy: 'B2B Consultancy',
        ecommerceSaaS: 'E-Commerce / SaaS',
        resetLabel: 'Reset',
      },
      outputs: {
        currentLeadsLabel: 'Current inquiries',
        projectedLeadsLabel: 'Projected inquiries',
        leadsUnit: 'inquiries / mo',
        leadsDeltaTemplate: '{delta} / mo',
        monthlyLiftLabel: 'Estimated monthly revenue lift',
        monthlyLiftTemplate: '{value} € / mo',
        annualLiftLabel: '12-month impact',
        annualLiftTemplate: '{value} € / yr',
      },
      chart: {
        ariaLabelTemplate:
          'Bar chart: {current} current monthly inquiries versus {projected} projected monthly inquiries after optimization.',
        baselineLegend: 'Current baseline',
        projectedLegend: 'Projected scenario',
        verticalLabel: 'Monthly inquiries',
      },
      disclaimer:
        'Illustrative model only — actual results depend on your market, offer, and traffic quality. This is not a guarantee or a forecast.',
    },
  },
  about: {
    header: {
      eyebrow: 'ABOUT',
      title: 'Hi, I’m Joaquín Pino Suárez',
      subtitle:
        'A Berlin-based designer and engineer combining websites built to bring inquiries with privacy-friendly business analytics.',
    },
    storyParagraphs: [
      'I’m a Berlin-based freelancer working at the intersection of web design and business analytics. I build fast, accessible websites that turn visitors into bookings and leads—and I make the results measurable.',
      'My background spans Astro and Tailwind front-end work, Cloudflare hosting, TypeScript tooling, and clear business dashboards — for example building our profit, pricing, and repeat-client tracking from scratch. That means the site and the numbers behind it are designed together, not bolted on later.',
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
        'Website Speed, Usability & Analytics Check',
        'Website Design + Analytics (Built to Bring Inquiries)',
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
    wizard: {
      stepLabel: 'Step',
      ofLabel: 'of',
      backLabel: 'Back',
      continueLabel: 'Continue',
      optionalLabel: 'Optional',
      keyboardHint: 'Press 1–4 to select',
      preselectedBanner:
        'Pre-selected from Services — click Continue or choose another option below',
      steps: {
        problem: {
          heading: 'What’s the main challenge right now?',
          subtitle: 'Pick the closest match — you can add details in the last step.',
          options: [
            {
              id: 'low_inquiries',
              keyLabel: 'A',
              title: 'My website looks outdated or doesn’t bring inquiries',
              description: 'Visitors land, look around, and leave without booking or writing.',
            },
            {
              id: 'no_website',
              keyLabel: 'B',
              title: 'I don’t have a website yet and want to launch properly',
              description:
                'A solid foundation built to bring inquiries, instead of a placeholder workaround.',
            },
            {
              id: 'broken_analytics',
              keyLabel: 'C',
              title: 'My analytics are broken, unclear, or not privacy-compliant',
              description:
                'Inconsistent numbers, untrustworthy data, or a setup that isn’t privacy-ready.',
            },
            {
              id: 'second_opinion',
              keyLabel: 'D',
              title: 'I want a second opinion before investing in redesign or ads',
              description:
                'An independent read on your website, booking flow, or tracking before you spend.',
            },
          ],
        },
        intent: {
          heading: 'Which service fits your goal?',
          subtitle: 'Choose one — you can add details in the last step.',
          urlLabel: 'Current website URL (optional — helps me review before we talk)',
          urlPlaceholder: 'https://your-website.com',
          options: [
            {
              id: 'web_design',
              keyLabel: 'A',
              title: 'New website or redesign built to bring inquiries',
            },
            {
              id: 'audit',
              keyLabel: 'B',
              title: 'Website Speed, Usability & Analytics Check (from 590 € net)',
            },
            {
              id: 'tracking_analytics',
              keyLabel: 'C',
              title: 'Privacy-friendly tracking & clear business dashboards',
            },
            {
              id: 'retainer_advisory',
              keyLabel: 'D',
              title: 'Ongoing care, advisory, or custom inquiry',
            },
          ],
        },
        timeline: {
          heading: 'When would you like to start?',
          subtitle: 'A rough timeline is all I need.',
          options: [
            {
              id: 'asap_2_4w',
              keyLabel: 'A',
              title: 'As soon as possible (2–4 weeks)',
            },
            {
              id: '1_3_months',
              keyLabel: 'B',
              title: 'Within 1–3 months',
            },
            {
              id: 'flexible',
              keyLabel: 'C',
              title: 'Flexible / Just exploring options',
            },
          ],
        },
        budget: {
          heading: 'What budget do you have in mind?',
          subtitle: 'It helps me scope the right proposal — no commitment.',
          options: [
            {
              id: 'under_1500',
              keyLabel: 'A',
              title: '< 1.500 €',
            },
            {
              id: '1500_3500',
              keyLabel: 'B',
              title: '1.500 – 3.500 €',
            },
            {
              id: 'over_3500',
              keyLabel: 'C',
              title: '3.500 €+',
            },
            {
              id: 'unsure_scope',
              keyLabel: 'D',
              title: 'Not sure yet — let’s scope it together',
            },
          ],
        },
        contact: {
          heading: 'One last step',
          subheading: 'So I can reply to you personally — short and with no detours.',
          nameLabel: 'Your name',
          namePlaceholder: 'Your name',
          emailLabel: 'Email address',
          emailPlaceholder: 'you@example.com',
          messageLabel: 'Anything else that helps me prepare for our call?',
          messagePlaceholder: 'Short context — for example goals, references, or current tools.',
          messageCounterLabel: 'characters',
          privacyConsentLabel:
            'I agree that my details may be used to respond to my request. Please read the',
          privacyConsentLinkLabel: 'Privacy Policy',
          submitLabel: 'Send project brief',
          submittingLabel: 'Sending…',
          turnstilePendingLabel: 'Running a quick security check…',
          validationErrors: {
            nameRequired: 'Please enter your name.',
            emailInvalid: 'Please enter a valid email address.',
            urlInvalid: 'That URL doesn’t look valid — you can also leave the field empty.',
            consentRequired: 'Please accept the privacy notice to continue.',
            submitError: 'Something went wrong on our side. Please try again.',
          },
          confirmation: {
            eyebrow: 'BRIEF SENT',
            heading: 'Thank you — I’ll get back to you within 1 business day.',
            body: 'I’ll review your answers and your current website, then send a focused 20-minute call invite with first findings.',
            summaryHeading: 'Your brief',
            calCtaLabel: 'Prefer to book the call directly?',
            calPrivacyNote:
              'The scheduling link opens Cal.com externally — nothing loads before you click it.',
            resetLabel: 'Submit another brief',
            simulatedNotice:
              'Preview mode: nothing has been transmitted yet. Secure delivery via the Cloudflare endpoint follows in the next sub-step.',
          },
        },
      },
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
    privacyLinkLabel: 'Privacy Policy',
    ariaLabel: 'Privacy and analytics preferences',
  },
  legal: {
    impressumTitle: 'Legal Notice (Impressum)',
    impressumIntro: 'Information pursuant to § 5 DDG (Digitale-Dienste-Gesetz)',
    civilName: 'Dante Joaquín Pino Suárez',
    brandNote: 'Public brand appearance: Joaquín Pino Suárez',
    privacyTitle: 'Privacy Policy (Datenschutz)',
    privacyIntro: 'Data processing overview pursuant to Art. 13 GDPR (DSGVO) and § 25 TDDDG',
    impressum: {
      contactHeading: 'Provider and contact',
      addressLabel: 'Address',
      addressValue: '[Street & House Number, 10XXX Berlin, Germany]',
      phoneLabel: 'Phone',
      phoneValue: '+49 160 96579389',
      emailLabel: 'Email',
      taxHeading: 'Tax information',
      taxVatId: '',
      taxKleinunternehmer:
        'Small business within the meaning of § 19 UStG (Umsatzsteuergesetz). Invoices are issued without VAT, and a VAT identification number is not required under the small-business rule.',
    },
    privacy: {
      sections: [
        {
          heading: '1. Controller',
          paragraphs: [
            'The controller responsible for data processing on this website within the meaning of Art. 4 No. 7 GDPR (DSGVO) is Dante Joaquín Pino Suárez, Berlin, Germany — email pinosuarezjoaquin@gmail.com, phone +49 160 96579389.',
            'This website is operated under the public brand Joaquín Pino Suárez. Technical measures are documented here openly; this page is not legal advice.',
          ],
        },
        {
          heading: '2. Hosting and content delivery',
          paragraphs: [
            'This website is delivered as static content through Cloudflare Pages and the Cloudflare edge network. On every visit, Cloudflare processes technical connection data such as your IP address, browser type, requested URL, and timestamp in order to deliver the content securely and reliably.',
            'The legal basis is Art. 6(1)(f) GDPR (DSGVO): the legitimate interest in fast, secure, and resilient delivery. Cloudflare acts as a processor under Art. 28 GDPR (DSGVO), and processing outside the EU relies on the EU standard contractual clauses. Details are available in the privacy policy of Cloudflare.',
          ],
        },
        {
          heading: '3. Contact form and email',
          paragraphs: [
            'The project brief form is processed by a first-party Cloudflare Worker, Cloudflare Turnstile protects it against automated abuse, and transactional email is delivered through Brevo (EU, France). The data you enter — name, email address, selected service and budget, and your message — is used solely to answer your request.',
            'The legal basis is Art. 6(1)(b) GDPR (DSGVO) for pre-contractual measures and, where applicable, Art. 6(1)(f) GDPR (DSGVO) for the security measures. Requests are deleted once they are resolved, at the latest after six months. This processing becomes active when the form endpoint is deployed in Phase 3; until then the form transmits no data. If you email me directly, the same retention rule applies.',
          ],
        },
        {
          heading: '4. Privacy-friendly analytics (PostHog Cloud EU)',
          paragraphs: [
            'This site runs no analytics, no cookies, and no third-party requests before you actively opt in. If you accept, only the EU-hosted PostHog Cloud (Frankfurt am Main) receives pseudonymous events. IP addresses are discarded and not stored; autocapture is disabled, and only explicit custom events are recorded.',
            'The legal basis is your consent under § 25 Abs. 1 TDDDG and Art. 6(1)(a) GDPR (DSGVO). Retention is configured to the minimum necessary. You can withdraw consent at any time with effect for the future.',
          ],
        },
        {
          heading: '5. External booking link (Cal.com)',
          paragraphs: [
            'The contact page links to an external booking calendar operated by Cal.com. This website loads no Cal.com scripts, pixels, or cookies; data is transmitted to Cal.com only after you actively click the booking link and enter your details there.',
            'Data entered on Cal.com is processed under the privacy policy of Cal.com. The legal basis for using the booking service is Art. 6(1)(b) GDPR (DSGVO) where a meeting is arranged.',
          ],
        },
      ],
      consentHeading: 'Consent and withdrawal',
      consentBody:
        'The analytics banner offers acceptance and rejection with equal prominence. Declining loads nothing. You can change or withdraw your choice at any time through “Privacy & Cookie Settings” in the footer — with effect for the future and without any disadvantage.',
      rightsHeading: 'Your rights as a data subject',
      rightsIntro:
        'Under the GDPR (DSGVO) you have the following rights regarding your personal data:',
      rightsItems: [
        'Access to the data processed about you (Art. 15 DSGVO)',
        'Rectification of inaccurate data (Art. 16 DSGVO)',
        'Erasure (Art. 17 DSGVO)',
        'Restriction of processing (Art. 18 DSGVO)',
        'Data portability (Art. 20 DSGVO)',
        'Objection to processing based on legitimate interests (Art. 21 DSGVO)',
        'Withdrawal of consent with effect for the future (Art. 7(3) DSGVO)',
      ],
      authorityNote:
        'You also have the right to lodge a complaint with a supervisory authority. The competent authority is the Berliner Beauftragte für Datenschutz und Informationsfreiheit, Friedrichstr. 219, 10969 Berlin.',
    },
  },
};
