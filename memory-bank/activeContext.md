# Active Context

**Last updated:** 2026-12-09
**Authoritative for:** current phase, branch, and next action.

---

## 1. Current State

| Field        | Value                                                                                                                                                                                                                 |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Phase        | **Phase 2 — Content & Case Studies**                                                                                                                                                                                  |
| Block        | **Block 2.2 — Bilingual Services Page** — completed (2026-12-08); **Consultative CTA & Brief Funnel alignment** — completed (2026-12-09)                                                                              |
| Branch       | `refactor/cta-brief-funnel`                                                                                                                                                                                           |
| Base commit  | `0962049` — `Merge pull request #3 from jpinosuarez/feat/services-page`                                                                                                                                               |
| Working tree | 7 files — `src/i18n/en.ts`, `src/i18n/de.ts`, `.clinerules/01-architecture-astro.md`, `.clinerules/03-i18n-copy-legal.md`, `memory-bank/productContext.md`, `memory-bank/activeContext.md`, `memory-bank/progress.md` |
| Next block   | **Phase 2 — Block 2.3: Projects page `/projects` & `/de/projekte` + Project 0 `/architecture` & `/de/architektur`**                                                                                                   |

> **Phase 1 status:** fully completed — the earlier note that Block 1.4 was still open is superseded. Block 1.4 (Cloudflare Pages deploy pipeline + GATE 1 visual audit) is confirmed complete by the maintainer, and Phase 1 is signed off.

## 2. Completed Milestones

- **Gate 0 approved** — project foundations signed off before implementation began.
- **Block 1.1 merged to `main`** — Astro 7 base environment scaffolded (Tailwind v4, strict TS, aliases, sitemap, Fontsource trio, ESLint/Prettier, Cloudflare Pages).
- **Block 1.2 completed** — agentic governance (`.clinerules/01`–`04`, `memory-bank/`, `AGENTS.md`).
- **Block 1.3A completed** — "Precision Tech-Editorial" design system foundation: `@theme` tokens, self-hosted Fontsource imports, base accessibility CSS, and the `SurfaceSection` / `Button` / `Badge` atomic primitives (0 KB JS).
- **Block 1.3B completed** — typed bilingual i18n system + line-ending normalization (`routes.ts`, `en.ts`, `de.ts`, `utils.ts`, `.gitattributes`, Prettier `endOfLine: auto`).
- **Block 1.3C completed** — responsive, 0 KB JS global shell + bilingual verification pages:
  - `src/layouts/BaseLayout.astro` — HTML5 shell, dynamic `<title>` via `buildPageTitle`, meta description, optional `noindex`, favicon, canonical, reciprocal `hreflang` (`en` / `de-DE` / `x-default`), Open Graph + Twitter meta, accessible skip link, `<Navbar />`, `<main id="main-content">`, `<Footer />`.
  - `src/components/sections/Navbar.astro` — sticky dark header, brand wordmark + lime dot, desktop nav (5 routes) with `aria-current`, desktop `LanguageSwitcher` + primary CTA, and a CSS-only native `<details>`/`<summary>` mobile drawer (full-viewport-width panel via sticky containing block; no `<script>`).
  - `src/components/sections/Footer.astro` — 3-column dark footer (brand + Berlin badge, navigation, legal + `data-open-cookie-settings` button), bottom copyright bar.
  - `src/components/ui/LanguageSwitcher.astro` — 1-to-1 counterpart links via `getLocalizedPath`, `aria-current` on active locale, 44×44 touch targets.
  - `src/pages/index.astro` + `src/pages/de/index.astro` — bilingual verification shells exercising all three surfaces (dark / light / mint) and every atomic primitive.
