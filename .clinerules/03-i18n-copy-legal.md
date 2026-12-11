# 03 — i18n, Copy & Legal

**Scope:** Language of the codebase, bilingual routing, user-facing copy, and German legal pages.
**Status:** Non-negotiable. Legal copy errors are release-blocking.

---

## 1. Language Rule — English Everywhere in Code

- **100% English** for: source code, filenames, folder names, TypeScript type/interface names, code comments, JSDoc, test names, and commit messages.
- Only **user-facing copy** may be German — and that copy lives exclusively in the German dictionary, never inline in components.
- Do not create German-language identifiers (`startseite.astro`, `datenschutzDaten`, `const impressum`) — instead use English identifiers with German content sourced from `de.ts`.

## 2. i18n Architecture

- **Zero hardcoded user-facing strings** in `.astro` or `.tsx` files. Every visible label, heading, paragraph, button, alt text, `aria-label`, and meta description comes from a typed dictionary.
- Dictionaries:
  - **`src/i18n/en.ts`** — English, served at root **`/`** (default locale).
  - **`src/i18n/de.ts`** — German, served at **`/de/`**, written in professional **Du** form.
- Both dictionaries must share the same typed shape so a missing key fails at build/type-check time. Prefer a shared `Dictionary` type derived from `en.ts` and asserted on `de.ts`.
- **`src/i18n/routes.ts`** holds the **1-to-1 route mapping** between English and German paths (for example `/services` ↔ `/de/leistungen`). Every page has exactly one counterpart; the mapping is the single source of truth for navigation and language switching.
- **Reciprocal `hreflang`:** every page emits `<link rel="alternate" hreflang="en" …>` and `<link rel="alternate" hreflang="de" …>` plus `x-default` pointing at the English route. Links must be reciprocal (EN links to DE and DE links to EN). The sitemap integration (`@astrojs/sitemap` i18n config) must stay consistent with `routes.ts`.
- Locale routing is configured in `astro.config.mjs` (`defaultLocale: 'en'`, `locales: ['en', 'de']`, `prefixDefaultLocale: false`). Do not change it without an approved task.

## 3. Anti-Intimidation & Honesty Rule

- Hero and Route A copy must stay **approachable and outcome-focused** for: Berlin freelancers (_Solo-Selbstständige_), local businesses, and early startups.
- Tone: plain language, concrete outcomes (faster site, clearer offer, measurable conversions), no jargon walls, no fear-based urgency, no "SEO domination" style claims.
- **Never offer or promise formal legal advice or legal GDPR audits.** This is _keine Rechtsberatung_ — the German Legal Services Act (**RDG**) reserves legal advice to lawyers. Copy may describe privacy-friendly implementation and documentation of technical measures; it must not present results as legal certification, legal review, or legal compliance sign-off.
- Never promise specific rankings, revenue figures, or guaranteed conversion percentages.
- **Single-Purpose Public Positioning (Proposal A):** Home (`/` and `/de/`) and `/services` must maintain a single specialist/consultant voice—never pitch full-time employment in the Hero, DualRouter cards, or Closing CTA. Tech hiring managers are addressed organically via `/projects`, `/architecture`, and `/about`.
- **Geographic Origin Rule:** Never restrict the commercial offer to _"in Berlin"_ in headlines, meta descriptions, or service descriptions; frame Berlin strictly as the operating base (_"Based in Berlin · Remote across DACH & EU"_) and as a German-compliance trust signal.
- **Consultative CTA & Brief Funnel Standard:** The cold calendar-booking CTA is retired. Primary CTAs use **"Start a project"** (EN) / **"Projekt anfragen"** (DE) and flow into a **5-step interactive project brief** — a native React 19 island (`client:visible`, 0 €/month, zero third-party embeds such as Typeform/Tally under § 25 TDDDG) — followed by a **focused 20-minute assessment video call**; the brief lets the consultant review the setup beforehand and follow up within 1 business day. Present the brief as low-friction and outcome-focused, never as a gate.

### Editorial Clarity & Progressive Disclosure (Two-Layer Copy Standard)

Every user-facing string is written in **two deliberate layers**, and both layers live in `src/i18n/en.ts` / `src/i18n/de.ts` — never inline in markup.

**Tone of voice — "Clear, Approachable & Empirical Senior Consultant".** Speak like a trusted partner explaining business outcomes over coffee in Berlin: direct, warm, concrete, and jargon-free. Never sound like an engineering manual in first-layer copy, and never use empty agency hype ("10x", "skyrocket", "rockstar", "dominate").

**Layer 1 — The 5-Second Rule (plain-language layer).**

- Applies to: page titles, subtitles, card labels and card copy, filter labels, process-step titles, wizard/onboarding copy, CTAs, `meta.defaultDescription`, and `footer.tagline`.
- Test: a non-technical founder, local business owner, or HR/Product recruiter must understand in **under 5 seconds** _what problem is solved, for whom, and what concrete outcome it produces_.
- Unexplained acronyms and engineering jargon are banned from this layer (`CRO`, `Conversion-focused`, bare `UX`, bare `BI`, `LTV/CAC`, `RFM`, `CPI`, `static-first`, `0 KB core JS`, `Core Web Vitals`, `funnel`).
- Mandatory replacements:

