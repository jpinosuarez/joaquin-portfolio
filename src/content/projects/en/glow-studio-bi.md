---
locale: 'en'
slug: 'glow-studio-bi'
translationSlug: 'glow-studio-bi'
order: 2
featured: true
category: 'data-analytics'
categoryLabel: 'Business Data & BI'
audienceTag: 'For growing companies & data teams'
title: 'Glow Studio — profitability, repeat-client & pricing system'
subtitle: 'Turning 36 months of raw booking records into clear profit, repeat-client, pricing, and payout dashboards — guiding a studio through expansion and a profitable exit.'
role: 'Co-Founder & Business Analytics Lead'
clientContext: 'Independent multi-service beauty studio in Argentina (2022–2025 high-inflation environment), scaled from 2 commissioned specialists to doubled workstation capacity and exited at month 36'
timeline: '36 months in production (iterative build through exit)'
summary: 'Turned 14,475 completed appointments into clear profit, repeat-client, and pricing dashboards — cutting no-shows by 59.2%, lifting repeat clients to 86.5%, and guiding a studio through expansion and a profitable exit.'
metrics:
  - value: '51.7%'
    label: 'Net operating margin'
    detail: '87.5% variable cost structure · inflation-adjusted'
  - value: '86.5%'
    label: 'Returning-client share'
    detail: 'up from 41.9% · 19-day median rebooking cycle'
  - value: '−59.2%'
    label: 'No-show rate drop'
    detail: '7.1% → 2.9% across 6 tracked quarters'
stack:
  - 'Power BI (DAX)'
  - 'Power Query (M)'
  - 'Excel'
  - 'DoyTurnos CRM'
  - 'Inflation-Adjusted Unit Economics'
---

## 1. Executive Summary

Glow Studio is the codename for a multi-service beauty studio in Argentina that my co-founder and I ran from 2022 to 2025. We opened with a shared Google Calendar and two commissioned specialists. Thirty-six months later the studio had doubled its workstation capacity, worked with up to seven specialists in parallel — 18 distinct specialists in total — and was sold at month 36 in a profitable exit.

I ran the admin, finance, and data side of the business; my co-founder led the studio floor and nail operations. That split meant I saw the business twice — once as an operating budget and once as appointment data. This case study is the analytics system I built to reconcile the two: a clear Power BI model over 14,475 completed appointments and 2,431 registered client profiles, refreshed weekly.

The system answered three questions the studio could not answer from raw exports: how much profit was real once Argentina's high inflation was stripped out, which clients actually come back, and whether expansion — more floor space or a retail line — was supported by the numbers. That last question was tested rather than assumed, and the answer shaped the exit: repeat clients reached 86.5% of appointments, no-shows fell by 59.2%, and the business held a 51.7% net operating margin after adjusting for inflation.

Privacy is a design constraint here, not a footnote. Only aggregated figures, normalized indices, and pseudonymized cohort keys enter the model. No client names, contact details, staff names, or raw peso amounts appear in this write-up.

## 2. Business Context & Stakes

The studio grew in three steps. We started as two founders with one Google Calendar and two commissioned specialists — booking by hand, reconciling payouts by hand, and learning the service mix from memory. When manual scheduling started losing money in double bookings and misrouted appointments, we moved the appointment book into DoyTurnos CRM. When demand outgrew the floor, we doubled the number of workstations. At peak the studio ran up to seven specialists in parallel, and 18 distinct specialists worked with us across the 36 months — commission-based, seasonal, and part-time — which made payroll the single most error-prone recurring process in the business.

The strategic question on the table for the 18–24 month horizon was not cosmetic. We could relocate and double the floor space, or we could keep the footprint and test a retail product add-on with a +30% revenue target. Both options needed the same evidence: what the cost structure actually looks like at scale, and which revenue line keeps clients returning. The year of data answered it. At the larger studio footprint, fixed rent stayed at just 7.0% of total expenses, while payroll and commissions moved with demand and accounted for 85.4% of expenses, followed by 5.5% taxes and 2.1% supplies. The model was fundamentally variable, so more capacity carried limited fixed risk.

The service mix made the second half of the decision even clearer. Core nail services produced 92.6% of revenue and lash and brow add-ons contributed 6.7%. The peripheral retail line never exceeded 1% of revenue, even with active upselling at the desk. The retention engine that justified doubling capacity lived in the core services and the add-ons attached to them — not in a retail shelf. That is the finding the +30% retail test needed, and it retired the hypothesis before we spent money on stock.

