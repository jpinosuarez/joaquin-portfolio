---
locale: 'en'
slug: 'solana-del-mar'
translationSlug: 'solana-del-mar'
order: 1
featured: true
category: 'web-cro'
categoryLabel: 'Websites & Booking · Bilingual EN/DE'
audienceTag: 'For solo founders & local businesses'
title: 'Solana del Mar — bilingual website & guided two-studio booking'
subtitle: 'A fast, bilingual website with a guided two-studio booking flow — one clear path to book at either location of a Berlin nail artist.'
role: 'Independent Web Developer & Website Consultant'
clientContext: 'A Berlin nail artist running two studios in Charlottenburg and Prenzlauer Berg, with a mixed walk-in and appointment clientele and no in-house technical team.'
timeline: '4 weeks (architecture, design & staging)'
summary: 'A fast, bilingual website that guides clients to the right studio — two locations, one clear path to book — and gives a solo founder a low-maintenance presence she can keep.'
metrics:
  - value: '2 studios'
    label: 'Guided two-studio booking flow'
    detail: 'Charlottenburg & Prenzlauer Berg'
  - value: '0 KB'
    label: 'Client-side JavaScript (core pages)'
    detail: 'only booking and gallery modules load where used'
  - value: 'EN / DE'
    label: 'Bilingual site with structured data'
    detail: 'self-hosted fonts · § 5 DDG ready'
stack:
  - 'Astro'
  - 'TypeScript'
  - 'Tailwind CSS'
  - 'React Islands'
  - 'Cloudflare'
repoUrl: 'https://github.com/jpinosuarez/solanadelmar-web'
---

## 1. Executive Summary

Solana del Mar is a Berlin nail studio run by a solo founder across two locations: Charlottenburg and Prenzlauer Berg. Before this rebuild, the studio's web presence was a link-in-bio page — one generic link, no price transparency, and a booking destination that never asked which studio the client meant. For a small business, that ambiguity was expensive. Clients booked the wrong location, the founder spent hours rebooking them by hand, and there was no way to see where interest turned into a confirmed appointment.

The rebuild is a fast, bilingual website. Every page is delivered as a finished page straight from the server, so it opens quickly even on a phone, and the only interactive pieces are two small modules — a guided booking dialog and a portfolio gallery — that load only where they are used. The project is about 90% complete and staged for launch. What is left is operational rather than technical: swap the placeholder photos for the studio's real work, deploy, and the site is live.

## 2. Business Context & Stakes

The studio serves two audiences that behave differently. Local clients usually discover the studio on Instagram and arrive on a phone, ready to book if the next two taps are obvious. International and English-speaking clients need exactly the same clarity in English. Both groups hit the same bottleneck: two studios, one brand, and a booking flow that never distinguished between the locations.

The stakes for a solo operator are time and reputation. A missed or misrouted booking is not an abstract number — it is a lost hour of billable work and a client who already sat in the wrong part of town. The first impression happens on a phone browser in a few seconds, often on a mobile connection, so how fast the page loads and how clear it is matter more than visual spectacle. At the same time, the founder has no appetite for content-management software, no in-house technical team, and no budget for a monthly website retainer. The build therefore had to be something she could leave alone for months, update through a documented rebuild flow, and still look intentional when a new service or price appears.

Those constraints set the brief: ship a four-week build, keep running costs close to zero, make the two locations unmistakable, and give the studio a bilingual presence that first-time visitors (and search engines) can understand at a glance.

## 3. Architecture Decisions & Trade-offs

Five decisions shaped the build. Each was chosen against a specific constraint from the brief, and each carries a visible cost the client accepted up front.

**A static Astro core instead of an app shell.** Content pages are pre-rendered at build time and ship as plain HTML. On a mobile connection, the studio's services, prices, location details, and opening hours are readable before any JavaScript arrives, and static hosting is effectively free at this size. The trade-off is that a content update means a rebuild and deploy rather than a login and a click. For a studio that changes prices and services a few times a year, that trade is clearly worth it; the update flow is documented so the founder — or any future developer — can repeat it without guessing.

