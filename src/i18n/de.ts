import type { Dictionary } from '@i18n/en';

/**
 * German dictionary — German locale (served at `/de/`).
 *
 * `satisfies Dictionary` asserts this object against the English source of truth,
 * so a missing or mistyped key fails type-check/build. Copy uses professional
 * Berlin startup / business German in the "Du" register.
 */
export const de = {
  meta: {
    siteName: 'Joaquín Pino Suárez',
    defaultDescription:
      'Websites, die auf Anfragen und Buchungen ausgelegt sind, datenschutzfreundliches Tracking und klare Business-Dashboards – Basis in Berlin, Remote in DACH & EU.',
    skipToContent: 'Zum Hauptinhalt springen',
  },
  nav: {
    services: 'Leistungen',
    projects: 'Projekte',
    architecture: 'Architektur',
    about: 'Über mich',
    contact: 'Kontakt',
    ctaPrimary: 'Projekt anfragen',
    menuOpen: 'Menü öffnen',
    menuClose: 'Menü schließen',
    languageLabel: 'Sprache',
  },
  footer: {
    tagline:
      'Websites für mehr Anfragen & Buchungen · klare Business-Dashboards – Basis in Berlin, Remote in DACH & EU.',
    navigationHeading: 'Navigation',
    legalHeading: 'Rechtliches',
    impressum: 'Impressum',
    privacy: 'Datenschutzerklärung',
    cookieSettings: 'Privatsphäre & Cookie-Einstellungen',
    rightsReserved: 'Alle Rechte vorbehalten.',
  },
  hero: {
    eyebrow: 'WEBDESIGN & BUSINESS ANALYTICS',
    headline:
      'Websites & Daten, die dir Kunden bringen – klar, schnell und auf Anfragen optimiert.',
    subheadline:
      'Ich helfe Gründern, unabhängigen Unternehmen und digitalen Teams, aus Besuchern Buchungen und Anfragen zu machen – mit klarem Webdesign und verständlichen, umsetzbaren Geschäftsdaten.',
    ctaPrimary: 'Projekt anfragen',
    ctaSecondary: 'Projekte ansehen',
    trustCardTitle: 'Warum Kunden mit mir arbeiten',
    trustSignals: [
      'Schnell & Mobile-First',
      'Datenschutzfreundlich von Haus aus',
      'Basis in Berlin · DE / EN / ES',
    ],
    trustStrip:
      'Basis in Berlin · Remote in DACH & EU (DE / EN / ES) · Schnell & mobile-first · 100 % Code-Eigentum',
  },
  home: {
    featuredHeading: 'Ausgewählte Arbeiten',
    featuredSubtitle:
      'Echte Ergebnisse: Websites für mehr Anfragen und Buchungen, datenschutzfreundliche Analytics und klare Business-Dashboards.',
    featuredViewAllLabel: 'Alle Projekte ansehen',
    featuredCards: [
      {
        id: 'solana-del-mar',
        badge: 'Websites & Buchung',
        title: 'Solana del Mar – geführte Buchung für zwei Standorte',
        audienceTag: 'Für Solo-Selbstständige & lokale Unternehmen',
        summary:
          'Ein zweisprachiger Buchungsablauf, der Kunden einer Nagelkünstlerin in Berlin sicher zum richtigen Studio führt – zwei Standorte, ein klarer Weg zur Buchung, weniger Abbrüche.',
        metrics: ['2 Standorte', 'EN / DE', 'Lädt auf dem Smartphone fast sofort'],
        stack: ['Astro 7', 'TypeScript', 'Tailwind CSS v4', 'Cloudflare Pages'],
        ctaLabel: 'Fallstudie ansehen',
        routeKey: 'projects',
      },
      {
        id: 'glow-studio-bi',
        badge: 'Data & Analytics',
        title: 'Glow Studio – System für Rentabilität, Stammkunden & Preise',
        audienceTag: 'Für wachsende Unternehmen & Data-Teams',
        summary:
          'Aus 36 Monaten Rohdaten zu Buchungen habe ich klare Dashboards für Gewinn, Stammkunden und Preise gebaut – und das Studio bis zum profitablen Exit begleitet.',
        metrics: ['51,7 % Nettomarge', '86,5 % Stammkunden', '−59,2 % No-Shows'],
        stack: ['Power BI (DAX)', 'Power Query (M)', 'Excel'],
        ctaLabel: 'Fallstudie ansehen',
        routeKey: 'projects',
      },
      {
        id: 'project-0-architecture',
        badge: 'Open Benchmark',
        title: 'Project 0 – Live-Architektur',
        audienceTag: 'Für Gründer & technische Teams',
        summary:
          'Diese Website selbst, gebaut als überprüfbare Fallstudie: Sie lädt auf dem Smartphone fast sofort, nutzt Fonts von ihrem eigenen Server und betreibt Analytics nur nach deiner Zustimmung.',
        metrics: ['Lädt fast sofort', '100 % selbst gehostete Fonts', 'EU / Frankfurt'],
        stack: ['Astro 7', 'Cloudflare Pages', 'PostHog Cloud EU', '§ 25 TDDDG'],
        ctaLabel: 'Live-Architektur ansehen',
        routeKey: 'architecture',
      },
    ],
    processHeading: 'So arbeiten wir zusammen',
    processSubtitle:
      'Klarer Umfang, feste Meilensteine und messbare Ergebnisse – ohne Agentur-Overhead.',
    processSteps: [
      {
        number: '01',
        title: 'Ziele & Zahlen verstehen',
        description:
          'Ein kurzes Gespräch über deine Ziele, Zielgruppe und deine aktuellen Zahlen – danach ein klarer Messplan, damit Erfolg von Tag eins sichtbar ist.',
      },
      {
        number: '02',
        title: 'Design & Umsetzung, mobile-first',
        description:
          'Mobile-first Design und Umsetzung in fokussierten Etappen, mit regelmäßigen Checkpoints – du siehst den Fortschritt, und am Ende gibt es keine Überraschungen.',
      },
      {
        number: '03',
        title: 'Launch, Tests & 30-Tage-Review',
        description:
          'Deployment, Qualitäts-Checks für Performance und Barrierefreiheit sowie ein gemeinsames Review der ersten 30 Tage mit echten Daten.',
      },
    ],
    stackHeading: 'Tools & Technologien',
    stackGroups: [
      {
        category: 'Web & Performance',
        items: ['Astro 7', 'TypeScript', 'Tailwind CSS v4', 'Cloudflare'],
      },
      {
        category: 'Datenschutzfreundliches Tracking',
        items: ['PostHog Cloud EU', '§ 25 TDDDG'],
      },
      {
        category: 'Daten & Business-Analytics',
        items: ['Power BI', 'Power Query (M)', 'Excel'],
      },
    ],
    architectureTeaserEyebrow: 'PROJECT 0 · OFFENES BENCHMARK',
    architectureTeaserTitle: 'Transparent gebaut, damit du es prüfen kannst – keine Blackbox.',
    architectureTeaserBody:
      'Jede Design- und Technik-Entscheidung dieser Website – vom Cookie-freien Standard bis zum barrierefreien Kontrast – ist dokumentiert und überprüfbar.',
    architectureTeaserCta: 'Live-Architektur ansehen',
    closingEyebrow: 'BEREIT ZU STARTEN?',
    closingHeadline:
      'Lass uns deine Website und deine Daten zu einer verlässlichen Wachstumsmaschine machen.',
    closingSubheadline:
      'Beantworte 5 kurze Fragen zu deiner Website oder deinen Analytics-Zielen – ich prüfe dein Setup vorab und melde mich innerhalb eines Werktags.',
    closingPrimaryCta: 'Projekt anfragen',
    closingSecondaryCta: 'Mehr über meinen Hintergrund erfahren',
  },
  dualRouter: {
    heading: 'Wie kann ich dir heute helfen?',
    businessCard: {
      badge: 'WEBSITES & BUCHUNGEN',
      title: 'Brauchst du eine schnelle Website, die Besucher zu Kunden macht?',
      description:
        'Für unabhängige Studios, lokale Unternehmen und wachsende Firmen, die eine schnelle, glaubwürdige Website mit klarem Angebot und transparenten Preisen wollen – gebaut, um aus Besuchen Buchungen und Anfragen zu machen.',
      highlights: [
        'Ausgelegt auf Anfragen & Buchungen',
        'Schnelle mobile Ladezeit',
        'Zweisprachige Websites (EN / DE)',
      ],
      ctaLabel: 'Web-Pakete ansehen',
    },
    techCard: {
      badge: 'TRACKING & ANALYTICS',
      title: 'Willst du verlässliche Zahlen dazu, was den Umsatz wirklich antreibt?',
      description:
        'Datenschutzfreundliches, EU-gehostetes Tracking und klare Business-Dashboards (Power BI / Looker Studio), die deine Traffic- und Kundendaten in Entscheidungen verwandeln.',
      highlights: [
        'Datenschutzfreundliches, EU-gehostetes Tracking',
        'Klare Business-Dashboards (Power BI / Looker Studio)',
        'Tracking- & Analytics-Audits',
      ],
      ctaLabel: 'Analytics-Leistungen ansehen',
    },
  },
  services: {
    header: {
      eyebrow: 'LEISTUNGEN',
      title: 'Klarer Umfang, klare Ergebnisse, transparente Preise',
      subtitle:
        'Entwickelt für Gründer, unabhängige Unternehmen und wachsende Teams in DACH und der EU. Jedes Projekt umfasst vollständiges Code-Eigentum, schnelle Performance und ein sauberes, datenschutzfreundliches Setup.',
    },
    packages: [
      {
        number: '#1',
        title: 'Website-Speed-, Usability- & Analytics-Check',
        price: 'Ab 590 € netto',
        scope:
          'Ein Audit mit festem Umfang für eine bestehende Website: mobile Ladezeit, Usability, Barrierefreiheit und Analytics-Bereitschaft.',
        deliverables: [
          'Priorisierter Usability-Bericht mit Screenshots',
          'Messung der mobilen Ladezeit (Core Web Vitals) und priorisierte Verbesserungen',
          'Kurz-Scan zur Barrierefreiheit (WCAG 2.1 AA) mit Maßnahmenliste',
          'Prüfung der Analytics-Bereitschaft (datenschutzfreundliches Setup)',
          'Ein 45-minütiger Walkthrough-Call',
        ],
        timeline: 'Lieferung innerhalb von 5–7 Werktagen',
        exclusions:
          'Ohne Umsetzung und ohne Rechtsberatung; technische Datenschutzmaßnahmen werden beschrieben, nicht rechtlich zertifiziert.',
      },
      {
        number: '#2',
        title: 'Webdesign + Analytics (ausgelegt auf Anfragen)',
        price: 'Ab 1.900 € netto',
        scope:
          'Eine schnelle, barrierefreie Website, die auf Anfragen und Buchungen ausgelegt ist – mit Analytics von Anfang an.',
        deliverables: [
          'Astro/Tailwind Design und Build (mobile-first)',
          'Klare Angebots- und Preisstruktur',
          'Datenschutzfreundliches Analytics-Setup (Opt-in)',
          'SEO-Grundlagen (Auffindbarkeit bei Google) und strukturierte Metadaten',
          'Deployment auf Cloudflare Pages',
        ],
        timeline: 'In der Regel 2–4 Wochen',
        exclusions:
          'Ohne Langtext-Copywriting und ohne Rechtsberatung; die Datenschutz-Umsetzung wird dokumentiert, nicht rechtlich zertifiziert.',
      },
      {
        number: '#3',
        title: 'Business-Dashboards & datenschutzfreundliche Analytics',
        price: 'Ab 1.200 € netto',
        scope:
          'Verwandle Traffic in Entscheidungen – mit einem datenschutzfreundlichen Mess-Setup und einem klaren Business-Dashboard.',
        deliverables: [
          'Die Aktionen und Schritte definieren, die du messen willst',
          'EU-gehostete, cookiefreie Analytics-Konfiguration',
          'Business-Dashboard (Traffic, Conversions, Retention)',
          'Dokumentation von Dienstleistern und Datenstandort',
          'Übergabe-Session für dein Team',
        ],
        timeline: 'In der Regel 1–2 Wochen',
        exclusions:
          'Ohne formelles DSGVO-Audit und ohne rechtliche Prüfung; nur Dokumentation der technischen Maßnahmen.',
      },
      {
        number: '#4',
        title: 'Monatliche Website-Betreuung & Verbesserungs-Retainer',
        price: 'Ab 290 € netto / Monat',
        scope:
          'Laufende Betreuung, damit deine Website schnell, sicher und besser wird – gemessen an klaren Zielen für Anfragen und Buchungen.',
        deliverables: [
          'Monatliche Performance- und Uptime-Checks',
          'Kontrolle von Kontaktformularen, Buchungslinks und Tracking nach Updates',
          'Monatliche Verbesserungen an Usability und Auffindbarkeit',
          'Abhängigkeits- und Sicherheitsupdates',
          'Eine kurze monatliche Zusammenfassung',
        ],
        timeline: 'Laufend, monatlich kündbar',
        exclusions:
          'Ohne große Feature-Builds und ohne Rechtsberatung; größere Arbeiten werden separat angeboten.',
      },
    ],
    process: {
      heading: 'Ein einfacher, planbarer Ablauf',
      steps: [
        {
          title: 'Projekt-Briefing & Ersteinschätzung',
          description:
            'Du füllst in 2 Minuten das interaktive Projekt-Briefing aus, damit ich deine aktuelle Website und Ziele vorab prüfen kann – anschließend besprechen wir in einem fokussierten 20-Minuten-Videocall die ersten Erkenntnisse und nächsten Schritte.',
        },
        {
          title: 'Klares Angebot',
          description:
            'Fester Umfang, Zeitplan und Preis – keine versteckten Kosten, keine vagen Leistungen.',
        },
        {
          title: 'Design & Umsetzung',
          description:
            'Mobile-first Design und Build mit regelmäßigen Checkpoints – ohne Überraschungen.',
        },
        {
          title: 'Launch & Messen',
          description:
            'Deployment, datenschutzfreundliches Analytics und die Bestätigung der Zahlen, die zählen.',
        },
        {
          title: 'Verbessern',
          description:
            'Ergebnisse prüfen und die Details verbessern, die Buchungen und Anfragen bringen.',
        },
      ],
    },
    faq: {
      heading: 'Häufige Fragen',
      items: [
        {
          question: 'Bietest du rechtssicheren Datenschutz oder ein DSGVO-Audit?',
          answer:
            'Nein. Ich setze datenschutzfreundliche technische Maßnahmen um und dokumentiere sie (zum Beispiel EU-gehostete, cookiefreie Analytics), aber ich biete keine formelle Rechtsberatung und kein DSGVO-Audit an. Lass rechtliche Fragen von einer Anwältin oder einem Anwalt prüfen – das ist keine Rechtsberatung.',
        },
        {
          question: 'Wie schnell wird meine Website?',
          answer:
            'Geschwindigkeit ist ein Kernziel, kein Nachgedanke. Ich messe die mobile Ladezeit (Core Web Vitals) vorher und nachher und strebe schnelle, mobile-first Performance an – mit selbst gehosteten Fonts und minimalem JavaScript.',
        },
        {
          question: 'Arbeitest du auch mit bestehenden Websites?',
          answer:
            'Ja. Viele Projekte starten mit einem Audit der bestehenden Website (Paket #1), gefolgt von gezielten Fixes oder einem fokussierten Rebuild – je nachdem, was deine Zahlen bewegt.',
        },
        {
          question: 'In welchen Sprachen arbeitest du?',
          answer:
            'Ich arbeite auf Deutsch, Englisch und Spanisch. Deine Website kann zweisprachig (EN/DE) sein, mit sorgfältiger Copy in jeder Sprache.',
        },
      ],
    },
  },
  projects: {
    header: {
      eyebrow: 'PROJEKTE',
      title: 'Echte Projekte, echte Ergebnisse',
      subtitle:
        'Eine Auswahl an Arbeiten aus Websites für mehr Anfragen, datenschutzfreundlichem Tracking und klaren Business-Dashboards – ehrlich beschrieben, ohne übertriebene Versprechen.',
    },
    filterLabels: {
      all: 'Alle',
      web_cro: 'Websites & Buchung',
      tracking_dsgvo: 'Datenschutz & Tracking',
      data_analytics: 'Geschäftsdaten & BI',
    },
    filterGroupLabel: 'Fallstudien nach Fachgebiet filtern',
    resultCountSingular: '{count} Projekt',
    resultCountPlural: '{count} Projekte',
    emptyTitle: 'Noch keine Fallstudie in diesem Fachgebiet',
    emptyBody:
      'Dieses Fachgebiet ist in Arbeit. Bis dahin kannst du die Live-Architektur von Projekt 0 ansehen oder alle Projekte anzeigen.',
    emptyResetLabel: 'Alle Projekte anzeigen',
    viewCaseLabel: 'Fallstudie ansehen',
    backToProjectsLabel: 'Zurück zu allen Projekten',
    blockHeadings: {
      summary: 'Zusammenfassung',
      context: 'Kontext & Ausgangslage',
      architecture: 'Architektur & Abwägungen',
      artifacts: 'Nachprüfbare Artefakte',
      impact: 'Ergebnis & Nächste Schritte',
    },
  },
  architecture: {
    header: {
      eyebrow: 'ARCHITEKTUR',
      title: 'So funktioniert diese Website – gebaut für Schnelligkeit und Datenschutz',
      subtitle:
        'Diese Website ist ihre eigene offene Fallstudie: schnell, barrierefrei und von Haus aus datenschutzfreundlich. So ist sie gebaut und gemessen.',
    },
    metrics: [
      { value: '0 KB', label: 'Client-JavaScript (Kernseiten)' },
      { value: '100 %', label: 'Selbst gehostete Fonts' },
      { value: 'EU / Frankfurt', label: 'Standort der Analytics-Daten' },
    ],
    decisionsHeading: 'Architektur-Entscheidungen & Stack-Disziplin',
    sections: [
      {
        title: 'Lädt auf dem Smartphone fast sofort',
        body: 'Mit Astro als statische Website gebaut und auf Cloudflare Pages bereitgestellt: Seiten werden als vorgerendertes HTML ausgeliefert, ohne clientseitiges Data-Fetching und ohne Framework-Runtime im Kern.',
        tags: ['Astro statisch', 'Cloudflare Pages', '0 KB Core-JS'],
      },
      {
        title: 'Fonts direkt von unserem eigenen Server',
        body: 'Alle Fonts sind selbst gehostet und werden von derselben Domain ausgeliefert – keine Anfragen an Drittanbieter-Font- oder CDN-Hosts. Das schützt die Privatsphäre und hält die Ladezeiten kurz.',
        tags: ['Fontsource', 'Kein Google Fonts', 'Same-Origin'],
      },
      {
        title: 'Analytics nur nach deiner Zustimmung',
        body: 'Analytics ist Opt-in und EU-gehostet (PostHog Cloud EU, Frankfurt am Main). Es lädt nichts und setzt keine Cookies, bis du ausdrücklich zustimmst.',
        tags: ['PostHog Cloud EU', 'Opt-in', '§ 25 TDDDG'],
      },
      {
        title: 'Barrierefrei für alle',
        body: 'Semantische Landmarks, sichtbare Fokus-Stile, Touch-Ziele mit 44×44 px und Unterstützung für reduzierte Bewegung sind eingebaut – angestrebt wird WCAG 2.1 AA, mit AAA, wo ein konformer Token existiert.',
        tags: ['WCAG 2.1 AA', 'BFSG', '44-px-Ziele'],
      },
    ],
    telemetry: {
      heading: 'Datenschutzfreundliche Telemetrie (§ 25 TDDDG)',
      intro:
        'Diese Website betreibt ohne deine ausdrückliche Zustimmung keinerlei Analytics, keine Cookies und keine Drittanbieter-Anfragen. Wenn du zustimmst, erhält ausschließlich EU-gehostetes PostHog Cloud (Frankfurt am Main) pseudonyme Ereignisse. Hier werden technische Maßnahmen dokumentiert – das ist keine rechtliche Zertifizierung und keine Rechtsberatung.',
      legalNote:
        'Dokumentation der technischen Umsetzung – keine Rechtsberatung. Lass deine konkrete Konfiguration von einer Anwältin oder einem Anwalt prüfen.',
      rows: [
        {
          label: 'Analytics-Anbieter',
          value: 'PostHog Cloud EU (Frankfurt am Main)',
        },
        {
          label: 'Rechtsgrundlage für Zugriff',
          value: '§ 25 TDDDG (Opt-in-Einwilligung)',
        },
        {
          label: 'Verarbeitete Daten',
          value: 'Pseudonyme Ereignisse; keine IP-Speicherung',
        },
        {
          label: 'Erfasste Ereignisse',
          value: 'Nur explizite Custom-Events (keine PII, Autocapture deaktiviert)',
        },
        {
          label: 'Cookies vor Opt-in',
          value: '0',
        },
        {
          label: 'Aufbewahrung',
          value: 'Konfigurierbar; Minimum, das nötig ist',
        },
      ],
    },
    dataLab: {
      eyebrow: 'DATA LAB',
      heading: 'Was kann eine bessere Conversion für deinen Umsatz bedeuten?',
      subtitle:
        'Verschiebe die Regler für dein eigenes Szenario. Diese einfache Berechnung zeigt, wie eine höhere Anfrage- und Buchungsrate deine monatlichen Anfragen und deinen Umsatz verändert – ganz ohne Daten-Upload.',
      controls: {
        monthlyVisitorsLabel: 'Qualifizierte Besucher pro Monat',
        monthlyVisitorsUnit: 'Besucher / Monat',
        baselineRateLabel: 'Aktuelle Anfrage- / Buchungsrate',
        baselineRateUnit: ' %',
        targetRateLabel: 'Ziel-Anfrage- / Buchungsrate',
        targetRateUnit: ' %',
        avgDealValueLabel: 'Durchschnittlicher Kunden- / Bestellwert',
        avgDealValueUnit: ' €',
      },
      presets: {
        groupLabel: 'Probier ein realistisches Szenario',
        localStudio: 'Lokales Studio / Dienstleistung',
        b2bConsultancy: 'B2B-Beratung',
        ecommerceSaaS: 'E-Commerce / SaaS',
        resetLabel: 'Zurücksetzen',
      },
      outputs: {
        currentLeadsLabel: 'Aktuelle Anfragen',
        projectedLeadsLabel: 'Prognostizierte Anfragen',
        leadsUnit: 'Anfragen / Monat',
        leadsDeltaTemplate: '{delta} / Monat',
        monthlyLiftLabel: 'Geschätzter monatlicher Umsatz-Zuwachs',
        monthlyLiftTemplate: '{value} € / Monat',
        annualLiftLabel: 'Wirkung über 12 Monate',
        annualLiftTemplate: '{value} € / Jahr',
      },
      chart: {
        ariaLabelTemplate:
          'Balkendiagramm: {current} aktuelle monatliche Anfragen im Vergleich zu {projected} prognostizierten monatlichen Anfragen nach der Optimierung.',
        baselineLegend: 'Aktueller Stand',
        projectedLegend: 'Prognose-Szenario',
        verticalLabel: 'Monatliche Anfragen',
      },
      disclaimer:
        'Nur eine veranschaulichende Modellrechnung – die tatsächlichen Ergebnisse hängen von deinem Markt, deinem Angebot und deiner Traffic-Qualität ab. Keine Garantie und keine Prognose.',
    },
  },
  about: {
    header: {
      eyebrow: 'ÜBER MICH',
      title: 'Hi, ich bin Joaquín Pino Suárez',
      subtitle:
        'Designer und Entwickler in Berlin – ich verbinde Websites für mehr Anfragen und Buchungen mit datenschutzfreundlicher Business-Analytics.',
    },
    storyParagraphs: [
      'Ich bin Freelancer in Berlin und arbeite an der Schnittstelle von Webdesign und Business-Analytics. Ich baue schnelle, barrierefreie Websites, die aus Besuchern Buchungen und Anfragen machen – und ich mache die Ergebnisse messbar.',
      'Mein Hintergrund umfasst Frontend-Arbeit mit Astro und Tailwind, Cloudflare-Hosting, TypeScript-Tooling und klare Business-Dashboards – zum Beispiel habe ich unser System für Gewinn, Preise und Kundenbindung von Grund auf aufgebaut. So werden Website und Zahlen von Anfang an zusammen gedacht, statt später angeflanscht.',
      'Ich arbeite in klarer Sprache, mit festem Umfang und transparenten Preisen. Kein Agentur-Overhead, kein Fachjargon und keine Angst-Macherei – sondern ein klarer Plan, damit dein Business wächst.',
    ],
    downloadCvLabel: 'Tech-CV herunterladen (PDF)',
    downloadPortfolioLabel: '3-Min-Portfolio herunterladen (PDF)',
    spanishNote:
      '¿Hablas español? Ich arbeite auch mit spanischsprachigen Gründerinnen und Gründern in Berlin und mit DACH-LATAM-Unternehmen zusammen, die einen zweisprachigen, datenschutzfreundlichen Auftritt wollen. Ein Gespräch auf Spanisch ist jederzeit möglich.',
    experienceHeading: 'Erfahrung',
    credentialsHeading: 'Qualifikationen',
  },
  contact: {
    header: {
      title: 'Lass uns über dein Projekt sprechen',
      subtitle:
        'Erzähl mir kurz von deinem Ziel und Budget. Ein kurzes 20-Minuten-Gespräch ist oft der schnellste Weg zu prüfen, ob wir zusammenpassen.',
    },
    formLabels: {
      intentLabel: 'Was brauchst du?',
      intentOptions: [
        'Website-Speed-, Usability- & Analytics-Check',
        'Webdesign + Analytics (ausgelegt auf Anfragen)',
        'Business-Dashboards & datenschutzfreundliche Analytics',
        'Beratung, Zusammenarbeit oder individuelle Anfrage',
      ],
      budgetLabel: 'Budgetrahmen',
      budgetOptions: [
        '< 1.500 €',
        '1.500 – 3.500 €',
        '3.500 €+',
        'Nicht zutreffend (Beratung / Zusammenarbeit)',
      ],
      nameLabel: 'Dein Name',
      emailLabel: 'E-Mail-Adresse',
      messageLabel: 'Zu deinem Projekt',
      privacyConsentLabel:
        'Ich bin einverstanden, dass meine Angaben zur Bearbeitung meiner Anfrage verwendet werden. Vor meiner Zustimmung werden keine Analytics geladen und keine Cookies gesetzt.',
      submitLabel: 'Nachricht senden',
    },
    wizard: {
      stepLabel: 'Schritt',
      ofLabel: 'von',
      backLabel: 'Zurück',
      continueLabel: 'Weiter',
      optionalLabel: 'Optional',
      keyboardHint: 'Drücke 1–4 zur Auswahl',
      preselectedBanner:
        'Aus „Leistungen“ vorausgewählt – klicke auf „Weiter“ oder wähle unten eine andere Option',
      steps: {
        problem: {
          heading: 'Was ist gerade deine größte Herausforderung?',
          subtitle: 'Wähle, was am besten passt – Details kannst du gleich ergänzen.',
          options: [
            {
              id: 'low_inquiries',
              keyLabel: 'A',
              title: 'Meine Website wirkt veraltet oder bringt keine Anfragen',
              description:
                'Besucher schauen vorbei, entscheiden sich aber nicht zum Buchen oder Schreiben.',
            },
            {
              id: 'no_website',
              keyLabel: 'B',
              title: 'Ich habe noch keine Website und möchte sauber starten',
              description:
                'Ein solides Fundament, das auf Anfragen ausgelegt ist, statt einer Notlösung.',
            },
            {
              id: 'broken_analytics',
              keyLabel: 'C',
              title: 'Meine Analytics sind kaputt, unklar oder nicht datenschutzkonform',
              description:
                'Widersprüchliche Zahlen, wenig belastbare Daten oder ein Setup, das datenschutztechnisch nicht sauber ist.',
            },
            {
              id: 'second_opinion',
              keyLabel: 'D',
              title: 'Ich möchte eine zweite Meinung, bevor ich in Redesign oder Ads investiere',
              description:
                'Eine unabhängige Einschätzung zu Website, Buchungsablauf oder Tracking, bevor du Geld ausgibst.',
            },
          ],
        },
        intent: {
          heading: 'Welche Leistung passt zu deinem Ziel?',
          subtitle: 'Wähle eine Option – weitere Details kannst du im letzten Schritt ergänzen.',
          urlLabel: 'Aktuelle Website-URL (optional – hilft mir, vorab zu prüfen)',
          urlPlaceholder: 'https://deine-website.de',
          options: [
            {
              id: 'web_design',
              keyLabel: 'A',
              title: 'Neue Website oder Redesign, ausgelegt auf Anfragen',
            },
            {
              id: 'audit',
              keyLabel: 'B',
              title: 'Website-Speed-, Usability- & Analytics-Check (ab 590 € netto)',
            },
            {
              id: 'tracking_analytics',
              keyLabel: 'C',
              title: 'Datenschutzfreundliches Tracking & klare Business-Dashboards',
            },
            {
              id: 'retainer_advisory',
              keyLabel: 'D',
              title: 'Laufende Betreuung, Beratung oder individuelle Anfrage',
            },
          ],
        },
        timeline: {
          heading: 'Wann möchtest du starten?',
          subtitle: 'Eine grobe Zeitspanne reicht völlig.',
          options: [
            {
              id: 'asap_2_4w',
              keyLabel: 'A',
              title: 'So bald wie möglich (2–4 Wochen)',
            },
            {
              id: '1_3_months',
              keyLabel: 'B',
              title: 'Innerhalb von 1–3 Monaten',
            },
            {
              id: 'flexible',
              keyLabel: 'C',
              title: 'Flexibel / Ich orientiere mich gerade',
            },
          ],
        },
        budget: {
          heading: 'Welches Budget hast du im Sinn?',
          subtitle: 'Damit kann ich das passende Angebot eingrenzen – ganz unverbindlich.',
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
              title: 'Noch unsicher – lass uns den Umfang gemeinsam festlegen',
            },
          ],
        },
        contact: {
          heading: 'Ein letzter Schritt',
          subheading: 'Damit ich dir persönlich antworten kann – kurz und ohne Umwege.',
          nameLabel: 'Dein Name',
          namePlaceholder: 'Dein Name',
          emailLabel: 'E-Mail-Adresse',
          emailPlaceholder: 'du@beispiel.de',
          messageLabel: 'Gibt es noch etwas, das mir bei der Vorbereitung hilft?',
          messagePlaceholder:
            'Kurzer Kontext – zum Beispiel Ziele, Referenzen oder aktuelle Tools.',
          messageCounterLabel: 'Zeichen',
          privacyConsentLabel:
            'Ich bin einverstanden, dass meine Angaben zur Bearbeitung meiner Anfrage verwendet werden. Bitte lies die',
          privacyConsentLinkLabel: 'Datenschutzerklärung',
          submitLabel: 'Projekt-Briefing senden',
          submittingLabel: 'Wird gesendet…',
          turnstilePendingLabel: 'Kurze Sicherheitsprüfung läuft…',
          validationErrors: {
            nameRequired: 'Bitte gib deinen Namen ein.',
            emailInvalid: 'Bitte gib eine gültige E-Mail-Adresse ein.',
            urlInvalid: 'Diese URL sieht nicht gültig aus – du kannst das Feld auch leer lassen.',
            consentRequired: 'Bitte stimme dem Datenschutzhinweis zu, um fortzufahren.',
            submitError: 'Etwas ist schiefgelaufen. Bitte versuch es erneut.',
          },
          confirmation: {
            eyebrow: 'BRIEFING GESENDET',
            heading: 'Danke – ich melde mich innerhalb eines Werktags bei dir.',
            body: 'Ich prüfe deine Antworten und deine aktuelle Website und sende dir danach eine Einladung zum fokussierten 20-Minuten-Call mit ersten Erkenntnissen.',
            summaryHeading: 'Dein Briefing',
            calCtaLabel: 'Lieber den Call direkt buchen?',
            calPrivacyNote:
              'Der Buchungslink öffnet Cal.com extern – es wird nichts geladen, bevor du klickst.',
            resetLabel: 'Ein weiteres Briefing senden',
            simulatedNotice:
              'Vorschaumodus: Es wurde noch nichts übertragen. Die sichere Übertragung über den Cloudflare-Endpunkt folgt im nächsten Schritt.',
          },
        },
      },
    },
    calCard: {
      heading: 'Lieber direkt buchen?',
      description:
        'Du kannst ein kostenloses 20-Minuten-Gespräch buchen. Der Buchungslink öffnet einen externen Dienst und lädt keine Cookies von Drittanbietern, bevor du klickst.',
      ctaLabel: 'Buchungskalender öffnen',
      directEmailLabel: 'Oder schreib mir direkt eine E-Mail',
    },
  },
  consentBanner: {
    message:
      'Diese Website nutzt datenschutzfreundliche Analytics (PostHog Cloud EU, Frankfurt am Main). Wir speichern keine IP-Adressen und setzen standardmäßig 0 Cookies – Analytics läuft nur, wenn du zustimmst.',
    acceptLabel: 'Analytics akzeptieren',
    declineLabel: 'Ablehnen',
    privacyLinkLabel: 'Datenschutzerklärung',
    ariaLabel: 'Datenschutz- und Analyse-Einstellungen',
  },
  legal: {
    impressumTitle: 'Impressum',
    impressumIntro: 'Angaben gemäß § 5 DDG (Digitale-Dienste-Gesetz)',
    civilName: 'Dante Joaquín Pino Suárez',
    brandNote: 'Öffentlicher Auftritt: Joaquín Pino Suárez',
    privacyTitle: 'Datenschutzerklärung',
    privacyIntro: 'Übersicht der Datenverarbeitung gemäß Art. 13 DSGVO und § 25 TDDDG',
    impressum: {
      contactHeading: 'Anbieter und Kontakt',
      addressLabel: 'Anschrift',
      addressValue: '[Straße und Hausnummer, 10XXX Berlin]',
      phoneLabel: 'Telefon',
      phoneValue: '+49 160 96579389',
      emailLabel: 'E-Mail',
      taxHeading: 'Steuerliche Angaben',
      taxVatId: '',
      taxKleinunternehmer:
        'Kleinunternehmer im Sinne von § 19 UStG (Umsatzsteuergesetz). Rechnungen werden ohne Umsatzsteuer ausgestellt; eine Umsatzsteuer-Identifikationsnummer ist nach der Kleinunternehmerregelung nicht erforderlich.',
    },
    privacy: {
      sections: [
        {
          heading: '1. Verantwortlicher',
          paragraphs: [
            'Verantwortlicher für die Datenverarbeitung auf dieser Website im Sinne von Art. 4 Nr. 7 DSGVO ist Dante Joaquín Pino Suárez, Berlin, Deutschland – E-Mail: pinosuarezjoaquin@gmail.com, Telefon: +49 160 96579389.',
            'Diese Website wird unter dem öffentlichen Auftritt Joaquín Pino Suárez betrieben. Hier werden technische Maßnahmen offen dokumentiert; diese Seite ist keine Rechtsberatung.',
          ],
        },
        {
          heading: '2. Hosting und Auslieferung',
          paragraphs: [
            'Diese Website wird als statischer Inhalt über Cloudflare Pages und das Cloudflare-Edge-Netzwerk ausgeliefert. Bei jedem Besuch verarbeitet Cloudflare technische Verbindungsdaten wie Ihre IP-Adresse, den Browsertyp, die aufgerufene URL und den Zeitstempel, um die Inhalte sicher und zuverlässig bereitzustellen.',
            'Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO: das berechtigte Interesse an einer schnellen, sicheren und ausfallsicheren Auslieferung. Cloudflare handelt als Auftragsverarbeiter nach Art. 28 DSGVO; eine Verarbeitung außerhalb der EU erfolgt auf Grundlage der EU-Standardvertragsklauseln. Einzelheiten enthält die Datenschutzrichtlinie von Cloudflare.',
          ],
        },
        {
          heading: '3. Kontaktformular und E-Mail',
          paragraphs: [
            'Das Projekt-Briefing-Formular wird durch einen First-Party-Cloudflare-Worker verarbeitet; Cloudflare Turnstile schützt es vor automatisiertem Missbrauch, und transaktionale E-Mails werden über Brevo (EU, Frankreich) zugestellt. Die von Ihnen eingegebenen Daten – Name, E-Mail-Adresse, gewählte Leistung und Budget sowie Ihre Nachricht – werden ausschließlich zur Beantwortung Ihrer Anfrage verwendet.',
            'Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO für vorvertragliche Maßnahmen und, soweit anwendbar, Art. 6 Abs. 1 lit. f DSGVO für die Sicherheitsmaßnahmen. Anfragen werden nach ihrer Erledigung gelöscht, spätestens nach sechs Monaten. Diese Verarbeitung wird mit dem Deployment des Formular-Endpunkts in Phase 3 aktiv; bis dahin überträgt das Formular keine Daten. Wenn Sie mir direkt per E-Mail schreiben, gilt dieselbe Aufbewahrungsfrist.',
          ],
        },
        {
          heading: '4. Datenschutzfreundliche Analytics (PostHog Cloud EU)',
          paragraphs: [
            'Diese Website betreibt ohne Ihre ausdrückliche Zustimmung keinerlei Analytics, keine Cookies und keine Drittanbieter-Anfragen. Wenn Sie zustimmen, erhält ausschließlich EU-gehostetes PostHog Cloud (Frankfurt am Main) pseudonyme Ereignisse. IP-Adressen werden verworfen und nicht gespeichert; Autocapture ist deaktiviert, es werden nur explizite Custom-Events erfasst.',
            'Rechtsgrundlage ist Ihre Einwilligung nach § 25 Abs. 1 TDDDG und Art. 6 Abs. 1 lit. a DSGVO. Die Aufbewahrung ist auf das notwendige Minimum konfiguriert. Sie können die Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen.',
          ],
        },
        {
          heading: '5. Externer Buchungslink (Cal.com)',
          paragraphs: [
            'Die Kontaktseite verlinkt auf einen externen Buchungskalender von Cal.com. Diese Website lädt keine Cal.com-Skripte, Pixel oder Cookies; Daten werden erst an Cal.com übertragen, wenn Sie den Buchungslink aktiv anklicken und dort Ihre Angaben eingeben.',
            'Auf Cal.com eingegebene Daten werden nach der Datenschutzrichtlinie von Cal.com verarbeitet. Rechtsgrundlage für die Nutzung des Buchungsdienstes ist Art. 6 Abs. 1 lit. b DSGVO, sofern ein Termin vereinbart wird.',
          ],
        },
      ],
      consentHeading: 'Einwilligung und Widerruf',
      consentBody:
        'Das Analytics-Banner bietet Annahme und Ablehnung mit gleicher Prominenz an. Eine Ablehnung lädt nichts. Sie können Ihre Wahl jederzeit über „Privatsphäre & Cookie-Einstellungen“ im Footer ändern oder widerrufen – mit Wirkung für die Zukunft und ohne Nachteile.',
      rightsHeading: 'Ihre Rechte als betroffene Person',
      rightsIntro:
        'Nach der DSGVO haben Sie die folgenden Rechte bezüglich Ihrer personenbezogenen Daten:',
      rightsItems: [
        'Auskunft über die zu Ihnen verarbeiteten Daten (Art. 15 DSGVO)',
        'Berichtigung unrichtiger Daten (Art. 16 DSGVO)',
        'Löschung (Art. 17 DSGVO)',
        'Einschränkung der Verarbeitung (Art. 18 DSGVO)',
        'Datenübertragbarkeit (Art. 20 DSGVO)',
        'Widerspruch gegen eine Verarbeitung auf Grundlage berechtigter Interessen (Art. 21 DSGVO)',
        'Widerruf einer Einwilligung mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO)',
      ],
      authorityNote:
        'Daneben haben Sie das Recht, sich bei einer Aufsichtsbehörde zu beschweren. Zuständig ist die Berliner Beauftragte für Datenschutz und Informationsfreiheit, Friedrichstr. 219, 10969 Berlin.',
    },
  },
} satisfies Dictionary;
