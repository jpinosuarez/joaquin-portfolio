# Product Context

**Last updated:** 2026-12-08

---

## 1. Product Shape

A bilingual personal studio site that doubles as a portfolio, a sales asset, and a live technical case study. The site itself is the first proof: it is built with the stack the studio sells, and it publishes its own architecture and analytics decisions.

## 2. MVP Case Study Lineup

| ID            | Case study           | Type                          | Purpose                                                                                                                                                           |
| ------------- | -------------------- | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Project 0** | `/architecture`      | Live meta-case                | The site documents its own architecture, performance budget, accessibility approach, and privacy-compliant measurement — proof of engineering depth to audience B |
| **Project 1** | **`Solana del Mar`** | Berlin nail studio website    | Conversion-focused local business case: booking flow, service clarity, mobile-first UX, measurable inquiry lift (audience A1)                                     |
| **Project 2** | **`Glow Studio BI`** | Power BI & retention pipeline | Business analytics case: cohort/retention modelling and a Power BI dashboard that turns booking data into retention decisions (audience A2 and B)                 |

### Deferred to v1.1

- **`BigQuery + dbt` attribution engine** — a full warehouse-side attribution model is explicitly **out of scope for v1**. Do not build, scaffold, or promise it in v1 copy. It is planned for **v1.1**.

## 3. Bilingual Routing

- **English** is the default locale at root **`/`**.
- **German** is served under **`/de/`**, written in professional **Du** form.
- Routing is statically generated with `prefixDefaultLocale: false` (`astro.config.mjs`).
- Every route has exactly one counterpart, defined in `src/i18n/routes.ts` (for example `/services` ↔ `/de/leistungen`), and both locales emit reciprocal `hreflang` plus `x-default`.
- All UI copy comes from `src/i18n/en.ts` and `src/i18n/de.ts` — no hardcoded strings in components.

## 4. Page Inventory (v1 target)

Root (EN) / `/de/` (DE) counterparts for: Home, Services, Projects (with the three case studies), About, Contact, Architecture (`/architecture` is Project 0), Impressum, Datenschutz.

## 5. UX Anti-Intimidation Principles

1. **Outcome-first copy.** Lead with what the visitor gets (a faster site, clearer offer, measurable inquiries), not with technology names.
2. **Plain language.** Short sentences, no jargon walls, no acronym stacking. German copy uses professional _Du_.
3. **Transparent pricing.** Show the entry offer (_Website UX, Speed & Analytics Check_ from 590 € net) and a budget selector instead of gating everything behind a form.
4. **Low-friction contact.** A short, clearly labelled contact path; no mandatory long forms, no dark patterns.
5. **Honest limits.** Never promise guaranteed rankings, revenue, or conversion numbers, and never present services as legal advice or a legal GDPR audit (_keine Rechtsberatung_, RDG).
6. **Accessible by default.** WCAG 2.1 AA minimum, AAA where tokens allow, 44×44px touch targets, visible focus, reduced-motion support.
7. **Privacy as a feature.** No cookies, no tracking requests, and no third-party embeds until explicit opt-in — and rejection as easy as acceptance.
8. **Performance as courtesy.** 0 KB core JavaScript, self-hosted fonts, and fast first paint on mobile connections.

## 6. Non-Goals for v1

- No user accounts, no CMS admin UI, no e-commerce checkout.
- No blog/content engine beyond the case studies.
- No A/B testing or behavioural analytics running by default.
- No `BigQuery + dbt` attribution engine (v1.1).
