# Progress

**Last updated:** 2026-12-08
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
- ☐ **Block 1.4 — Cloudflare Pages CI/CD Pipeline & GATE 1 visual audit** — **next**
- ☐ **Block 1.5 — Static bilingual home page and core sections**
- ☐ **Block 1.6 — Legal pages** (`/impressum` § 5 DDG, `/datenschutz` Art. 13 DSGVO + § 25 TDDDG)

## Phase 2 — Content & Case Studies

- ☐ Project 0 `/architecture` live meta-case
- ☐ Project 1 `Solana del Mar` (Berlin nail studio)
- ☐ Project 2 `Glow Studio BI` (Power BI & retention pipeline)
- ☐ Services, About, Contact pages (EN/DE)
- ☐ Budget selector and pricing transparency UI

## Phase 3 — Interactive Islands & Integrations

- ☐ React islands permitted from this phase only (`client:visible` / `client:idle`; `client:load` banned)
- ☐ Contact form endpoint (Cloudflare Workers + Turnstile) and Brevo (EU) delivery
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