The macro environment added a layer most dashboards ignore. Argentina went through sustained high inflation across the whole period, and the average price of an appointment rose 11.6-fold on paper — from Index 100 to 1,158 — but most of that rise was inflation, not real growth. Any decision made on those unadjusted numbers was a decision made against an invisible trend. On top of that, the founders were preparing the business for a sale at month 36, so the operating record had to be clean, explainable, and reproducible rather than a folder of monthly spreadsheets.

## 3. Architecture Decisions & Trade-offs

Every technical choice below serves one business goal: the two people running the studio needed numbers they could trust, defend, and act on every week. Everything else was judged by that test.

**Real terms first, nominal second.** The first measure in the model is not revenue — it is deflated revenue. A 17-step Power Query branch joins monthly revenue to the official CPI and IPC consumer price index series for Argentina, rebases the series to Index 100 at the studio's opening month, and produces a monthly real-terms factor. Every P&L page then shows nominal and deflated values side by side. That single decision stopped the team from reading inflation as growth, and it is the reason the case can claim a 51.7% net operating margin without flattering the numbers.

**Seven queries, more than 90 steps, one ETL layer.** Instead of cleaning each export in a new workbook, the studio runs a single Power Query (M) layer with seven queries. The DoyTurnos CRM ingest query handles 16 steps of shaping, type enforcement, and status mapping. The clients query runs 28 steps: it deduplicates profiles across the Google Calendar era and the CRM era, isolates walk-in traffic into its own key so anonymous visits never pollute retention math — 1,357 anonymous visits, 9.4% of appointments and 8.8% of revenue — and assigns RFM tiers, which settled at 25.1% High, 56.6% Medium, and 18.3% Low. The revenue query runs 20 steps and does the unglamorous work: it consolidates 322 free-text service labels into 6 clean service families, resolves a payment-column schema drift that appeared after the CRM migration by aligning all 4 payment columns, and parses no-show flags out of raw status text. Expenses take 6 steps to split into fixed and variable lines, and commission rules take 3 steps to encode per-specialist payout splits.

**A 9-table star schema with one definition per measure.** Three fact tables carry the measurable events: Fact_Revenue at transaction grain, Fact_Expenses at monthly cost-line grain, and Fact_Monthly_Revenue as the CPI-joined monthly aggregate. Five dimensions and lookups give those facts context: Dim_Calendar, Dim_Clients plus Dim_CRM, Dim_Commission_Rules, and Dim_IPC. That is nine tables, each with a single grain and a documented key. Every KPI — margin, retention, no-show rate, commission payout, deflated ticket — is a DAX measure over that same model, which means a definition exists once and cannot drift between report pages.

**What-If pricing as a disconnected parameter, not a copy of the model.** The ninth table is deliberately disconnected: a What-If tariff simulator driven by a DAX parameter that applies a percentage change to the dynamic average price. It produces Dynamic Average Price and Dynamic Revenue without touching a single fact row, and it splits the simulated revenue using the blended 42.2% studio and 57.8% team commission structure. The team could test a price change before a Sunday payroll run and see both sides of the split immediately — the studio's margin and the specialists' payout — instead of modelling it in a second workbook that would drift from the truth.

**Excel stays the ledger; Power BI stays the decision layer.** The revenue and expense ledgers were never replaced, because Excel was already the tool the studio trusted and the accountant audited. Power Query reads them, cleans them, and reconciles them against the CRM; Power BI turns the result into decisions. The cost is visible: manual exports mean schema drift, and drift is exactly what the 20-step revenue cleanse and the reconciliation checks exist to catch. The benefit is that no one had to learn a new accounting tool to keep the business running.

**Weekly cadence, not real time.** The model refreshes on a scheduled weekly cycle, timed to the payroll run and the Monday operations review. Real-time infrastructure would have added cost and complexity without changing a single booking, pricing, or staffing decision in a studio that plans shifts a week ahead.

**The warehouse layer is deferred on purpose.** A full warehouse-side attribution stack — BigQuery plus dbt — is explicitly future roadmap work for v1.1, not part of this system. At this volume, a governed Power BI model that two operators can maintain is the more honest architecture. Naming that boundary matters: the case claims only what was actually in production, and the heavy lifting of campaign attribution waits for a data volume and a team that justify it.

The diagram below shows the full production path from raw exports to decision pages.

![Glow Studio BI four-stage ETL architecture: five raw data sources (DoyTurnos CRM, revenue and expense Excel ledgers, commission rules, official CPI/IPC index), a seven-query Power Query (M) layer with more than 90 steps, a nine-table Power BI star schema with a disconnected What-If DAX parameter, and eight decision report pages](../../../assets/projects/glow-studio-etl-architecture.svg)

