# System Patterns

**Last updated:** 2026-12-08

---

## 1. Astro 7 Islands Architecture

- Static-first: `output: 'static'`, everything prerendered to `./dist/` for Cloudflare Pages.
- "Islands" means interactivity is isolated and opt-in. The default is **static HTML only**; a component becomes an island only when a documented requirement cannot be met with HTML/CSS.
- Islands live in `src/components/islands/` and are **prohibited until Phase 3**. When they arrive they use `client:visible` or `client:idle` only — `client:load` is banned.

## 2. 0 KB JS Core Rule

- `src/components/ui/` and `src/components/sections/` are **pure `.astro` with zero client-side JavaScript**.
- Accordions and FAQs use native `<details>`/`<summary>`; toggles and disclosure states use CSS (`[open]`, `:checked`, `:focus-within`, sibling selectors); motion is CSS `transition`/`animation` gated by `prefers-reduced-motion`.
- Consequence: the base page ships **0 KB of JavaScript**, so all layout/interaction logic must be expressible in markup and CSS. When it is not, escalate rather than add a script.

## 3. Surface-Aware Component Contract

- Every section-level component accepts a **`surface`** prop typed as:
  ```ts
  type Surface = 'dark' | 'light' | 'mint';
  ```
- The component maps `surface` to semantic token utilities (background, text, border, accent) instead of hardcoding colors. It never decides its own surface — the page/section composition does.
- Surface intent:
  - `dark` → Dark Obsidian family (`#0A0B14`, `#0E101F`, `#14034B`) — Hero, `/architecture`, Data Lab, Footer.
  - `light` → Light Editorial (`#F7FAF8`, `#FFFDFD`) — Services, Projects, About, Contact, Legal.
  - `mint` → Mint Cream (`#DEE7E0`) — light-surface accent bands.
- All colors resolve from `@theme` tokens in `src/styles/global.css`; the WCAG prohibition table in `.clinerules/02` governs which token may be used on which surface.

## 4. i18n Pattern

- Dictionaries `src/i18n/en.ts` (root `/`) and `src/i18n/de.ts` (`/de/`, professional _Du_) share one typed shape so missing keys fail at type-check/build time.
- `src/i18n/routes.ts` is the single source of truth for **1-to-1 route mapping** (EN path ↔ DE path). Navigation, the language switch, and `hreflang` all derive from it.
- **Reciprocal `hreflang`:** each page emits `hreflang="en"`, `hreflang="de"`, and `hreflang="x-default"` (→ EN), and links must be mutual. The `@astrojs/sitemap` i18n config must match `routes.ts`.
- **Zero hardcoded UI strings** in `.astro`/`.tsx` — components receive copy via props or dictionary lookups.

## 5. § 25 TDDDG Opt-in Analytics Gate

- No analytics, cookies, pixels, or third-party embeds run by default. **0 cookies / 0 PostHog EU requests before explicit opt-in.**
- Pattern: an analytics module is loaded **only after** the visitor actively consents through an equal-prominence consent UI; before consent, no script is fetched from PostHog Cloud EU (Frankfurt) or anywhere else.
- Consent is withdrawable at any time, and rejection is as easy as acceptance (no dark patterns).
- External embeds follow the same gate — for example Cal.com sits behind a **2-click facade** that loads nothing remote until the second click.
- The privacy policy at `/datenschutz` documents this behaviour under **Art. 13 DSGVO** and **§ 25 TDDDG**.

## 6. Composition Rules

- Pages compose sections; sections compose UI primitives. Dependencies point downward only (`pages → sections → ui`).
- No component in `ui/` imports from `sections/` or `pages/`; no shared mutable state across components.
- Utilities in `@lib/*` must be pure TypeScript with no DOM access.
- Styling enters only through `@theme` tokens and Tailwind utilities — never inline styles with hex values.
