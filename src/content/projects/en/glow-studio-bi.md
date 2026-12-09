---
locale: 'en'
slug: 'glow-studio-bi'
translationSlug: 'glow-studio-bi'
order: 2
featured: true
category: 'data-analytics'
categoryLabel: 'Data & Analytics · Business Intelligence'
audienceTag: 'For growing companies & data teams'
title: 'Glow Studio BI — retention analytics pipeline'
subtitle: 'An automated star-schema BI pipeline that turns scattered operational exports into cohort retention, CAC, LTV, and margin decisions.'
role: 'Co-Founder & Operations Lead'
clientContext: 'A growing beauty studio business where bookings, staff schedules, inventory, and marketing spend were tracked in separate exports with no shared reporting layer.'
timeline: '12 weeks: pipeline, dashboard, handover'
summary: 'An end-to-end Power BI pipeline consolidating bookings, staff utilization, inventory, and marketing spend into cohort retention, blended CAC, 12-month LTV, and service-margin reporting — used to run operations through a profitable exit.'
metrics:
  - value: '4'
    label: 'Data sources in one star schema'
    detail: 'bookings · staff · inventory · marketing spend'
  - value: '24 mo'
    label: 'Cohort retention tracked'
    detail: 'rebooking curves per client cohort'
  - value: '12-mo LTV'
    label: 'Modelled vs. blended CAC'
    detail: 'unit economics per service line'
stack:
  - 'Power BI (DAX)'
  - 'Power Query (M)'
  - 'SQL'
  - 'Excel'
  - 'Unit Economics'
---

## 1. Executive Summary

As Co-Founder & Operations Lead of a growing beauty studio business, I owned operations and the numbers behind them. Bookings, staff schedules, inventory, and marketing spend lived in four different export formats, and the monthly report was a multi-day Excel exercise that was already out of date by the time it was finished. I built the replacement: a star-schema model in Power BI, fed by Power Query (M) and SQL, with DAX measures for cohort retention, blended CAC, 12-month LTV, and service margins.

The model became the operating picture for scheduling, pricing, and paid acquisition. It answered the questions that actually drive a beauty business — which cohorts rebook, what a new client really costs to acquire, what a client is worth over twelve months, and which service lines carry the margin — without a data team. Its documented KPI history was part of the operating record the business could present during a profitable exit.

Privacy was a design constraint from day one: the model holds aggregated and pseudonymized keys only. No client names, contact details, or payment data ever enter the dashboard layer.

## 2. Business Context & Stakes

The business grew from a single location into several, with a mixed walk-in and appointment clientele. Growth exposed a data problem that a small studio can carry for a while but not scale: every system produced a useful export and none of them agreed with each other. Booking counts in the booking tool did not match revenue totals in the POS export, staff hours lived in scheduling files, inventory moved through stock spreadsheets, and marketing spend came out of the ad platforms in yet another shape.

Reporting was manual, slow, and contested. Each monthly review started with a reconciliation argument instead of a decision. Questions that should have been routine — which acquisition channel brings clients who stay, whether the newest location was cannibalizing the older one, whether a discount service was buying retention or just margin erosion — were answered with intuition because the numbers could not be produced in time.

The stakes were concrete: shift scheduling against real utilization instead of guesses, pricing and service-mix decisions backed by margin rather than revenue, and paid acquisition guarded by the relationship between blended CAC and a defensible LTV estimate. And because the founders were preparing the business for an eventual exit, they needed a clean, explainable KPI history rather than a folder of one-off spreadsheets.

## 3. Architecture Decisions & Trade-offs

**A star schema, not a folder of reports.** The model separates measurable events from descriptive context: a fact table at booking and transaction grain, joined to dimensions for date, client cohort (pseudonymized key), service, staff member, location, acquisition channel, and campaign. Every KPI is then a measure over the same grain instead of a new spreadsheet formula. The cost is up-front modelling discipline; the benefit is that a metric definition exists once and cannot drift between reports.

**Power Query (M) as the ETL layer, SQL where it earns its place.** Most cleanup — inconsistent export formats, duplicate bookings, date normalization, type enforcement — happens in Power Query, which keeps the transformation visible to anyone who opens the file. SQL is used for the heavier joins and aggregations where M becomes slow or fragile. The trade-off is two transformation tools instead of one; the boundary is documented in the data dictionary so a successor knows exactly where each rule lives.

**DAX measures for the decisions that matter.** Cohort retention is calculated on rolling monthly cohorts with rebooking curves rather than a single churn number. Blended CAC is total acquisition spend divided by new clients acquired in the period. Twelve-month LTV is margin contribution, not revenue, because revenue flatters a discount-heavy service mix. Service margin and staff utilization complete the operational set. Each measure is defined once and documented in plain language.

**Excel kept intentionally as the scenario layer.** Pricing changes and staffing scenarios live in a controlled unit-economics workbook that reads the same aggregates. Operators can model a price change without touching the BI model, and every stakeholder already understands the tool. Two tools instead of one is a deliberate cost: the reporting layer stays governed, and the scenario layer stays accessible.

**No custom warehouse and no warehouse-side attribution in this phase.** A multi-touch attribution engine — for example a warehouse layer built with BigQuery and dbt — was explicitly out of scope at this stage. The business needed reporting that operators own and can maintain, not a data platform with its own roadmap and cost. Campaign-level attribution remains the natural next layer once volume justifies it.

**Refresh cadence matched to the decision rhythm.** The model refreshes on a scheduled daily and weekly cycle rather than in real time. Real-time infrastructure would have added cost and complexity without changing a single scheduling or pricing decision.

**Privacy by design.** Only aggregated figures and pseudonymized cohort keys enter the model. Dashboards expose no names, contact details, or payment data, and the row-level source files remain in controlled storage.

## 4. Verifiable Artifacts

- A data dictionary covering tables, columns, grain, refresh schedule, and where each transformation rule lives.
- A documented measure list with plain-language definitions for cohort retention, blended CAC, 12-month LTV, service margin, and staff utilization.
- Reconciliation checks that tie booking counts and revenue totals back to the source systems before any dashboard number is trusted.
- User acceptance testing with the operations stakeholders who use the numbers to schedule, price, and buy media.
- Handover documentation that lets a successor refresh, extend, and explain the model without rebuilding it.
- An anonymized, aggregate KPI history that supported exit diligence — no client-identifying data was included.

## 5. Business Impact & Next Steps

The pipeline changed the operating conversation. Scheduling moved from intuition to utilization data, so shifts were planned against demand instead of habit. Retention levers — rebooking prompts, service bundles, follow-up timing — could be evaluated by cohort instead of by gut feel. Paid acquisition was held to a guardrail: blended CAC against a margin-based LTV estimate, per channel. And margin visibility per service line made it possible to question a popular but thin-margin offer with numbers on the table. The documented KPI history became part of the operating record during the profitable exit.

If the work had continued, the next steps were clear:

1. Automated refresh with alerting when retention or margin drifts beyond agreed thresholds.
2. Campaign-level attribution, which requires a warehouse layer and was consciously deferred.
3. Extending the cohort model into service-mix analysis over a client lifetime.

The important constraint stayed the same throughout: every addition had to remain explainable to operators, because a dashboard nobody trusts is worse than no dashboard at all.
