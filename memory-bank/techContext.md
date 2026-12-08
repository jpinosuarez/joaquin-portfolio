# Tech Context

**Last updated:** 2026-12-08
**Verification method:** `npm ls <pkg> --depth=0` against the installed `node_modules`.

---

## 1. Runtime & Toolchain

| Tool            | Version                                             |
| --------------- | --------------------------------------------------- |
| Node.js         | `>=22.23.4` (enforced via `package.json` `engines`) |
| npm             | 11.x                                                |
| Package manager | npm (single `package-lock.json`; no yarn/pnpm/bun)  |

## 2. Verified Stack Versions

### Runtime dependencies

| Package                         | Version  | Role                                 |
| ------------------------------- | -------- | ------------------------------------ |
| `astro`                         | `7.4.14` | Static site framework                |
| `@astrojs/sitemap`              | `3.7.7`  | Sitemap + i18n `hreflang` generation |
| `@fontsource/plus-jakarta-sans` | `5.3.1`  | Display / headings, self-hosted      |
| `@fontsource/mulish`            | `5.3.1`  | Body text, self-hosted               |
| `@fontsource/jetbrains-mono`    | `5.3.1`  | Mono / numeric metrics, self-hosted  |

### Build-time dependencies

| Package                       | Version   | Role                                             |
| ----------------------------- | --------- | ------------------------------------------------ |
| `tailwindcss`                 | `4.3.5`   | Design-token-driven utility CSS                  |
| `@tailwindcss/vite`           | `4.3.5`   | Tailwind v4 Vite plugin used by Astro            |
| `typescript`                  | `5.9.3`   | Strict typing                                    |
| `@astrojs/check`              | `0.9.12`  | `astro check` CLI for types and diagnostics      |
| `eslint`                      | `10.16.0` | Lint, flat config (`eslint.config.mjs`)          |
| `@eslint/js`                  | `10.0.1`  | Base ESLint recommended rules                    |
| `typescript-eslint`           | `8.75.0`  | TypeScript rules                                 |
| `eslint-plugin-astro`         | `3.2.3`   | Astro recommended config                         |
| `eslint-plugin-jsx-a11y-x`    | `0.2.1`   | Backs the `astro/jsx-a11y/*` accessibility rules |
| `globals`                     | `17.15.0` | Environment globals                              |
| `prettier`                    | `3.10.2`  | Formatting                                       |
| `prettier-plugin-astro`       | `1.1.2`   | Prettier support for `.astro`                    |
| `prettier-plugin-tailwindcss` | `0.8.1`   | Tailwind class ordering                          |

Notes:

- **No React/Vue/Svelte/Preact** is installed. Framework islands are prohibited until Phase 3 (`.clinerules/01`).
- Lint config ignores `node_modules/`, `dist/`, `.astro/`. Astro frontmatter/script blocks are linted as virtual `*.astro/*.ts` with type-aware rules disabled (`tseslint.configs.disableTypeChecked`).
- Prettier config (`prettierrc`): `singleQuote: true`, `printWidth: 100`, `trailingComma: all`, `tailwindStylesheet: './src/styles/global.css'`. `package-lock.json`, `wrangler.jsonc`, and `public/_headers` are ignored.

## 3. npm Scripts

| Script                 | Command              | Purpose                                                           |
| ---------------------- | -------------------- | ----------------------------------------------------------------- |
| `npm run dev`          | `astro dev`          | Local dev server (use `astro dev --background` in agent sessions) |
| `npm run build`        | `astro build`        | Static build into `./dist/`                                       |
| `npm run preview`      | `astro preview`      | Preview the production build                                      |
| `npm run astro`        | `astro`              | Astro CLI passthrough                                             |
| `npm run check`        | `astro check`        | Type + Astro diagnostics                                          |
| `npm run lint`         | `eslint .`           | Flat-config lint                                                  |
| `npm run format:check` | `prettier --check .` | Formatting gate                                                   |

**Mandatory end-of-task gate:** `npm run check && npm run build && npm run lint && npm run format:check` — all four must exit `0`.

## 4. Astro Configuration

- `astro.config.mjs`: `site: 'https://joaquinpinosuarez.com'`, `output: 'static'`, Tailwind via `vite.plugins`, `@astrojs/sitemap` with i18n locales `{ en: 'en', de: 'de-DE' }`.
- i18n: `defaultLocale: 'en'`, `locales: ['en', 'de']`, `routing.prefixDefaultLocale: false` → English at `/`, German at `/de/`.
- TypeScript: `extends: "astro/tsconfigs/strict"`, `baseUrl: "."`, aliases `@/*`, `@components/*`, `@layouts/*`, `@i18n/*`, `@styles/*`, `@lib/*`; excludes `dist`.

## 5. Deployment — Cloudflare Pages

- `wrangler.jsonc`: `name: "joaquin-pinosuarez"`, `compatibility_date: "2026-12-08"`, `pages_build_output_dir: "./dist"`.
- Build command `npm run build`; output directory `./dist`.
- `public/_headers` ships security and caching headers with the static output.
- `public/` also holds `favicon.svg`, `favicon.ico`, and `robots.txt`.
- No adapter and no SSR: Cloudflare serves prerendered assets only. Workers/Turnstile are used for endpoint and bot-protection logic where a later block requires it, without changing `output: 'static'`.
- Target recurring infrastructure cost: **0 €/month** (Cloudflare Pages free tier).

## 6. Constraints That Depend on This Stack

- Tailwind v4 tokens live in the `@theme` block of `src/styles/global.css` (implemented in Block 1.3). No `tailwind.config.js` in v4.
- Fonts are imported from the Fontsource packages — no Google Fonts CDN (`.clinerules/01`).
- Analytics (PostHog Cloud EU, Frankfurt) is gated behind § 25 TDDDG opt-in (`.clinerules/03`, `systemPatterns.md`).
