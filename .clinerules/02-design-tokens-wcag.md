# 02 — Design Tokens & WCAG

**Scope:** All styling, color, typography, motion, and accessibility decisions.
**Status:** Non-negotiable. Accessibility failures are blocking defects, not polish tasks.

---

## 1. "Precision Tech-Editorial" Dual-Surface Architecture

The site uses two fixed surfaces. There is **no global dark/light theme toggle in v1**.

| Surface             | Token colors                               | Applied to                                      |
| ------------------- | ------------------------------------------ | ----------------------------------------------- |
| **Dark Obsidian**   | `#0A0B14`, `#0E101F`, `#14034B`            | Hero, `/architecture`, Data Lab, Footer         |
| **Light Editorial** | `#F7FAF8`, `#FFFDFD`, Mint Cream `#DEE7E0` | Services, Projects, About, Contact, Legal pages |

- Surface assignment is per section and fixed by design. Do not invert surfaces, and do not implement `data-theme` switching, `prefers-color-scheme` variants, or a theme toggle.
- Components must not hardcode which surface they sit on; the surface is passed in by the section (see `memory-bank/systemPatterns.md`).

## 2. Tailwind CSS v4 `@theme` Tokens

- All design tokens — colors, typography, radii, spacing, and container widths — are declared **only** in the Tailwind CSS v4 `@theme` block in `src/styles/global.css`.
- The page shell container is **`max-w-[75rem]`**, expressed through a named container token, not repeated as an arbitrary class.
- **Raw arbitrary hex codes are banned outside `@theme`.** This means no `text-[#…]`, `bg-[#…]`, `border-[#…]`, inline `style="color:#…"`, or hex literals in `.astro` markup or component-level CSS.
- Consume color through semantic Tailwind utilities generated from `@theme` (for example `bg-surface-dark`, `text-ink-strong`) — never by pasting a hex value.
- Typography is declared as tokens (family, size scale, weight, line-height, tracking); do not hand-tune with arbitrary values where a token exists.

## 3. Hard WCAG 2.1 AA/AAA Prohibition Table (BFSG / EN 301 549)

These combinations are **forbidden** regardless of intent or design preference. Contrast ratios below are measured against the stated background.

| #   | Forbidden usage                                                                | Fails at   | Required replacement                                   |
| --- | ------------------------------------------------------------------------------ | ---------- | ------------------------------------------------------ |
| P1  | Lime `#C6FF33` as text or thin icons on light / white / Mint Cream backgrounds | **1.18:1** | **Forest Lime `#3D6600`** on light surfaces            |
| P2  | Mint `#7CE8B4` as text or thin icons on light / white / Mint Cream backgrounds | **1.49:1** | **Deep Mint `#006B4F`** on light surfaces              |
| P3  | Persian Blue `#1129D3` as text on dark backgrounds                             | **2.28:1** | Do not use as text on dark; restrict to light surfaces |
| P4  | Pure Violet `#7D39EB` for small body text on dark backgrounds                  | below AA   | **Soft Violet `#A77BFF`** (**6.46:1**)                 |

Rules derived from the table:

- Lime and Mint are **accent/decoration colors for dark surfaces only**. On light surfaces they may appear only as large fills, never as text or thin icons.
- Text on dark surfaces must satisfy **AA at minimum (4.5:1 for normal text, 3:1 for large text)**, and AAA (7:1 / 4.5:1) is the target wherever a compliant token exists.
- Every new color pairing must be contrast-checked **before** it is committed. If a required replacement is missing, add a proper `@theme` token — never paste a hex value into markup.

## 4. Mandatory Accessibility Patterns

- **Focus visibility:** every interactive element gets `:focus-visible` with **`outline: 2px solid`** and **`outline-offset: 2px`**. Never use `outline: none` without an equivalent visible replacement.
- **Touch targets:** minimum **`44x44px`** on mobile for all links, buttons, and icon controls. Expand the hit area with padding rather than shrinking the visual.
- **Numeric metrics:** all numeric/metric displays in **`JetBrains Mono`** use **`tabular-nums`** (`font-variant-numeric: tabular-nums`) so digits do not shift.
- **Reduced motion:** respect **`prefers-reduced-motion`** — disable or reduce animations, transitions, parallax, and auto-scrolling under that media query.
- **Semantics:** use real landmarks (`header`, `nav`, `main`, `section`, `footer`), one `h1` per page, ordered headings, and labelled controls. Decorative images use empty `alt`; informative images require meaningful `alt`.
- Icon-only controls require an accessible name (`aria-label` or visually hidden text).

## 5. DataViz / Media Guidelines

- **Case Study Static SVG Standard:** case-study figures under `src/assets/projects/` ship as pure XML with `viewBox="0 0 960 …"`, a minimum `12.5px` internal font size, colorblind-safe light-surface DataViz tokens (`#1129D3`, `#007A5E`, `#7D39EB`, `#C83E5B`, `#5B637A`), and `role="img"` + `aria-labelledby` + `<title>`/`<desc>`. They break out of the `max-w-3xl` prose measure inside a `max-w-5xl` figure wrapper (`[&_p:has(img)]:max-w-none`) and stay at **0 KB JS**.

## 6. Compliance Checklist

- [ ] Section uses its assigned surface; no theme toggle was introduced.
- [ ] All colors/typography/radii/container widths come from `@theme`.
- [ ] `max-w-[75rem]` container applied via token.
- [ ] No raw hex literals outside `@theme` (grep: `#[0-9A-Fa-f]{3,8}` in `src/` excluding `global.css`).
- [ ] No P1–P4 pairing is present; new pairs are contrast-checked.
- [ ] `:focus-visible` outline is `2px solid` with `outline-offset: 2px`.
- [ ] Mobile touch targets are at least `44x44px`.
- [ ] JetBrains Mono metrics use `tabular-nums`.
- [ ] `prefers-reduced-motion` is handled.
