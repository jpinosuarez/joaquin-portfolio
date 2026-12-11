# Progress

**Last updated:** 2026-12-11
**Legend:** ✅ complete · 🔄 in progress · ☐ not started

---

## Phase 0 — Discovery & Foundations

- ✅ Gate 0 approved (positioning, audiences, offers, legal and analytics strategy signed off)

## Phase 1 — Foundation & Core

- ✅ **Block 1.1 — Base environment scaffold (merged to `main`, commit `478694a`)**
  - Astro 7.4.14 static build, `output: 'static'`
  - Tailwind CSS v4.3.5 via `@tailwindcss/vite`
  - TypeScript 5.9.3 strict + canonical path aliases
  - `@astrojs/sitemap` with i18n locales (en, de-DE)
  - Fontsource trio installed (Plus Jakarta Sans, Mulish, JetBrains Mono)
  - ESLint 10 flat config, Prettier 3.10.2 with Astro + Tailwind plugins
  - Cloudflare Pages config (`wrangler.jsonc`, `public/_headers`, `robots.txt`, favicons)
- ✅ **Block 1.2 — Agentic Governance (branch `chore/agentic-governance`, 2026-12-08)**
  - `.clinerules/01-architecture-astro.md`
  - `.clinerules/02-design-tokens-wcag.md`
  - `.clinerules/03-i18n-copy-legal.md`
  - `.clinerules/04-git-and-verification.md`
  - `memory-bank/` initialized (projectbrief, productContext, systemPatterns, techContext, activeContext, progress)
  - `AGENTS.md` replaced with a concise agent index
- ✅ **Block 1.3 — Design System Tokens, i18n Setup & Global Shell** — complete (1.3A + 1.3B + 1.3C)
  - ✅ 1.3A: `@theme` tokens in `src/styles/global.css`, Fontsource CSS imports, base accessibility CSS, atomic UI primitives in `src/components/ui/` (`SurfaceSection`, `Button`, `Badge`)
  - ✅ 1.3B: typed bilingual i18n — `src/i18n/routes.ts` (1-to-1 EN↔DE map + `getLocalizedPath` / `getAlternateLinks` / `getLocaleFromPath`), `src/i18n/en.ts` (`Dictionary` + `en`), `src/i18n/de.ts` (`de satisfies Dictionary`, _Du_), `src/i18n/utils.ts` (`useTranslations` / `buildPageTitle`); plus `.gitattributes` + Prettier `endOfLine: "auto"` resolving the CRLF/LF mismatch
  - ✅ 1.3C: global shell — `src/layouts/BaseLayout.astro` (head, meta, reciprocal `hreflang`, skip link), `src/components/sections/Navbar.astro` (sticky header + CSS-only `<details>` mobile drawer), `src/components/sections/Footer.astro`, `src/components/ui/LanguageSwitcher.astro`, and bilingual `/` + `/de/` verification pages
- ✅ **Block 1.4 — Cloudflare Pages CI/CD Pipeline & GATE 1 visual audit** — completed and signed off (confirmed by the maintainer; Phase 1 closed)
- ☐ **Block 1.5 — Static bilingual home page and core sections**
- ☐ **Block 1.6 — Legal pages** (`/impressum` § 5 DDG, `/datenschutz` Art. 13 DSGVO + § 25 TDDDG)

## Phase 2 — Content & Case Studies

- ✅ **Positioning alignment — Proposal A** (branch `refactor/positioning-proposal-a`, 2026-12-08)
  - `.clinerules/03-i18n-copy-legal.md`: added **Single-Purpose Public Positioning (Proposal A)** and the **Geographic Origin Rule** guardrails under Section 3, plus two matching verification items in Section 5. All German legal rules (§ 5 DDG, Art. 13 DSGVO, § 25 TDDDG, _keine Rechtsberatung_ / RDG) preserved verbatim.
  - `src/i18n/en.ts` + `src/i18n/de.ts`: values-only update — `meta.defaultDescription`, `footer.tagline`, `hero.eyebrow` / `subheadline` / `trustSignals` / `trustStrip`, `dualRouter.businessCard` (Pillar 1 — Websites & Conversion) and `dualRouter.techCard` (Pillar 2 — Tracking & Analytics), `services.header.subtitle`, the three `home.featuredCards[].audienceTag` values, `home.closingSubheadline`, and the fourth `contact.formLabels` intent/budget options. `Dictionary` shape unchanged; no `:innen` colons in the new German copy.
  - `src/components/sections/HomeSections.astro`: both Band 2 `DualRouteCard` CTAs now route to `getLocalizedPath(locale, 'services')`.
  - `src/components/sections/Footer.astro`: verified only — Column 1 badge already renders `t.hero.trustSignals[2]`, zero hardcoded strings.
  - `memory-bank/projectbrief.md` + `memory-bank/productContext.md`: Proposal A (specialist-first, Berlin as base, remote DACH/EU, hiring via CV/LinkedIn → `/projects`, `/architecture`, `/about`) and Proposal C (documented two-site split option) recorded.