| Banned in Layer 1                                                                                    | Required replacement                                                                                      |
| ---------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `CRO` / `Conversion-focused`                                                                         | **"Built to bring inquiries & bookings"** / **"Auf Anfragen & Buchungen ausgelegt"**                      |
| `0 KB core JS` / `static-first` in headlines and cards                                               | **"Loads almost instantly on mobile"** / **"Lädt auf dem Smartphone fast sofort"**                        |
| `Anti-drop-off booking router`                                                                       | **"Guided two-studio booking flow"** / **"Geführte Buchung für zwei Standorte"**                          |
| `Core Web Vitals speed` (Services Package #1)                                                        | **"mobile loading speed"** / **"mobile Ladezeit"**                                                        |
| `Star-schema BI` / `retention analytics pipeline` / `CPI-deflated P&L` / `RFM cohorts` on Home cards | **"Profitability, repeat-client & pricing system"** / **"System für Rentabilität, Stammkunden & Preise"** |
| `BI dashboards`                                                                                      | **"clear business dashboards"**                                                                           |
| `GDPR-ready`                                                                                         | **"privacy-compliant"** / **"datenschutzkonform"**                                                        |
| `funnel` (in consumer-facing simulators)                                                             | **"website"**                                                                                             |

- An acronym may stay only when it is expanded or immediately glossed (for example "mobile loading speed (Core Web Vitals)").

**Layer 2 — Technical Proof (progressive disclosure layer).**

- Applies to: case-study detail sections 3–4, `/architecture` metrics, stack tags and the telemetry table, stack pills, and the legal pages.
- Technical terminology is allowed and expected here — but every term must carry clear context or a plain-language label, and the raw `0 KB` proof belongs here, never as a Layer-1 headline or card claim.
- Layer 2 never replaces honest measurement: this is where the verifiable evidence lives, not where marketing claims are parked.

**Stack Honesty Rule.** `home.stackGroups` lists **only verified, active tools** actually used on delivered work. Speculative, unverified, or roadmap-only items (for example `GTM Server-Side`, `Consent Mode v2`, or the v1.1 `BigQuery + dbt` layer) must never appear.

## 4. German Legal Accuracy

### `/impressum` (Legal Notice)

- Cites **§ 5 DDG** (Digitale-Dienste-Gesetz) — the current statutory basis.
- **Never** cite the obsolete **§ 5 TMG**.
- **Never** use the deprecated **EU-OS** (EU Online Dispute Resolution) link — that platform was discontinued and must not appear.
- Discloses the **full civil name: Dante Joaquín Pino Suárez**.
- Everywhere outside the legal notice (site brand, headings, metadata, social handles), the public brand name is **Joaquín Pino Suárez**. Do not expose the full civil name outside `/impressum` unless legally required.

### `/datenschutz` (Privacy Policy)

- Compliant with **Art. 13 DSGVO** (GDPR information obligations) and **§ 25 TDDDG** (cookie/terminal-equipment access consent).
- States and honours: **0 cookies** and **0 PostHog EU requests before explicit opt-in**. No analytics, no tracking pixels, no fingerprinting, no third-party requests until the user actively consents.
- Rejection must be as easy as acceptance (equal prominence, no dark patterns), and consent must be withdrawable.
- Processors disclosed with legal basis, purpose, retention, and EU data location (for example PostHog Cloud EU in Frankfurt).

## 5. Compliance Checklist

- [ ] All identifiers, filenames, comments, and commit messages are English.
- [ ] No user-facing string is hardcoded in `.astro`/`.tsx`.
- [ ] `en.ts` and `de.ts` share one typed shape; `de.ts` uses professional _Du_.
- [ ] `routes.ts` provides a 1-to-1 EN↔DE route mapping used by nav and language switch.
- [ ] Reciprocal `hreflang` + `x-default` emitted on both locales.
- [ ] Hero/Route A copy is approachable, outcome-focused, and free of guaranteed claims.
- [ ] Home (`/`, `/de/`) and `/services` keep a single specialist/consultant voice; no full-time-employment pitch in the Hero, DualRouter, or Closing CTA (Proposal A).
- [ ] Primary CTAs use "Start a project" / "Projekt anfragen" and route into the 5-step native project brief; no cold calendar-booking CTAs remain on Navbar, Hero, or Home/Services closing bands.
- [ ] No commercial offer is restricted to _"in Berlin"_; Berlin appears only as the operating base / trust signal (Geographic Origin Rule).
- [ ] No legal advice or GDPR-audit promise anywhere (_keine Rechtsberatung_, RDG).
- [ ] `/impressum` cites **§ 5 DDG** only, shows the full civil name, and has no TMG or EU-OS references.
- [ ] `/datenschutz` cites **Art. 13 DSGVO** + **§ 25 TDDDG** with 0 cookies / 0 PostHog requests before opt-in.
- [ ] Layer-1 copy (titles, subtitles, cards, filter labels, process steps, wizard, meta, footer tagline) passes the 5-second rule with no unexplained acronyms or jargon.
- [ ] Layer-2 technical depth stays in case-study sections 3–4, `/architecture` metrics/tags/telemetry, stack pills, and legal pages, always with plain-language context.
- [ ] `home.stackGroups` lists only verified, active stack tools (no speculative or roadmap items).
