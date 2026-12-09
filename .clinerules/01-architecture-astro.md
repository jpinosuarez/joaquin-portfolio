# 01 — Architecture (Astro 7)

**Scope:** Repository-wide architecture constraints. Applies to every file under `src/`.
**Status:** Non-negotiable. Blocking violations must be reported, not silently worked around.

---

## 1. Astro 7 Static-First Architecture

- Output is **`output: 'static'`** (set in `astro.config.mjs`). Do not add an SSR adapter, do not use `server` output, do not introduce runtime rendering.
- The build artifact is **`./dist/`**, deployed to **Cloudflare Pages** via `wrangler.jsonc` (`pages_build_output_dir: './dist'`).
- TypeScript runs in **strict mode** via `extends: "astro/tsconfigs/strict"`. Do not relax strictness or add `any`/`@ts-ignore` escapes without an explicit, documented reason in the same change.
- Pages live in `src/pages/`; dynamic page data must be resolved at build time (`getStaticPaths`). No client-side data fetching for page content.
- No middleware, no server actions, no API routes in this phase.

## 2. Canonical Path Aliases (mandatory)

Deep relative imports inside `src/` are **forbidden**. Always import through aliases:

| Alias           | Resolves to        | Use for                                         |
| --------------- | ------------------ | ----------------------------------------------- |
| `@/*`           | `src/*`            | Any `src/` path not covered by a narrower alias |
| `@components/*` | `src/components/*` | UI, sections, islands                           |
| `@layouts/*`    | `src/layouts/*`    | Page layouts and shells                         |
| `@i18n/*`       | `src/i18n/*`       | Dictionaries, route map, helpers                |
| `@styles/*`     | `src/styles/*`     | Global CSS and token stylesheets                |
| `@lib/*`        | `src/lib/*`        | Pure TypeScript utilities                       |

- Aliases are defined in `tsconfig.json` (`baseUrl: "."` + `paths`). Do not duplicate them in `astro.config.mjs` or anywhere else.
- Example of the required style: `import BaseLayout from '@layouts/BaseLayout.astro';`
- Example of a banned import: `import BaseLayout from '../../layouts/BaseLayout.astro';`

## 3. 0 KB Core JS Rule (hard requirement)

- Everything under **`src/components/ui/`** and **`src/components/sections/`** MUST be **pure `.astro`** files with **zero client-side JavaScript**.
- Forbidden in those directories: `<script>` tags (including `is:inline`), framework components, event handler attributes that require hydration (`onclick`, `onchange`, etc.), and any npm package that ships a runtime bundle.
- Interactions are implemented with native HTML and CSS only:
  - Accordions / FAQs: native **`<details>` + `<summary>`**.
  - Toggles, hover states, and disclosure visuals: CSS-only (`:hover`, `:focus-within`, `[open]`, `:checked` with sibling selectors).
  - Transitions and reveals: CSS `transition` / `animation` only, gated behind `prefers-reduced-motion` (see `02-design-tokens-wcag.md`).
- The core bundle budget is **0 KB of JavaScript** for all UI and section components. If a feature appears to need JS, escalate — do not add it.

## 4. React Islands Policy (Phase 3 ONLY)

- `src/components/islands/` is **strictly prohibited until Phase 3**. It must not exist yet and no React/Vue/Svelte/Preact dependency may be installed before Phase 3 is approved.
- In Phase 3 and later, islands are allowed only with:
  - **`client:visible`** or **`client:idle`** — and nothing else.
  - **`client:load` is banned** (it defeats the static-first performance budget).
- **Pre-authorized island registry (Phase 3):** the following islands are pre-approved and are expected to land in Blocks 2.4 and 3.1:
  - `ProjectBriefWizard.tsx` — the 5-step interactive project brief behind the **"Start a project"** / **"Projekt anfragen"** consultative CTAs.
  - `ProjectFilter.tsx` — label-based case-study filtering on `/projects` and `/de/projekte`.
  - `ConsentBanner.tsx` — § 25 TDDDG equal-prominence analytics consent.
  - `DataLabCalculator.tsx` — interactive Data Lab budget and benchmark calculator.
- **Native React 19 for interactive multi-step forms:** `ProjectBriefWizard.tsx` and any comparable interactive form must be built natively in React 19 and hydrated with **`client:visible`**. **Third-party form and embed tools (Typeform, Tally, and similar) are banned** — they add external runtime, break the § 25 TDDDG consent boundary, and undermine the **0 €/month** cost target and the Precision Tech-Editorial UI.
- Every future island must document in a comment why static HTML cannot satisfy the requirement.

## 5. Self-Hosted Fonts Only

- The only permitted font sources are the installed Fontsource packages, served same-origin from the build:
  - `@fontsource/plus-jakarta-sans` (display / headings)
  - `@fontsource/mulish` (body)
  - `@fontsource/jetbrains-mono` (mono / metrics)
- **Zero external requests** to Google Fonts (`fonts.googleapis.com`, `fonts.gstatic.com`) or any third-party font/CDN host.
- No `<link>` tags pointing at external font hosts and no `@import url('https://…')` in CSS.
- Font files are imported in `src/styles/global.css` or a dedicated stylesheet (Block 1.3), not per-component.

## 6. Compliance Checklist

- [ ] `output` remains `'static'`.
- [ ] `astro/tsconfigs/strict` is extended; no loose TS escapes.
- [ ] Every `src/` import uses an alias; no deep relative paths.
- [ ] `src/components/ui/` and `src/components/sections/` contain pure `.astro` files with zero JS.
- [ ] `src/components/islands/` is absent until Phase 3; only the four pre-authorized islands (`ProjectBriefWizard`, `ProjectFilter`, `ConsentBanner`, `DataLabCalculator`) may be created; no `client:load` anywhere.
- [ ] Interactive multi-step forms are native React 19 with `client:visible`; no Typeform, Tally, or comparable third-party form embeds.
- [ ] Fonts come only from the three Fontsource packages; no external font/CDN requests.