- ✅ **Block 2.1 — Bilingual Home page** (branch `feat/home-page`, completed 2026-12-08)
  - ✅ **2.1A — Home copy extensions & atomic card primitives** (2026-12-08)
    - `src/i18n/en.ts`: exported `HomeFeaturedCard`, `HomeProcessStep`, `HomeStackGroup` interfaces and the full `home` section (Featured Work: Solana del Mar / Glow Studio BI / Project 0 — live architecture; 3 process steps; 3 Production Stack groups; Architecture teaser; Closing CTA). Purely additive — no existing key changed.
    - `src/i18n/de.ts`: mirrored `home` object (`satisfies Dictionary`) in professional _Du_, anti-intimidation framing, zero legal-advice claims.
    - `src/components/ui/DualRouteCard.astro`: 0 KB JS light-surface card primitive (blue/violet accent bar, category badge, SVG checkmark list, full-width secondary CTA).
    - `src/components/ui/MetricCard.astro`: 0 KB JS surface-aware metric card with `font-mono tabular-nums`.
  - ✅ **2.1B — Complete bilingual Home page** (2026-12-08)
    - `src/components/sections/HeroSection.astro`: dark-surface hero, 12-column desktop grid, trust card with three `aria-hidden` SVG icons, bottom trust strip.
    - `src/components/sections/HomeSections.astro`: Bands 2–6 — Dual Router (`light`), Featured Work (`mint`, Solana del Mar flagship + CSS/SVG studio-routing diagram + 2 secondary cards), Process & Production Stack (`light`), Architecture Benchmark (`dark`, 3 `MetricCard`s), Closing CTA (Deep Indigo panel on `light`).
    - `src/pages/index.astro` + `src/pages/de/index.astro`: rewritten to compose `HeroSection` + `HomeSections` per locale.
    - Gate green: `check` 0 errors / 0 warnings (20 files), `build` 2 static pages, `lint` clean, `format:check` clean, `dist/` ships **0** `.js` files.
- ✅ **Block 2.2 — Services page** `/services` & `/de/leistungen` (branch `feat/services-page`, completed 2026-12-08)
  - `src/components/ui/ServiceCard.astro`: 0 KB JS hybrid price-transparency card — mono `tabular-nums` step number + `Badge variant="price"` price, display `<h3>`, scope, SVG-checkmark deliverables (`text-light-accent-green`), `bg-light-base` metadata footer (`font-mono tabular-nums` timeline + exclusions), full-width CTA; `featured` tier uses `border-light-cta-bg shadow-sm` + `primary` button, others `border-light-border` + `secondary`.
  - `src/components/ui/FaqAccordion.astro`: 0 KB JS native `<details>`/`<summary>` accordion (`min-h-[56px]`, rotating `+`→`×` SVG `group-open:rotate-45`, `open:border-light-cta-bg`) with scoped `<style>` hiding native markers.
  - `src/pages/services.astro` + `src/pages/de/leistungen.astro`: five alternating bands (dark header → light 2-col `ServiceCard` grid → mint 01..05 process grid → light `max-w-3xl` FAQ → light `bg-dark-indigo` closing callout reusing `t.home.closing*` with `t.hero.ctaSecondary` → `projects`).
  - Gate green: `check` 0/0/0 (24 files), `build` 4 static pages, `lint` clean, `format:check` clean, `dist/` **0** `.js` files / 0 `<script>` tags, reciprocal `hreflang` + `x-default` verified.
- ✅ **Consultative CTA & Brief Funnel alignment** (branch `refactor/cta-brief-funnel`, 2026-12-09)
  - `src/i18n/en.ts` + `src/i18n/de.ts`: values-only — `nav.ctaPrimary`, `hero.ctaPrimary`, `home.closingPrimaryCta` now read **"Start a project"** / **"Projekt anfragen"**; `home.closingSubheadline` describes the 5-question brief, upfront review, and 1-business-day follow-up; `services.process.steps[0]` is now **"Quick Project Brief & Assessment Call"** / **"Projekt-Briefing & Ersteinschätzung"** (2-minute brief → focused 20-minute video call). `Dictionary` shape and `satisfies Dictionary` unchanged.
  - `.clinerules/01-architecture-astro.md`: React Islands Policy retitled **Phase 3 ONLY**, pre-authorized island registry (`ProjectBriefWizard`, `ProjectFilter`, `ConsentBanner`, `DataLabCalculator`), native React 19 `client:visible` rule for multi-step forms, Typeform/Tally ban, and two matching verification items.
  - `.clinerules/03-i18n-copy-legal.md`: **Consultative CTA & Brief Funnel Standard** added to Section 3 plus its Section 5 checklist item.
  - `memory-bank/productContext.md`: consultative funnel and `ProjectBriefWizard.tsx` specification recorded (§8).
