# Active Context

**Last updated:** 2026-12-08
**Authoritative for:** current phase, branch, and next action.

---

## 1. Current State

| Field                 | Value                                                                                                                     |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Phase                 | **Phase 1 — Foundation & Core**                                                                                           |
| Block                 | **Block 1.2 — Agentic Governance** — **completed** (2026-12-08)                                                           |
| Branch                | `chore/agentic-governance`                                                                                                |
| Base commit           | `478694a` — `chore: scaffold Astro base environment (Tailwind v4, ESLint/Prettier, Cloudflare Pages)`                     |
| Working tree at start | clean, in sync with `main`                                                                                                |
| Next block            | **Phase 1 — Block 1.3 (Sub-step 1.3A): Design System `@theme` Tokens, Self-Hosted Fontsource CSS & Atomic UI Primitives** |

## 2. Completed Milestones

- **Gate 0 approved** — project foundations signed off before implementation began.
- **Block 1.1 merged to `main`** — Astro 7 base environment scaffolded: Tailwind CSS v4 via `@tailwindcss/vite`, strict TypeScript, path aliases, `@astrojs/sitemap`, Fontsource trio, ESLint 10 flat config, Prettier with Astro + Tailwind plugins, Cloudflare Pages config (`wrangler.jsonc`, `public/_headers`).
- **Block 1.2 completed** (this block) — agentic governance established:
  - `.clinerules/01-architecture-astro.md`
  - `.clinerules/02-design-tokens-wcag.md`
  - `.clinerules/03-i18n-copy-legal.md`
  - `.clinerules/04-git-and-verification.md`
  - `memory-bank/` initialized with 6 core files
  - `AGENTS.md` replaced with a concise agent index

## 3. What Exists in the Repository Right Now

- Application code is still the Block 1.1 scaffold only: `src/pages/index.astro` (placeholder "Hello, World." page) and `src/styles/global.css` (`@import 'tailwindcss';`).
- **No** `src/components/`, `src/layouts/`, `src/i18n/`, or `src/lib/` yet — these arrive in Block 1.3 and later.
- `tsconfig.json` already defines all canonical aliases; `astro.config.mjs` already sets `output: 'static'` and the EN/DE i18n routing.

## 4. Immediate Next Step

**Phase 1 — Block 1.3 (Sub-step 1.3A): Design System `@theme` Tokens, Self-Hosted Fontsource CSS & Atomic UI Primitives**

Planned scope for 1.3A:

1. Replace `src/styles/global.css` with the Tailwind v4 `@theme` token system — Dual-Surface colors (Dark Obsidian / Light Editorial / Mint Cream), typography scale (Plus Jakarta Sans, Mulish, JetBrains Mono), radii, and the `max-w-[75rem]` container token.
2. Import the three Fontsource families (self-hosted only) and set base typography.
3. Add base accessibility CSS: `:focus-visible` outline (`2px solid`, `outline-offset: 2px`), `44x44px` touch targets, `tabular-nums` for `JetBrains Mono` metrics, and `prefers-reduced-motion` handling.
4. Create the first atomic UI primitives under `src/components/ui/` as pure `.astro` files with zero client-side JS.

Constraints that still apply in 1.3A: only whitelisted files; no React islands; no raw hex outside `@theme`; no external font requests; run the full verification gate and propose a commit message (never commit).

## 5. Open Items / Watchlist

- `src/pages/index.astro` is still the starter placeholder and will be replaced by the real bilingual home page in a later block.
- `README.md` is still the Astro starter readme; docs cleanup is scheduled for a later block.
- `site` URL in `astro.config.mjs` is the production placeholder and may move to env-driven config later.