**Two selective islands in the client's repository.** `BookingRouterModal` and `PortfolioGallery` belong to the client's own codebase (`jpinosuarez/solanadelmar-web`), not to this portfolio site. They are hydrated only where interaction genuinely adds value. The router asks two questions — which studio and which service — and then sends the visitor straight to the correct booking destination. This is the one place where a static link cannot solve the problem, because the answer depends on the visitor's choice. The gallery opens full-size portfolio images on demand instead of loading every photo on first paint. Everything else, including the service catalog and pricing, is static markup. A page-wide framework would have added runtime cost to pages that never needed it.

**Self-hosted fonts.** The display, body, and mono families are served from the same origin as the page through Fontsource packages. There is no request to Google Fonts, no third-party font CDN, and no render-blocking stylesheet from another host. The benefit is twofold: predictable, fast rendering, and no third-party connection before the visitor consents to anything.

**Structured `HealthAndBeautyBusiness` JSON-LD.** The site publishes both studio locations, opening hours, the service catalog, and bilingual `inLanguage` declarations as structured data. Search and mapping surfaces can distinguish the two locations and understand the offer without guessing from page copy.

**German compliance readiness, described honestly.** The build reserves the Impressum and Datenschutz routes and keeps the site cookie-free and embed-free by default, so the legal texts can name the responsible party and describe the technical measures that are actually in place. That is a description of technical implementation, not formal legal advice — _keine Rechtsberatung_. The final texts still need review against the operator's real setup.

**Accepted trade-offs at a glance:**

- Static content over a CMS: near-zero running cost and speed, in exchange for a documented rebuild for edits.
- A tailored booking router over a generic booking page: the location question is solved inside the studio's own flow, in exchange for owning a small piece of interaction code.
- Two islands over a full app: 0 KB of core page JavaScript, in exchange for accepting that interaction is deliberately rare.

## 4. Verifiable Artifacts

The work can be inspected rather than taken on trust:

- The public repository at `github.com/jpinosuarez/solanadelmar-web` contains the full Astro project, both islands, and the content update guide.
- Build verification confirms that pre-rendered content pages ship 0 KB of JavaScript; the islands are the only client-side code and load only where mounted.
- A Core Web Vitals baseline is recorded in the repository so the launch can be compared against a known starting point.
- An accessibility pass covers focus-visible outlines, 44×44 touch targets, reduced-motion handling, labelled controls, and semantic landmarks.
- Bilingual integrity is verified: reciprocal `hreflang`, `x-default`, a sitemap, and a language switch that always reaches the counterpart page.
- Structured data is validated with standard structured-data tooling.
- The project is staged, not live: production deployment is the final step and is waiting on the real-photo replacement. The repository README states the current status plainly.

## 5. Business Impact & Next Steps

For a solo founder, the architecture does two useful things. First, it removes the most expensive kind of confusion a booking page can create: a visitor now answers "which studio?" once, explicitly, and lands in the correct booking flow instead of discovering the mistake in person. Second, it removes the maintenance burden that usually kills a small-business website — there is no content-management software to update, no plugin to patch, and no monthly platform fee. The path from Instagram to the right booking destination is two taps, and the bilingual structure means English-speaking clients are not a separate afterthought.

There is deliberately no before-and-after booking number in this case study. The site ships with no cookies, no analytics, and no third-party requests before consent, so there is nothing to measure until the owner opts into measurement. What exists today is a foundation on which that measurement can be added ethically, without trading away the speed and privacy that make the site work.

Next steps, in order:

1. Replace the placeholder photography with the studio's final real images.
2. Deploy to production on Cloudflare Pages and verify the live domain, redirects, and sitemap.
3. Add § 25 TDDDG-compliant, consent-gated analytics so the founder can finally see how interest turns into confirmed bookings — with rejection as easy as acceptance.
4. Keep the documented content update flow current as services and prices evolve.