- ✅ **Block 2.3A — Typed Content Collections & bilingual 5-block case studies** (branch `feat/projects-architecture`, 2026-12-09)
  - `src/content.config.ts`: Astro 7 Content Layer `projects` collection — `glob` loader with a path-derived `generateId`, strict Zod schema for `locale` / `slug` / `translationSlug` / `order` / `featured` / `category` / `categoryLabel` / `audienceTag` / `title` / `subtitle` / `role` / `clientContext` / `timeline` / `summary` / `metrics` (2–4) / `stack` (min 2) / optional `liveUrl` / `repoUrl`.
  - `src/content/projects/en/solana-del-mar.md` + `src/content/projects/de/solana-del-mar.md`: bilingual 5-block study (`Executive Summary` / `Business Context & Stakes` / `Architecture Decisions & Trade-offs` / `Verifiable Artifacts` / `Business Impact & Next Steps`, with the German mirror headings), calibrated to the factual staging status (90% complete, final real-photo swap pending), 3 verifiable metrics (2 studios / 0 KB / EN–DE), explicit _keine Rechtsberatung_ framing; `BookingRouterModal` and `PortfolioGallery` documented as the client repository's islands.
  - `src/content/projects/en/glow-studio-bi.md` + `src/content/projects/de/glow-studio-bi.md`: PII-free star-schema BI study (Power BI DAX, Power Query M, SQL, Excel unit economics) covering cohort retention, blended CAC, 12-month LTV, service margins, and the profitable exit; warehouse-side attribution described only as explicitly deferred scope.
  - Gate green: `check` 0 errors / 0 warnings (27 informational Zod-re-export hints), `build` 4 static pages with both locale entries retained, `lint` clean, `format:check` clean, `dist/` **0** `.js` files, `src/` 0 `<script>` tags.
- ✅ **Block 2.3B — Projects index & dynamic 5-block case study pages** (branch `feat/projects-architecture`, 2026-12-09)
  - `src/components/ui/CaseStudyCard.astro`: 0 KB JS card — category badge + mono audience tag, `<h3>`, summary, 3-column `tabular-nums` metrics strip, stack `Badge`s, and the secondary CTA.
  - `src/pages/projects/index.astro` + `src/pages/de/projekte/index.astro`: four-band bilingual index (`dark` header → `light` static filter pills + `CaseStudyCard` stack → `mint` Project 0 teaser → `light` `bg-dark-indigo` closing callout), `getCollection('projects')` filtered by `locale` and sorted by `order`.
  - `src/pages/projects/[slug].astro` + `src/pages/de/projekte/[slug].astro`: `getStaticPaths` detail routes rendering the `dark` executive header (back link, category badge, subtitle, metadata strip, stack badges, optional hardened `repoUrl` link, `MetricCard` grid), the `light max-w-3xl` `<Content />` 5-block narrative, and the closing callout; `slug={translationSlug}` keeps `hreflang` 1-to-1.
  - Gate green: `check` 0 errors / 0 warnings (27 hints), `build` **10** static pages, `lint` clean, `format:check` clean, `dist/` **0** `.js` files and 0 `<script>` tags; reciprocal `hreflang` + `x-default` verified on both detail routes.
- ✅ **Block 2.3C — Project 0 live architecture** (branch `feat/projects-architecture`, 2026-12-09)
  - `src/i18n/en.ts` + `src/i18n/de.ts`: additive `architecture` extension — `decisionsHeading`, `sections[].tags`, and `telemetry` (`heading`, `intro`, `legalNote`, 6 rows incl. "Tracked events — explicit custom events only / zero PII / autocapture disabled"), mirrored in professional _Du_ with `satisfies Dictionary` intact.
  - `src/pages/architecture.astro` + `src/pages/de/architektur.astro`: 4-band meta-case (`dark` header + 3 `MetricCard`s → `light` 4 pillar cards with `01..04` badges and tech tags → `mint` § 25 TDDDG telemetry table + _keine Rechtsberatung_ note → `light` `bg-dark-indigo` closing callout), 0 KB JS.
  - Gate green: `check` 0 errors / 0 warnings (27 hints), `build` **12** static pages, `lint` clean, `format:check` clean, `dist/` **0** `.js`, 0 `<script>` tags, no hex outside `global.css`; reciprocal `hreflang` + `x-default` verified.
