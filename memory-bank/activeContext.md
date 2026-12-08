# Active Context

**Last updated:** 2026-12-08
**Authoritative for:** current phase, branch, and next action.

---

## 1. Current State

| Field        | Value                                                                                                                  |
| ------------ | ---------------------------------------------------------------------------------------------------------------------- |
| Phase        | **Phase 2 — Content & Case Studies**                                                                                   |
| Block        | **Block 2.1 (Sub-steps 2.1A + 2.1B) — Bilingual Home Page** — **completed** (2026-12-08)                               |
| Branch       | `feat/home-page`                                                                                                       |
| Base commit  | `f0002ba` — `chore(deps): add @emnapi runtime packages to lockfile for Linux CI`                                       |
| Working tree | 4 files — `HeroSection` + `HomeSections` + rewritten `/` and `/de/` pages (2.1A i18n/primitive work still uncommitted) |
| Next block   | **Phase 2 — Block 2.2: Services page `/services` & `/de/leistungen`**                                                  |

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
  - Verified: 1 `<h1>` and all five band anchors per locale, reciprocal `hreflang` (`en` / `de-DE` / `x-default`) intact, `dist/` still ships **0** `.js` files, no `<script>` tags, no raw hex outside `global.css`.

## 3. What Exists in the Repository Right Now

- Full 0 KB JS global shell + typed bilingual i18n + design-system primitives are in place.
- Home-page copy for **Featured Work**, **Process**, **Production Stack**, **Architecture teaser**, and the **Closing CTA** now exists in both dictionaries and is fully rendered by `HomeSections.astro`.
- `DualRouteCard` and `MetricCard` are now rendered by the Home page (Bands 2 and 5).
- Build emits `dist/index.html` (EN, `lang="en"`) and `dist/de/index.html` (DE, `lang="de"`) with reciprocal `hreflang` and locale-correct canonical; `dist/` ships **0** `.js` files and 0 `<script>` tags.
- Verified: no raw hex outside `global.css`, no `<script>` in components/layouts, `path aliases` only, WCAG token classes only.

## 4. Immediate Next Step

**Phase 2 — Block 2.2: Services page (`/services` & `/de/leistungen`)**

1. Create the bilingual Services page rendering `t.services.*`: header (eyebrow / title / subtitle), the four transparent pricing packages (scope, deliverables, timeline, exclusions), the simple process list, and the native `<details>`/`<summary>` FAQ.
2. Compose it only from existing `ui/` primitives (`SurfaceSection`, `Button`, `Badge`) plus any new pure `.astro` primitives the block authorises — no scripts, no hex, aliases only.
3. Keep the mandatory gate green (`check` / `build` / `lint` / `format:check`) and keep `dist/` at **0** `.js` files.

## 5. Open Items / Watchlist

- Mobile drawer uses native `<details>` (0 KB JS); `aria-label` stays `menuOpen` — a `menuOpen`→`menuClose` swap is a Phase 3 enhancement.
- Footer cookie control is a semantic `<button data-open-cookie-settings>` placeholder, inert until Phase 3 consent logic.
- `site` URL in `astro.config.mjs` is the production placeholder; keep CI/CD `--site`/env config aligned.
- `README.md` is still the Astro starter readme; docs cleanup is a later block.
- `HomeSections` Band 3 renders a decorative, `aria-hidden` CSS/SVG booking-router diagram; “Charlottenburg” and “Prenzlauer Berg” are locale-invariant Berlin district names that stay out of the dictionaries by design (the flagship summary already carries the accessible description).
- German `home.*` copy was authored in Block 2.1A and needs a native-speaker proofread (already tracked in Phase 5).
- `DualRouteCard`'s accent bar and `hover:border-light-cta-bg` are decorative only; lime and mint must never become light-surface text (`.clinerules/02` P1/P2).
- The `home` copy types deliberately constrain `routeKey` to `'projects' | 'architecture'`; extend `HomeFeaturedCard` only together with `routes.ts` if a featured card ever needs another destination.
