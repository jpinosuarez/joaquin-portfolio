# Project Brief

**Last updated:** 2026-12-08
**Owner:** Joaquín Pino Suárez (Berlin, Germany)

---

## 1. Core Identity

- **Public brand name:** **Joaquín Pino Suárez** — used in the site brand, navigation, headings, metadata, social handles, and everywhere except legal documents.
- **Legal civil name:** **Dante Joaquín Pino Suárez** — disclosed only in the legal notice (`/impressum`) as required by German law.
- **Location:** Berlin, Germany. Operating as a freelancer (_Solo-Selbstständige_) serving the Berlin and DACH market, with English as the default language and German as the primary local language.
- **Site domain:** `https://joaquinpinosuarez.com` (configured as `site` in `astro.config.mjs`).

## 2. T-Shaped Positioning

Depth in two connected disciplines, breadth across the web stack:

- **Vertical depth — Conversion Web Design:** fast, accessible, editorial-grade websites engineered for measurable conversion rather than decoration.
- **Vertical depth — Privacy-Friendly Tracking & Business Analytics:** cookieless-first measurement, EU-hosted analytics, and dashboards that turn traffic into business decisions.
- **Horizontal breadth:** Astro/Tailwind front-end, Cloudflare edge hosting, TypeScript tooling, BI reporting (Power BI), and data pipelines.
- The two depths reinforce each other: the site is the proof of the design skill, and the analytics layer is the proof of the measurement skill.

## 3. Target Audiences

| ID     | Audience                                     | Primary need                                                                            |
| ------ | -------------------------------------------- | --------------------------------------------------------------------------------------- |
| **A1** | Solo freelancers & local businesses (Berlin) | A credible, fast website with clear offers and transparent pricing; no agency overhead  |
| **A2** | KMUs & startups (Berlin/DACH)                | Conversion-focused redesign, privacy-compliant tracking, and reporting they can act on  |
| **B**  | Berlin tech & data hiring teams              | Evidence of production-grade engineering, accessibility discipline, and analytics depth |

## 4. Hybrid Price Transparency

- Entry offer: **`Website UX, Speed & Analytics Check` — from 590 € net**, a fixed-scope audit covering UX friction, Core Web Vitals, accessibility, and analytics readiness.
- A **budget selector** lets visitors self-qualify their project range instead of requesting a custom quote blind.
- Pricing is presented as ranges and starting points, never as hidden "contact us" pricing. Transparency is a conversion feature, not a concession.
- Copy must respect the _Anti-Intimidation & Honesty Rule_ (see `.clinerules/03-i18n-copy-legal.md`) — no guaranteed rankings or revenue claims, and no legal advice (_keine Rechtsberatung_, RDG).

## 5. Zero-Euro-per-Month Stack (0 €/month)

The site must run at **0 € recurring infrastructure cost** for v1:

| Layer          | Choice                                 | Notes                                                                                     |
| -------------- | -------------------------------------- | ----------------------------------------------------------------------------------------- |
| Hosting / edge | **Cloudflare Pages**                   | Static output from `./dist/`, free tier                                                   |
| Serverless     | **Cloudflare Workers**                 | Free tier; used for form/endpoint logic when needed                                       |
| Bot protection | **Cloudflare Turnstile**               | Free, privacy-friendly CAPTCHA alternative                                                |
| Email          | **Brevo (EU)**                         | EU-hosted transactional mail, free tier                                                   |
| Scheduling     | **Cal.com (external, 2-click facade)** | Loaded behind an explicit two-click facade; no third-party request before the user clicks |
| Analytics      | **PostHog Cloud EU (Frankfurt)**       | EU data residency, gated behind § 25 TDDDG opt-in (see `.clinerules/03`)                  |

Rules: no paid SaaS required for v1; no third-party script may load before explicit consent; the Cal.com facade must not fetch remote resources until the click.

## 6. Success Criteria for v1

- Lighthouse performance and SEO at or above 95 on mobile, accessibility at or above 95.
- **0 KB** client JavaScript in UI and section components (see `.clinerules/01`).
- Fully bilingual EN/DE with reciprocal `hreflang` and 1-to-1 routes.
- Legal pages (`/impressum`, `/datenschutz`) accurate under **§ 5 DDG**, **Art. 13 DSGVO**, and **§ 25 TDDDG**.
- 0 cookies and 0 tracking requests before opt-in.