- ✅ **Block 2.4A — Bilingual About & static Contact pages** (branch `feat/about-contact-legal`, 2026-12-09)
  - `src/pages/about.astro` + `src/pages/de/ueber-mich.astro`: five bands (`dark` header → `light` narrative + typographic `J` monogram profile card → `mint` 3-stop `01..03` narrative timeline + `t.home.stackGroups` credentials grid → `light` `t.about.spanishNote` bridge callout → `light` `bg-dark-indigo` closing CTA), consuming `t.about.*`; forward-declared `/downloads/*.pdf` native `<a download>` actions.
  - `src/pages/contact.astro` + `src/pages/de/kontakt.astro`: `dark` compact header + `light` 12-column layout — static `method="post"` form skeleton (intent, budget, name, email, message, Art. 13 DSGVO consent → localized `/datenschutz`) and `lg:col-span-5` `bg-light-mint` side card with `t.contact.calCard.*`, external Cal.com link (`target="_blank" rel="noopener noreferrer"`), direct `mailto:` email, and 1-business-day SLA.
  - Gate green: `check` 0/0/27 hints, `build` **16** static pages, `lint` clean, `format:check` clean, `dist/` **0** `.js` files, 0 `<script>` tags in `src/`, 0 raw hex outside `global.css`, reciprocal `hreflang` + `x-default` verified on all four new routes.
- ✅ **Block 2.4B — Bilingual Legal Pages** (branch `feat/about-contact-legal`, 2026-12-09)
  - `src/i18n/en.ts` + `src/i18n/de.ts`: additive `legal.impressum` + `legal.privacy` extension (5 privacy sections, consent/withdrawal, Art. 15–21 rights, Berlin authority); `de` still `satisfies Dictionary`; German legal copy in formal _Sie_.
  - `src/pages/impressum.astro` + `src/pages/de/impressum.astro`: `dark` compact header + `light` `max-w-3xl` reading column — `§ 5 DDG` only, full civil name, address placeholder, phone `+49 160 96579389`, `mailto:`, `§ 19 UStG` small-business statement + conditional `taxVatId`, no TMG / EU-OS.
  - `src/pages/datenschutz.astro` + `src/pages/de/datenschutz.astro`: `dark` compact header + `light` `max-w-3xl` column — controller, Cloudflare hosting/CDN, Cloudflare Workers + Turnstile + Brevo EU (France), PostHog Cloud EU opt-in under `§ 25 Abs. 1 TDDDG`, Cal.com booking link, H3 consent/withdrawal, Art. 15–21 rights, Berlin supervisory authority.
  - Gate green: `check` 0/0/27 hints, `build` **20** static pages, `lint` clean, `format:check` clean, `dist/` **0** `.js`, 0 `<script>` in `src/`, 0 raw hex outside `global.css`, no TMG/EU-OS in `dist/`, reciprocal `hreflang` + `x-default` verified on all four legal routes.
- ✅ **Block 2.4C — Brand & Visual Assets Integration** (branch `feat/about-contact-legal`, 2026-12-09)
  - `public/site.webmanifest`: new PWA manifest — `name` "Joaquín Pino Suárez", `short_name` "JPS", `start_url` "/", `display` "standalone", `theme_color`/`background_color` `#0A0B14`, `icon-192.png` / `icon-512.png` (`image/png`, `purpose: "any maskable"`); copied byte-identically into `dist/`.
  - `src/layouts/BaseLayout.astro`: full icon set (`favicon.ico` 32×32, `favicon.svg`, `apple-touch-icon.png`), `rel="manifest"`, `theme-color` `#0A0B14`, hoisted `siteUrl`, absolute `ogImageUrl` (`/og-en.png` for EN, `/og-de.png` for DE), `og:image` + `1200×630` + `alt`, and `twitter:card="summary_large_image"` + `twitter:image` + `twitter:image:alt`.
  - `src/components/sections/Navbar.astro` + `src/components/sections/Footer.astro`: `wordmarkDark` SVG replaces the lime-dot + text brand block (`<img src={wordmarkDark.src} width={wordmarkDark.width} height={wordmarkDark.height} …>`; `h-7 w-auto md:h-8` / `h-7 w-auto`); the navbar home link keeps `min-h-[44px]` and gains `aria-label={t.meta.siteName}`.
  - `src/pages/about.astro` + `src/pages/de/ueber-mich.astro`: `wordmarkLight` SVG (`h-auto w-full max-w-[240px]`) replaces the `J` monogram chip and plain-text name; the unused `monogram` constant was removed; `t.hero.trustSignals[2]` and both PDF download actions preserved.
  - Gate green: `check` 0 errors / 0 warnings (27 hints, 40 files), `build` **20** static pages, `lint` clean, `format:check` clean; `dist/` **0** `.js` files and 0 `<script>` tags; locale-correct OG cards verified in `dist/index.html` (`og-en.png`) and `dist/de/index.html` (`og-de.png`); single sanctioned `#0A0B14` hex in `src/`.