## 4. Verifiable Artifacts

- A data dictionary covering all 9 tables, their grain, their keys, refresh order, and the query each column originates from.
- A query and step inventory recording the 7 Power Query (M) queries and more than 90 individual steps, so a successor can trace any number back to the transformation that produced it.
- A documented measure list with plain-language DAX definitions for net operating margin, deflated ticket, returning-client share, median rebooking cycle, no-show rate, and commission payout.
- The RFM tier logic, written down as thresholds rather than tribal knowledge, including the 25.1% High, 56.6% Medium, and 18.3% Low distribution it produced.
- The walk-in isolation rule that separates 1,357 anonymous visits (9.4% of appointments, 8.8% of revenue) from identified clients before retention is calculated.
- A commission rules table encoding per-specialist payout splits, reconciled against the 42.2% studio and 57.8% team blended structure.
- Reconciliation checks that tie appointment counts, revenue totals, and payroll payouts back to the CRM and the ledgers before any dashboard number is trusted.
- User acceptance testing with the two people who used the numbers to schedule shifts, set prices, and pay the team.
- An anonymized, aggregate KPI history that supported exit diligence — percentages, normalized indices, and cohort aggregates only, with no client-identifying data.

## 5. Business Impact & Next Steps

The clearest outcome sits in the repeat-client numbers. The returning-client share of appointments climbed from 41.9% in Q3 2022 to 67.6% by Q1 2023, held above 75% through the capacity expansion, and reached 86.5% in Q1 2025 before settling at 86.1% in Q2 2025. The aggregate view is even more pointed: 60.6% of clients have repeated, and those repeat clients generate 93.1% of registered revenue. The median rebooking cycle sits at 19 days, 86.1% of returning clients rebook within 35 days, and the most loyal 20% of clients alone account for 76.6% of registered revenue. Repeat business was not a feeling in this studio; it was a measured, weekly quantity that pricing and staffing decisions could lean on.

The no-show series shows what happens when the same data drives operations. Across six tracked quarters from Q1 2024 to Q2 2025, the quarterly no-show rate fell from 7.09% to 2.89% — a 59.2% relative drop in 18 months. Because the model already tracked how booked each workstation was, that drop translated directly into recovered chair utilization without incremental ad spend. The automated weekly commission payroll, reconciled against the same model, also eliminated payout errors, which is why the report set includes a zero-error weekly payroll split page.

![Glow Studio BI retention and operations chart: returning-client share rising from 41.9% in Q3 2022 to 86.5% in Q1 2025 across twelve quarters, and quarterly no-show rate falling from 7.09% in Q1 2024 to 2.89% in Q2 2025 across six tracked quarters](../../../assets/projects/glow-studio-retention-operations.svg)

The treasury readout mattered as much as the growth curves. The payment mix shifted from 71.9% cash at the start of the tracked window to 39.1% by the end, while bank transfers went from effectively nothing to 49.0% of collections. That is a cash-flow story before it is a convenience story: less cash on the premises, cleaner reconciliation, and a payment trail that made the exit diligence simpler. At the same time the inflation-adjusted profit-and-loss statement held a 51.7% net operating margin against a cost structure that is 87.5% variable, which is the number that made the expansion decision defensible.

The evidence retired the retail hypothesis outright. A +30% retail add-on target could not survive a service mix where peripheral retail stayed below 1% of revenue while core nail services carried 92.6% and lash and brow add-ons 6.7%. Instead of buying stock, we doubled the workstations and kept fixed rent at 7.0% of total expenses — a decision the model supported because payroll and commissions (85.4% of expenses) flex with demand. At month 36 the studio was sold with a clean, reproducible performance history that covered margins, repeat-client trends, no-show trends, payroll splits, and the inflation-adjusted revenue curve.

What I would build next is deliberately scoped:

1. A BigQuery plus dbt warehouse layer for campaign-level and channel-level attribution, the explicit v1.1 roadmap item that this system intentionally left out.
2. Demand forecasting at workstation and service-family level, so staffing plans move from a weekly review to a forward-looking schedule.
3. Cohort-level service-mix analysis across a client's full lifetime, extending the repeat-client tiers into predicted value instead of retrospective grouping.
4. Alerting thresholds on retention drift and margin drift, so the model raises the question before a monthly review does.

The constraint that stayed constant across all 36 months is the one worth repeating: every addition had to remain explainable to the two people running the studio. A dashboard nobody trusts is worse than no dashboard at all, and an analytics system that survives an exit is one whose numbers can still be defended after the founders walk away.
