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

## 7. Case Study Editorial & Static DataViz SVG Pattern (0 KB JS)

**Dual-width prose rhythm.** The Band 2 `<Content />` wrapper on project detail pages uses **`max-w-5xl`** (`1024px`) so figures breathe, while every prose element (`h2`, `h3`, `p`, `ul`, `ol`) stays centered at **`mx-auto max-w-3xl`** (`768px`). Figures break out of the reading measure through **`[&_p:has(img)]:max-w-none`**, then render edge-to-edge with **`[&_img]:my-8 [&_img]:w-full [&_img]:rounded-xl [&_img]:border [&_img]:border-light-border [&_img]:bg-light-card`**. Lists keep their native markers (`[&_ul]:list-disc [&_ul]:pl-6`, `[&_ol]:list-decimal [&_ol]:pl-6`) so the Markdown output stays semantically intact.

**Standalone SVG specification (`src/assets/projects/*.svg`).** Case-study diagrams are pure XML with **0 KB JS** and follow one fixed standard:

- `viewBox="0 0 960 <height>"` (1:1 desktop scale) with explicit `width`/`height` on the root.
- Minimum internal font size **`12.5px`**; headings **`22px`**; card titles **`14–15px`**.
- Universal system font stacks only: `system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif` and `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`.
- Light-surface, colorblind-safe DataViz palette (`#1129D3`, `#007A5E`, `#7D39EB`, `#C83E5B`, `#5B637A`) on `#FFFDFD` / `#F7FAF8` cards with `#CFD8D3` `1px` borders.
- Accessible by construction: `role="img"` + `aria-labelledby` pointing at a `<title>` and a `<desc>` that carries the full data story.

Raw hex is allowed **only inside these SVG assets** — never in `.astro`, `.ts`, or `.md` files.