- ✅ **Intermediate Milestone Part A — 4:5 editorial portrait & German copy polish** (branch `feat/editorial-portrait-and-glow-bi`, 2026-12-10)
  - `src/i18n/de.ts`: values-only polish — `hero.trustCardTitle` → `'Warum Kunden mit mir arbeiten'` and `about.spanishNote` → `'… spanischsprachigen Gründerinnen und Gründern in Berlin …'` (dative plural); `satisfies Dictionary` intact; zero `:innen` left in `src/` and `dist/`.
  - `src/pages/about.astro` + `src/pages/de/ueber-mich.astro`: `<Image>` from `astro:assets` renders the 4:5 portrait at the top of the Band 2 profile card (`aspect-[4/5]`, `width={800}` / `height={1000}`, `widths={[400, 800]}`, `sizes="(max-width: 1024px) 100vw, 360px"`, `loading="eager"`, alt `t.meta.siteName`) above `wordmarkLight`, `t.hero.trustSignals[2]`, and both PDF download links; 0 KB JS.
  - Gate green: `check` 0 errors / 0 warnings (27 hints), `build` **20** static pages, `lint` clean, `format:check` clean; `dist/` **0** `.js` files, 0 `<script>` tags; portrait emitted as 400w/800w WebP variants in `dist/_astro/`.
- ✅ **Intermediate Milestone Part B — Deep Audit & Enrichment of Glow Studio BI** (branch `feat/editorial-portrait-and-glow-bi`, 2026-12-10)
  - `src/assets/projects/glow-studio-etl-architecture.svg`: pure-XML 4-column ETL/semantic diagram (`1120×530`, `role="img"` + `aria-labelledby`), colorblind-safe light-surface palette (`#5B637A`, `#1129D3`, `#7D39EB`, `#007A5E`, `#FFFDFD`/`#F7FAF8` cards, `#CFD8D3` borders, `#14034B`/`#4A5268` text), universal system font stacks, zero `<script>`.
  - `src/assets/projects/glow-studio-retention-operations.svg`: pure-XML two-panel chart (`1120×515`) — 12-quarter returning-client line (41.9% → 86.1%, `#1129D3` with `#007A5E` terminal nodes) and 6-quarter no-show bars (7.09% → 2.89%, `#C83E5B → #5B637A → #007A5E` ramp), both with insight boxes.
  - `src/content/projects/en/glow-studio-bi.md` + `de/glow-studio-bi.md`: complete bilingual 5-block rewrites with verified PII-free figures (14,844 raw → 14,475 completed appointments; 2,431 client profiles; 18 specialists across 36 months; 7.0% fixed rent; 85.4% variable payroll; 92.6% / 6.7% / <1% service mix; 322 → 6 service families; RFM 25.1/56.6/18.3%; walk-ins 1,357/9.4%/8.8%; Index 100 → 1,158; 42.2%/57.8% split; 60.6% repeat clients → 93.1% revenue; 19-day median cycle; 86.1% within 35 days; top-20% Pareto 76.6%; cash 71.9% → 39.1%; transfers 0% → 49.0%). Honest stack only (`Power BI (DAX)`, `Power Query (M)`, `Excel`, `DoyTurnos CRM`, `Inflation-Adjusted Unit Economics`); SQL removed; BigQuery + dbt deferred to v1.1. Both diagrams embedded with localized alt text.
  - `src/pages/projects/[slug].astro` + `src/pages/de/projekte/[slug].astro`: Band 2 `<Content />` wrapper gains `[&_img]:my-8 [&_img]:w-full [&_img]:rounded-xl [&_img]:border [&_img]:border-light-border [&_img]:bg-light-card`.
  - `src/i18n/en.ts` + `src/i18n/de.ts`: values only inside `home.featuredCards[1]` — summary, metrics (`51.7% net margin` / `86.5% returning clients` / `−59.2% no-shows`; DE `51,7 %` / `86,5 %` / `−59,2 %`), stack (`Power BI (DAX)`, `Power Query (M)`, `Excel`, `CPI Deflation` / `VPI-Bereinigung`); title/badge/audienceTag/ctaLabel/routeKey untouched.
  - Visual-scale refinement: Band 2 wrapper widened to `max-w-5xl` with prose re-centred (`[&_h2]/[&_p]/[&_ul]:mx-auto max-w-3xl`) and image paragraphs expanding via `[&_p:has(img)]:max-w-none`; SVG labels raised (`10`/`10.5` → `11.5`, `11` → `12.5`, `12` → `13`) with zero clipping or overlap; gate re-run green (20 pages, 0 `.js`).
  - Gate green: `check` 0 errors / 0 warnings (27 hints), `build` **20** static pages, `lint` clean, `format:check` clean; `dist/` **0** `.js` files, 0 `<script>` tags; both SVGs emitted as hashed `dist/_astro/glow-studio-*.svg` assets; both locale detail pages render both `<img>` elements inside the `[&_img]` wrapper; reciprocal `hreflang` + `x-default` verified; zero raw hex outside `global.css`, the sanctioned `BaseLayout` theme-color, and `src/assets/projects/*.svg`; zero `:innen` in `src/` and `dist/`.
