# AGENTS.md

This repository is governed by two directories. They are the **single source of truth** for any AI coding agent (Cline, Copilot, Cursor, or otherwise). Read them before planning or editing anything.

## 1. Read First (mandatory, every task)

1. **`memory-bank/activeContext.md`** — current phase, block, branch, and next step.
2. **`.clinerules/01-architecture-astro.md`** — Astro 7 static-first architecture, path aliases, 0 KB JS core rule, islands policy, self-hosted fonts.
3. **`.clinerules/02-design-tokens-wcag.md`** — Dual-Surface design tokens, Tailwind v4 `@theme` rules, WCAG AA/AAA prohibition table, accessibility patterns.
4. **`.clinerules/03-i18n-copy-legal.md`** — English-only code, bilingual dictionaries and routes, anti-intimidation copy rule, German legal accuracy (§ 5 DDG, Art. 13 DSGVO, § 25 TDDDG).
5. **`.clinerules/04-git-and-verification.md`** — git prohibition, execution protocol, mandatory end-of-task verification gate.

Supporting memory: `memory-bank/projectbrief.md`, `memory-bank/productContext.md`, `memory-bank/systemPatterns.md`, `memory-bank/techContext.md`, `memory-bank/progress.md`.

## 2. Non-Negotiable Rules (summary)

- **Zero truncation:** every file is written completely — no `// ... existing code`, no `TODO`/`TBD` stubs.
- **Atomic whitelist scope:** modify only the files named in the active task prompt (target 3–5 files per execution in UI blocks).
- **0 KB core JS:** `src/components/ui/` and `src/components/sections/` are pure `.astro` with no client-side JavaScript.
- **No React islands** until Phase 3; then `client:visible` / `client:idle` only (`client:load` is banned).
- **No raw hex codes outside `@theme`**; obey the WCAG prohibition table in `.clinerules/02`.
- **All code, filenames, types, comments, and commits in English**; user-facing copy only from `src/i18n/en.ts` and `src/i18n/de.ts`.
- **Git prohibition:** never run `git commit`, `git push`, `git merge`, `git rebase`, or switch/modify `main`. Read-only `git status`, `git diff`, `git log` only — propose commit messages for manual review.

## 3. Development

Start the dev server in background mode:

```
astro dev --background
```

Manage it with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## 4. Verification Gate (before finishing any task)

```
npm run check && npm run build && npm run lint && npm run format:check
```

All four must exit `0`. Then update `memory-bank/activeContext.md` and `memory-bank/progress.md`, and propose a Conventional Commit message for manual review.

## 5. Documentation

Astro docs: https://docs.astro.build — most relevant guides: [routing](https://docs.astro.build/en/guides/routing/), [components](https://docs.astro.build/en/basics/astro-components/), [framework components](https://docs.astro.build/en/guides/framework-components/), [styling / Tailwind](https://docs.astro.build/en/guides/styling/), [internationalization](https://docs.astro.build/en/guides/internationalization/).
