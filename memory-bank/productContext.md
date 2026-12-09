# Product Context

**Last updated:** 2026-12-09

---

## 1. Product Shape

A bilingual personal studio site that doubles as a portfolio, a sales asset, and a live technical case study. The site itself is the first proof: it is built with the stack the studio sells, and it publishes its own architecture and analytics decisions.

## 2. MVP Case Study Lineup

| ID            | Case study           | Type                          | Purpose                                                                                                                                                           |
| ------------- | -------------------- | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Project 0** | `/architecture`      | Live meta-case                | The site documents its own architecture, performance budget, accessibility approach, and privacy-compliant measurement — proof of engineering depth to audience B |
| **Project 1** | **`Solana del Mar`** | Berlin nail studio website    | Conversion-focused local business case: booking flow, service clarity, mobile-first UX, measurable inquiry lift (audience A1)                                     |
| **Project 2** | **`Glow Studio BI`** | Power BI & retention pipeline | Business analytics case: cohort/retention modelling and a Power BI dashboard that turns booking data into retention decisions (audience A2 and B)                 |

The case studies double as the natural landing points for hiring conversations: recruiters and tech leads arrive via direct CV/LinkedIn links that point at `/projects`, `/architecture` (Project 0), and `/about`. The commercial pages (`/`, `/de/`, `/services`) never advertise a role — see [Proposal A](#71-proposal-a--consultant--specialist-first-active).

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
9. **One public voice.** Home and Services sell the two specialist pillars (Websites & Conversion, Tracking & Business Analytics) only; hiring conversations start from the CV/LinkedIn link, never from a commercial headline.

## 6. Non-Goals for v1

- No user accounts, no CMS admin UI, no e-commerce checkout.
- No blog/content engine beyond the case studies.
- No A/B testing or behavioural analytics running by default.
- No `BigQuery + dbt` attribution engine (v1.1).

## 7. Strategic Positioning & Long-Term Option

### 7.1 Proposal A — Consultant / Specialist First (active)

- **What the product is.** A bilingual personal studio site that presents **one specialist/consultant identity** across Home (`/`, `/de/`) and Services (`/services`, `/de/leistungen`), organised around two complementary commercial pillars:
  1. **Websites & Conversion** — conversion-focused, fast, accessible sites with a clear offer and transparent pricing.
  2. **Privacy-Friendly Tracking & Business Analytics** — EU-hosted, cookieless-first measurement plus Power BI / Looker Studio dashboards that turn traffic into decisions.
- **How Home expresses it.** The Hero, the DualRouter cards, and the Closing CTA sell those pillars only. Both DualRouter cards point at the Services route because they describe the two service pillars, not two audiences.
- **How hiring is served.** Tech hiring managers are addressed organically: direct CV/LinkedIn links land on `/projects`, `/architecture` (Project 0), and `/about`. No full-time-employment pitch appears in Home or Services copy.
- **Where Berlin sits.** Berlin is the operating base and German-compliance trust signal (_"Based in Berlin · Remote across DACH & EU"_), never a restriction on who can buy: DACH/EU remote clients are explicitly included in every commercial headline, service description, and meta description.

### 7.2 Proposal C — Two-Site Split (documented option, not built)

- Splitting into **two independent domains/sites** is a documented long-term option, deliberately **not** implemented in v1. It becomes relevant only if:
  - a **full-time tech role is accepted later**, separating the commercial studio site from the personal engineering portfolio, or
  - a **dedicated web-studio brand scales independently** from the personal analytics/engineering identity.
- Keeping one domain for v1 preserves consolidated search authority, the 0 €/month cost target, and the cross-reinforcement between the two pillars.
- The technical seam for a future split already exists: `src/i18n/routes.ts` (1-to-1 route map) and the shared `Dictionary` shape let a second site reuse the same typed contract with a reduced route map.

## 8. Consultative CTA & Interactive Brief Funnel (v1 alignment)

- **Funnel.** The cold calendar-booking CTA is retired. Every primary CTA reads **"Start a project"** (EN) / **"Projekt anfragen"** (DE) and opens a **5-step interactive project brief** (about 2 minutes). The consultant reviews the visitor's current website and stated goals beforehand, then holds a **focused 20-minute assessment video call** on initial findings and next steps, and follows up within **1 business day**.
- **Where the copy lives.** `nav.ctaPrimary`, `hero.ctaPrimary`, `home.closingPrimaryCta`, and `home.closingSubheadline` in `src/i18n/en.ts` / `src/i18n/de.ts`; Step 1 of the Services methodology (`services.process.steps[0]`) describes the brief plus the assessment call in both locales.
- **`ProjectBriefWizard.tsx` specification.**
  - Location: `src/components/islands/ProjectBriefWizard.tsx` — the first pre-authorized island from the Phase 3 registry in `.clinerules/01`.
  - Implementation: **native React 19**, hydrated with **`client:visible`** (never `client:load`), strict TypeScript, alias-only imports.
  - Steps: exactly **5 steps** in Precision Tech-Editorial UI, with visible progress, 44×44 px touch targets, `prefers-reduced-motion` support, and a labelled success state.
  - Cost: **0 €/month** — no SaaS subscription and no third-party embed (**Typeform, Tally, and similar are banned**).
  - Privacy: **§ 25 TDDDG compliant** — no third-party request and no cookie happens before the visitor interacts or consents; the brief posts only to the first-party Cloudflare endpoint planned for the Contact block (Turnstile plus Brevo EU delivery).
  - Landing point: entry wiring in **Block 2.4** (Services funnel entry) and first island implementation in **Phase 3 / Block 3.1**.