- ☐ **Block 2.4C (PDF deliverables)** — CV / 3-min portfolio PDFs in `public/downloads/`, generated with the staged `src/assets/brand/header-pdf-a4.svg`
- ✅ **GATE 2 — Visual Audit & Merge to `main`** — merged as PR #6 (`800a90b`); visual audit signed off
- ✅ Project 1 `Solana del Mar` (Berlin nail studio) — case-study content + bilingual detail pages complete (staged for production launch)
- ✅ Project 2 `Glow Studio BI` (Power BI & retention pipeline) — case-study content + bilingual detail pages complete
- ✅ About & Contact pages (EN/DE) — Block 2.4A
- ☐ Budget selector and pricing transparency UI

## Phase 3 — Interactive Islands & Integrations

- ✅ **Block 3.1 (Sub-step 3.1A) — React 19 integration, typed 5-step wizard dictionary (EN/DE) & contextual `?intent=` links** (branch `feat/project-brief-wizard`, 2026-12-10)
  - `package.json` / `package-lock.json`: `@astrojs/react@^7.1.10`, `react@^19.3.1`, `react-dom@^19.3.1` in `dependencies`; `@types/react@^19.3.3`, `@types/react-dom@^19.3.0` in `devDependencies`.
  - `astro.config.mjs`: `import react from '@astrojs/react';` + `react()` appended after `sitemap(...)`; `site`, `output: 'static'`, `i18n`, and `vite` unchanged.
  - `src/i18n/en.ts` + `src/i18n/de.ts`: exported `WizardProblemOption`, `WizardIntentOption`, `WizardTimelineOption`, `WizardBudgetOption`, `WizardValidationErrors`, `WizardConfirmation`, and `ContactWizard`; `Dictionary.contact.wizard` populated 1-to-1 in both locales — English source of truth, German mirror `satisfies Dictionary` (professional _Du_, zero `:innen`, spaced en-dash). Option `id`s are literal unions that double as the `?intent=` contract; Steps 01–04 are single-click options (`keyLabel` `A`–`D`), Step 05 carries the DSGVO consent, validation errors, and confirmation copy.
  - `src/pages/services.astro` + `src/pages/de/leistungen.astro`: `PACKAGE_INTENTS` maps the four `ServiceCard` CTAs to `/contact?intent=audit|web_design|tracking_analytics|retainer_advisory` and `/de/kontakt?intent=…`; the top header CTA and closing band keep the clean contact route.
  - Gate green: `check` 0 errors / 0 warnings (27 hints), `build` **20** static pages, `lint` clean, `format:check` clean; all four intent hrefs rendered on both Services pages; every `dist/**/*.html` ships **0** `<script>` tags; zero raw hex outside `global.css` / sanctioned `BaseLayout` theme-color / `src/assets/projects/*.svg`; zero `:innen` in `src/` and `dist/`.
  - Deviation logged: `dist/_astro/client.<hash>.js` (unreferenced ~220 KB React runtime chunk) is emitted by Astro 7 core whenever a renderer is registered (`static-build.js:391`, `getClientInput`); page-level runtime JavaScript remains 0 KB and no build hack was added.
- ✅ **Block 3.1 (Sub-step 3.1B) — Native React 19 `ProjectBriefWizard.tsx` island (`client:visible`) + `/contact` & `/de/kontakt` mount** (branch `feat/project-brief-wizard`, 2026-12-10)
  - `src/components/islands/ProjectBriefWizard.tsx` (new) — default-export React 19 component with strict `Props` (`locale`, `wizard: ContactWizard`, `privacyHref`, `calUrl`, `apiEndpoint = '/api/contact'`); Typeform-style state machine (`problem → intent → timeline → budget → contact → confirmation`), `?intent=` pre-selection with `preselectedBanner` (`role="status"`), 280 ms auto-advance (0 ms under `prefers-reduced-motion`) with ref-held timeout cleared on unmount/back/reset, `1–4`/`a–d` keyboard shortcuts, Step 02 URL field with `https://` normalisation + `urlInvalid` alert, conditional Step 04 skip for `audit`/`retainer_advisory` (`audit_590`/`advisory_custom`), Art. 13 DSGVO consent + inline `role="alert"`/`aria-invalid`/`aria-describedby` validation, 500-character counter, `POST` to the endpoint with `404/405/501` + `{ ok: true, simulated: true }` dry-run handling, confirmation screen with `<dl>` summary + Cal.com link + `simulatedNotice`, and `portfolio:analytics` `CustomEvent`s (`brief_step_completed`, `contact_form_submitted`) carrying zero PII.
  - `tsconfig.json` — `"jsx": "preserve"` + `"jsxImportSource": "react"` added.
  - `src/pages/contact.astro` + `src/pages/de/kontakt.astro` — static `<form method="post">` replaced by `<ProjectBriefWizard client:visible … />` + `<noscript>` fallback (existing `calCard` copy + `DIRECT_EMAIL`); unused `Button`/`labelClass`/`fieldClass` removed; `lg:col-span-5` side card unchanged.
  - Gate green: `check` **0/0/27 hints (41 files)**, `build` **20** static pages, `lint` clean, `format:check` clean; 3 JS chunks referenced only by the two contact pages (**18** of 20 pages still ship **0** `<script>` tags), `client="visible"` present, zero `client:load`, zero raw hex outside sanctioned files, zero `:innen`.