- **Block 1.4 completed** — Cloudflare Pages deployment pipeline + GATE 1 visual audit signed off (confirmed by the maintainer, including the `1440px` / `375px` bilingual shell review). Phase 1 is now fully complete.
- **Block 2.1A completed** — bilingual Home page copy extensions and atomic card primitives:
  - `src/i18n/en.ts` — added the exported `HomeFeaturedCard`, `HomeProcessStep`, `HomeStackGroup` interfaces plus the `home` section (`Featured Work` with **Solana del Mar** / **Glow Studio BI** / **Project 0 — live architecture**, 3 process steps, 3 Production Stack groups, Architecture teaser, Closing CTA). Every pre-existing key is untouched; the diff is purely additive.
  - `src/i18n/de.ts` — mirrored `home` object (`satisfies Dictionary`), natural Berlin business German in the _Du_ register, anti-intimidation framing, zero legal-advice claims (_keine Rechtsberatung_).
  - `src/components/ui/DualRouteCard.astro` — 0 KB JS light-surface card primitive: accent bar (`blue` → `bg-light-cta-bg`, `violet` → `bg-light-accent-violet`), `<Badge variant="category" surface="light">`, display `<h3>`, description, highlight list with inline `aria-hidden` SVG checkmarks (`text-light-accent-green`), and a full-width `Button variant="secondary"` CTA.
  - `src/components/ui/MetricCard.astro` — 0 KB JS surface-aware metric card (`dark` / `light`): `value` in `font-mono tabular-nums`, mono uppercase `label`, optional `detail`.
- **Block 2.1B completed** (this block) — full 6-band bilingual Home page at `/` and `/de/`, 0 KB JS:
  - `src/components/sections/HeroSection.astro` — dark-surface hero: 12-column grid (copy `lg:col-span-8`, elevated trust card `lg:col-span-4`), single `<h1>`, primary/secondary CTAs to Contact + Projects, three `aria-hidden` SVG trust icons (bolt / shield-check / map-pin) in token-themed icon containers, bottom `trustStrip`.
  - `src/components/sections/HomeSections.astro` — Bands 2–6: Dual Router (`light`, `DualRouteCard` × 2), Featured Work (`mint`, full-width **Solana del Mar** flagship with a CSS/SVG two-studio booking-router diagram plus **Glow Studio BI** and **Project 0** cards), Pragmatic Process & Production Stack (`light`, 12-col split), Architecture Benchmark (`dark`, 3 × `MetricCard` + CTA), and the Deep Indigo Closing CTA band (`light`).
  - `src/pages/index.astro` + `src/pages/de/index.astro` — rewritten from the Block 1.3 verification shells to `<BaseLayout>` + `<HeroSection>` + `<HomeSections>` per locale.
- **Positioning alignment — Proposal A completed** (2026-12-08, branch `refactor/positioning-proposal-a`) — single-purpose specialist/consultant positioning applied across rules, dictionaries, Home sections, and memory:
  - `.clinerules/03-i18n-copy-legal.md` — two new guardrails under Section 3 (Anti-Intimidation & Honesty Rule): **Single-Purpose Public Positioning (Proposal A)** and the **Geographic Origin Rule**, plus two matching items in the Section 5 checklist. All German legal rules (§ 5 DDG, Art. 13 DSGVO, § 25 TDDDG, _keine Rechtsberatung_ / RDG) preserved verbatim.
  - `src/i18n/en.ts` + `src/i18n/de.ts` — values only, `Dictionary` shape unchanged: `meta.defaultDescription`, `footer.tagline`, `hero.eyebrow` / `subheadline` / `trustSignals` / `trustStrip`, `dualRouter.businessCard` (**Pillar 1 — Websites & Conversion**) and `dualRouter.techCard` (**Pillar 2 — Tracking & Analytics**), `services.header.subtitle`, the three `home.featuredCards[].audienceTag` values, `home.closingSubheadline`, and the fourth `contact.formLabels` intent/budget options. German uses standard forms (`Gründer`, `Kunden`, `Solo-Selbstständige`) without `:innen` colons; RDG disclaimers byte-identical.
  - `src/components/sections/HomeSections.astro` — Band 2: both `DualRouteCard` CTAs now route to `getLocalizedPath(locale, 'services')`, because the cards represent the two service pillars rather than two audiences.
  - `src/components/sections/Footer.astro` — verified only, no markup change: Column 1 already renders `t.hero.trustSignals[2]` (`Based in Berlin · EN / DE / ES` / `Basis in Berlin · DE / EN / ES`) with zero hardcoded strings.
  - `memory-bank/projectbrief.md` + `memory-bank/productContext.md` — **Proposal A** (single-purpose specialist voice, Berlin as operating base, remote DACH/EU scope, hiring teams via direct CV/LinkedIn entry to `/projects`, `/architecture`, `/about`) and **Proposal C** (documented long-term option to split into two independent domains/sites) recorded.