- ✅ **Block 3.1 (Sub-step 3.1C) — Cloudflare Turnstile, native `POST /api/contact` Worker (Static Assets) & dual Brevo EU transactional emails** (branch `feat/project-brief-wizard`, 2026-12-10) — **Block 3.1 COMPLETE (3.1A + 3.1B + 3.1C)**
  - Deployment: `wrangler.jsonc` now defines `main: src/worker.ts` + `assets: { directory: './dist', binding: 'ASSETS' }` (Cloudflare Worker with Static Assets); assets serve without invoking the Worker, `POST /api/contact` reaches `src/worker.ts`, everything else delegates to `env.ASSETS.fetch(request)`.
  - `src/worker.ts` (new, 561 lines, DOM/Web-Fetch globals only — no `@cloudflare/workers-types`): `Env` secrets guarded (`500 server_misconfigured`), `405 method_not_allowed`, strict payload validation (`400 invalid_payload`), Turnstile `siteverify` **without `remoteip`** (`400 turnstile_failed`), EN/DE human-readable id→label mapping, escaped light-surface owner email with `replyTo` + DSGVO/Turnstile rows, bilingual prospect receipt (verbatim subjects, no images/pixels, Cal.com link, `§ 5 DDG` signature), `200 { ok: true, simulated: false }` / `502 email_delivery_failed`.
  - `ProjectBriefWizard.tsx`: `turnstileSiteKey` prop, lazy `api.js?render=explicit` injection only on Step 05, `Managed` light widget with `language: locale`, token tracked + reset on expiry/error/step-exit/reset, submit disabled while pending, `turnstileToken` in the POST body, dry-run fallback preserved.
  - `contact.astro` + `de/kontakt.astro`: `turnstileSiteKey` from `import.meta.env.PUBLIC_TURNSTILE_SITE_KEY` (public key only).
  - `public/_headers`: CSP extended for Turnstile (`script-src`, `connect-src`, `img-src`, new `frame-src` → `https://challenges.cloudflare.com`); `.gitignore`: `.dev.vars` + `.dev.vars.*`.
  - Gate green: `check` **0/0/27 hints (42 files)**, `build` **20** static pages, `lint` clean, `format:check` clean; **18** non-contact pages still ship **0** `<script>` tags, **zero** external Turnstile `<script>` in built HTML, island chunk carries `turnstileToken`; `dist/_headers` CSP verified; zero hardcoded secrets; zero `:innen`; hex confined to `global.css` / sanctioned theme-color / SVG assets / documented `src/worker.ts` email palette.
- ✅ **Block 3.2 (Sub-step 3.2A) — Interactive `ProjectFilter.tsx` island (`client:visible`) on `/projects` & `/de/projekte`** (branch `feat/portfolio-filter-and-consent`, 2026-12-11)
  - `src/components/islands/ProjectFilter.tsx` (new) — exports `ProjectCategory`, `ProjectFilterId`, `ProjectMetric`, `ProjectCardItem`; starts on `all` (SSR/first client render identical), applies a validated `?category=` deep link in a one-shot ref-guarded `useEffect` without telemetry, syncs user changes via `history.replaceState` (param removed for `all`), and dispatches `portfolio:analytics` `case_study_filtered` (`filter_tag`, `locale`) — zero PII, zero network calls; `role="group"` + localized `aria-label` pill bar with `aria-pressed` and `min-h-[44px]`, `aria-live="polite"` `font-mono tabular-nums` count, `CaseStudyCard`-identical cards, and an empty-state card with a Project 0 link plus reset-to-`All`.
  - `src/i18n/en.ts` + `src/i18n/de.ts` — additive `projects` keys: `filterGroupLabel`, `resultCountSingular`, `resultCountPlural`, `emptyTitle`, `emptyBody`, `emptyResetLabel` (DE professional _Du_, zero `:innen`, `de` still `satisfies Dictionary`).
  - `src/pages/projects/index.astro` + `src/pages/de/projekte/index.astro` — static pills + static `CaseStudyCard` list replaced by `<ProjectFilter client:visible … />`; `ProjectCardItem[]` built with pre-resolved `getLocalizedPath(locale, 'project_detail', slug)` hrefs; dark header, mint teaser, and closing bands untouched.
  - Gate green: `check` **0/0/27 hints (43 files)**, `build` **20** static pages, `lint` clean, `format:check` clean; **4 of 20** pages carry `<script>`, the other **16** stay at **0**; `ProjectFilter.*.js` referenced only by the two project pages (contains `portfolio:analytics`, `replaceState`, zero `fetch(`/`XMLHttpRequest`); SSR renders both cards + localized count; zero `client:load`, zero raw hex outside sanctioned files, zero `:innen` in `src/` and `dist/`.
- ✅ **Block 3.2 (Sub-step 3.2B) — Balanced § 25 TDDDG `ConsentBanner.tsx` (`client:idle`) + opt-in PostHog Cloud EU telemetry (`src/lib/analytics.ts`)** (branch `feat/portfolio-filter-and-consent`, 2026-12-11) — **Block 3.2 COMPLETE (3.2A + 3.2B)**
  - `package.json` + `package-lock.json`: `posthog-js@^1.458.8` added to `dependencies`.
  - `src/lib/analytics.ts` (new, SSR-safe client-only module): `jps_analytics_consent` written only on explicit Accept/Decline; `grantAnalyticsConsent` dynamically imports `posthog-js` **after** consent and initializes once with `api_host: 'https://eu.i.posthog.com'`, `autocapture: false`, `capture_pageview: false`, `disable_session_recording: true`, `persistence: 'localStorage'`, `property_blacklist: ['$ip']`, flushes ≤20 same-session buffered events, and captures `$pageview` (`locale`, `route_key`, `surface_type`); `declineOrRevokeConsent` opts out/resets and removes every `ph_*` localStorage key; `trackEvent` captures when granted, buffers while undecided, drops when denied; `initAnalyticsBridge` forwards `portfolio:analytics` events plus `[data-analytics-cta]` → `cta_clicked`, `a[href$=".pdf"]` → `cv_pdf_downloaded`, Cal.com → `cal_booking_opened` (pathname-only, zero PII).
  - `src/components/islands/ConsentBanner.tsx` (new): `client:idle`; SSR renders nothing, opens post-hydration only when no decision is stored (no storage write on open); footer `[data-open-cookie-settings]` re-opens the banner and focuses Accept (user-initiated only); fixed bottom `role="region"` dark surface with two equal-weight outlined `min-h-[44px]` actions — no dark patterns.
  - `src/i18n/en.ts` + `src/i18n/de.ts`: additive `consentBanner.privacyLinkLabel` + `ariaLabel` (DE professional _Du_, zero `:innen`).
  - `src/layouts/BaseLayout.astro`: mounts `<ConsentBanner client:idle … />` after `<Footer />` with localized `privacyHref` and guarded `PUBLIC_POSTHOG_KEY`.
  - `public/_headers`: CSP `connect-src` gains `https://eu.i.posthog.com`; all other directives byte-identical.
  - Gate green: `check` **0/0/27 hints (45 files)**, `build` **20** static pages, `lint` clean, `format:check` clean; `posthog-js` code-split into `_astro/module.*.js` referenced **only** by the ConsentBanner chunk (no page HTML, no external `<script src>`); `dist/_headers` identical to source; zero `client:load`, zero raw hex outside sanctioned files, zero `:innen`.
- 🔄 **Phase 3 — Block 3.3: interactive Data Lab island (`DataLabCalculator.tsx`)** — **next milestone**
- ✅ React islands permitted from this phase only (`client:visible` / `client:idle`; `client:load` banned) — `ProjectBriefWizard` is the first island
- ✅ Contact form endpoint (Cloudflare Worker + Turnstile) and Brevo (EU) dual delivery
- ☐ Cal.com 2-click facade integration
- ☐ § 25 TDDDG consent gate + PostHog Cloud EU (Frankfurt) opt-in analytics

## Phase 4 — Quality, Accessibility & SEO

- ☐ WCAG 2.1 AA/AAA audit against the `.clinerules/02` prohibition table
- ☐ Core Web Vitals and Lighthouse targets (performance/SEO ≥ 95, accessibility ≥ 95)
- ☐ Metadata, Open Graph, structured data, sitemap + reciprocal `hreflang` validation
- ☐ 0 KB JS core budget verification

## Phase 5 — Launch & Handover

- ☐ Cloudflare Pages production deployment and custom domain
- ☐ Security headers review (`public/_headers`)
- ☐ Bilingual content proofread (EN + professional _Du_ DE)
- ☐ Legal pages final review (§ 5 DDG, Art. 13 DSGVO, § 25 TDDDG)
- ☐ Handover documentation and v1.1 backlog (`BigQuery + dbt` attribution engine deferred)