- **Block 2.2 completed** (2026-12-08, branch `feat/services-page`) — full bilingual Services page at `/services` and `/de/leistungen`, 0 KB JS:
  - `src/components/ui/ServiceCard.astro` — 0 KB JS transparent-pricing card primitive consuming `t.services.packages`: mono tabular step number + `<Badge variant="price" surface="light">` price, display `<h3>`, scope, SVG-checkmark deliverables list (`text-light-accent-green`), a `bg-light-base` metadata footer (`timeline` in `font-mono tabular-nums` + `exclusions`), and a full-width CTA (`primary` + `border-light-cta-bg shadow-sm` when `featured`, otherwise `secondary` + `border-light-border`).
  - `src/components/ui/FaqAccordion.astro` — 0 KB JS native `<details>`/`<summary>` accordion (`min-h-[56px]`, rotating `+`→`×` SVG via `group-open:rotate-45`, `open:border-light-cta-bg`), with a scoped `<style>` hiding native disclosure markers.
  - `src/pages/services.astro` + `src/pages/de/leistungen.astro` — five alternating bands (`dark` header → `light` 2-col `ServiceCard` grid with package #1 `featured` → `mint` 5-step process grid with `01`..`05` `tabular-nums` → `light` `max-w-3xl` `FaqAccordion` → `light` `bg-dark-indigo` closing callout reusing `t.home.closing*`), consuming `t.services.*` only; secondary closing CTA routes to `projects` using `t.hero.ctaSecondary` so label matches destination.
  - Gate green: `check` 0 errors / 0 warnings (24 files), `build` 4 static pages, `lint` clean, `format:check` clean, `dist/` ships **0** `.js` files and 0 `<script>` tags; reciprocal `hreflang` + `x-default` verified on both locales.

- **Consultative CTA & Brief Funnel alignment completed** (2026-12-09, branch `refactor/cta-brief-funnel`) — the cold calendar-booking CTA was retired in favour of the consultative brief funnel:
  - `src/i18n/en.ts` + `src/i18n/de.ts` — values only, `Dictionary` shape untouched: `nav.ctaPrimary`, `hero.ctaPrimary`, and `home.closingPrimaryCta` now read **"Start a project"** / **"Projekt anfragen"**; `home.closingSubheadline` now describes the 5-question brief, the upfront setup review, and the 1-business-day follow-up; `services.process.steps[0]` is now **"Quick Project Brief & Assessment Call"** / **"Projekt-Briefing & Ersteinschätzung"** (2-minute interactive brief → focused 20-minute assessment video call).
  - `.clinerules/01-architecture-astro.md` — Section 4 retitled **React Islands Policy (Phase 3 ONLY)** with the pre-authorized island registry (`ProjectBriefWizard.tsx`, `ProjectFilter.tsx`, `ConsentBanner.tsx`, `DataLabCalculator.tsx`), the native React 19 `client:visible` rule for interactive multi-step forms, and the Typeform/Tally ban (0 €/month, § 25 TDDDG, Precision Tech-Editorial UI); the Section 6 checklist carries two matching verification items.
  - `.clinerules/03-i18n-copy-legal.md` — **Consultative CTA & Brief Funnel Standard** added to Section 3, with a matching Section 5 verification item.
  - `memory-bank/productContext.md` — new §8 records the funnel and the full `ProjectBriefWizard.tsx` specification for Blocks 2.4 and 3.1.

## 3. What Exists in the Repository Right Now

- Full 0 KB JS global shell + typed bilingual i18n + design-system primitives are in place.
- Primary CTAs across the Navbar, Hero, Services header/package cards, and the Home/Services closing bands now read **"Start a project"** / **"Projekt anfragen"** and describe the 5-step consultative brief → focused 20-minute assessment call funnel; `src/components/islands/` still does not exist and the `ProjectBriefWizard.tsx` spec lives in `productContext.md` for Block 2.4 / Phase 3.
- Commercial copy now follows **Proposal A**: one specialist/consultant voice across Hero, DualRouter, Closing CTA, and Services header — no hiring or "analytics role" pitch anywhere in Home or Services copy.
- Both DualRouter cards link to the now-live Services route (`/services` / `/de/leistungen`), which renders all four transparent-pricing packages, the 5-step process, and the native `<details>` FAQ.
- Home-page copy for **Featured Work**, **Process**, **Production Stack**, **Architecture teaser**, and the **Closing CTA** now exists in both dictionaries and is fully rendered by `HomeSections.astro`.
- `DualRouteCard` and `MetricCard` are now rendered by the Home page (Bands 2 and 5).
- Build emits `dist/index.html` (EN, `lang="en"`) and `dist/de/index.html` (DE, `lang="de"`) with reciprocal `hreflang` and locale-correct canonical; `dist/` ships **0** `.js` files and 0 `<script>` tags.
- Verified: no raw hex outside `global.css`, no `<script>` in components/layouts, `path aliases` only, WCAG token classes only.

## 4. Immediate Next Step

**Phase 2 — Block 2.3: Projects (`/projects` & `/de/projekte`) + Project 0 `/architecture` & `/de/architektur`**

1. Build the bilingual Projects index rendering `t.projects.header` (eyebrow / title / subtitle), `t.projects.filterLabels` (render the labels only; no JS filtering — `client:load`/scripts are banned), the case-study cards for **Solana del Mar**, **Glow Studio BI**, and **Project 0**, and the `t.projects.viewCaseLabel` / `t.projects.blockHeadings.*` scaffolding reserved for detail pages in a later block.
2. Build Project 0 `/architecture` + `/de/architektur` rendering `t.architecture.header`, the `MetricCard` metrics, and the `t.architecture.sections` — the site's live meta-case with 0 KB JS.
3. Compose only from existing `ui/` primitives (`SurfaceSection`, `Button`, `Badge`, `MetricCard`) plus any new pure `.astro` primitives the block authorises — no scripts, no hex, aliases only.
4. Keep the mandatory gate green (`check` / `build` / `lint` / `format:check`) and keep `dist/` at **0** `.js` files.

## 5. Open Items / Watchlist

- Mobile drawer uses native `<details>` (0 KB JS); `aria-label` stays `menuOpen` — a `menuOpen`→`menuClose` swap is a Phase 3 enhancement.
- Footer cookie control is a semantic `<button data-open-cookie-settings>` placeholder, inert until Phase 3 consent logic.
- `site` URL in `astro.config.mjs` is the production placeholder; keep CI/CD `--site`/env config aligned.
- `README.md` is still the Astro starter readme; docs cleanup is a later block.
- `HomeSections` Band 3 renders a decorative, `aria-hidden` CSS/SVG booking-router diagram; “Charlottenburg” and “Prenzlauer Berg” are locale-invariant Berlin district names that stay out of the dictionaries by design (the flagship summary already carries the accessible description).
- German `home.*` copy was authored in Block 2.1A and needs a native-speaker proofread (already tracked in Phase 5).
- `DualRouteCard`'s accent bar and `hover:border-light-cta-bg` are decorative only; lime and mint must never become light-surface text (`.clinerules/02` P1/P2).
- The `home` copy types deliberately constrain `routeKey` to `'projects' | 'architecture'`; extend `HomeFeaturedCard` only together with `routes.ts` if a featured card ever needs another destination.
- Both DualRouter CTAs deep-link to the now-live `/services` / `/de/leistungen` page — keep them pointed there; do not re-point them at other routes.
- `contact.formLabels.intentOptions[3]` no longer mirrors the fourth package title (`Monthly Website Care & Conversion Retainer`): the selector now offers an advisory/collaboration path while the Services page still lists the retainer package.
- German copy touched by the Proposal A pass (`hero.*`, `dualRouter.*`, `services.header.subtitle`, `home.*`, `contact.formLabels`) joins the Phase 5 native-speaker proofread.
- The brief-funnel primary CTAs still link to the Contact route (`contactHref`); Block 2.4 will route **"Start a project"** / **"Projekt anfragen"** into `ProjectBriefWizard.tsx` once the island exists.
- `contact.calCard.*` ("Open booking calendar") and `contact.header.subtitle` still carry calendar-booking copy; they sit outside the CTA alignment whitelist and are superseded when the Contact block or Phase 3 lands.
- `home.processSteps[0]` still says "A short call" — untouched by the CTA alignment; reconcile it when the Home process copy is next revised.
