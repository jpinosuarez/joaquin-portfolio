/**
 * Pure, strictly typed Schema.org JSON-LD graph builder.
 *
 * Build-time only: this module must never touch the DOM, `window`, `document`,
 * or any browser API, so it stays safe for Astro's static prerender and for
 * plain TypeScript consumers.
 *
 * The emitted graph is canonical and small:
 * - `Person`              — the consultant behind the site.
 * - `WebSite`             — the bilingual site entity.
 * - `ProfessionalService` — the studio offering (Berlin base, DACH & EU scope).
 * - `BreadcrumbList`      — every subpage, never the Home page.
 * - `FAQPage`             — the Services pages only.
 *
 * Every `@id` and `url` is reconciled against the trailing-slash canonicals
 * produced by `getAlternateLinks` (Block 4.1) so the graph matches the emitted
 * `<link rel="canonical">` values and `sitemap-0.xml`.
 */

import type { Dictionary } from '@i18n/en';
import { getAlternateLinks, type Locale, type RouteKey } from '@i18n/routes';

/** A Schema.org `PostalAddress` node. */
export interface PostalAddressNode {
  '@type': 'PostalAddress';
  addressLocality: string;
  addressCountry: string;
}

/** One `ListItem` entry inside a `BreadcrumbList`. */
export interface BreadcrumbListItem {
  '@type': 'ListItem';
  position: number;
  name: string;
  item: string;
}

/** The `Answer` half of a FAQ `Question`. */
export interface FaqAnswerNode {
  '@type': 'Answer';
  text: string;
}

/** One `Question` inside a `FAQPage`. */
export interface FaqQuestionNode {
  '@type': 'Question';
  name: string;
  acceptedAnswer: FaqAnswerNode;
}

/** The `Person` node identifying the consultant. */
export interface PersonNode {
  '@type': 'Person';
  '@id': string;
  name: string;
  url: string;
  jobTitle: string;
  address: PostalAddressNode;
  knowsLanguage: string[];
  sameAs: string[];
}

/** The `WebSite` node describing the bilingual site. */
export interface WebSiteNode {
  '@type': 'WebSite';
  '@id': string;
  url: string;
  name: string;
  inLanguage: string[];
  publisher: { '@id': string };
}

/** The `ProfessionalService` node describing the studio offering. */
export interface ProfessionalServiceNode {
  '@type': 'ProfessionalService';
  '@id': string;
  name: string;
  url: string;
  description: string;
  provider: { '@id': string };
  address: PostalAddressNode;
  areaServed: string[];
  availableLanguage: string[];
}

/** The `BreadcrumbList` node emitted on every subpage. */
export interface BreadcrumbListNode {
  '@type': 'BreadcrumbList';
  '@id': string;
  itemListElement: BreadcrumbListItem[];
}

/** The `FAQPage` node emitted only on the Services pages. */
export interface FaqPageNode {
  '@type': 'FAQPage';
  '@id': string;
  mainEntity: FaqQuestionNode[];
}

/** Union of every node the builder can emit. */
export type SchemaNode =
  PersonNode | WebSiteNode | ProfessionalServiceNode | BreadcrumbListNode | FaqPageNode;

/** Inputs required to assemble the JSON-LD graph for one rendered page. */
export interface SchemaGraphParams {
  /** Absolute site origin, for example `https://joaquinpinosuarez.com`. */
  siteUrl: string;
  /** Active locale of the rendered page. */
  locale: Locale;
  /** Canonical route key of the rendered page. */
  routeKey: RouteKey;
  /** Localized page title (the case-study title on `project_detail`). */
  title: string;
  /** Case-study slug; required for `project_detail` breadcrumbs. */
  slug?: string;
  /** Trailing-slash canonical URL of the page (`alternates.canonical`). */
  canonicalUrl: string;
  /** Typed dictionary for the active locale. */
  t: Dictionary;
}

/** The complete JSON-LD document injected into `<head>`. */
export interface SchemaGraph {
  '@context': 'https://schema.org';
  '@graph': SchemaNode[];
}

/** Route keys that carry a breadcrumb (everything except the Home page). */
type SubpageRouteKey = Exclude<RouteKey, 'home'>;

/**
 * Verified external profiles of the consultant.
 *
 * Both URLs were confirmed by the site owner during Block 4.2 planning
 * (2026-12-12). They are the only external identity pages this graph may
 * claim — never add speculative or unverified profile URLs.
 */
const SAME_AS: readonly string[] = [
  'https://github.com/jpinosuarez',
  'https://www.linkedin.com/in/pinosuarezjoaquin/',
];

/**
 * Localized specialist role used as `Person.jobTitle`.
 *
 * The dictionaries do not carry a job-title key (and are outside this block's
 * whitelist), so the localized role is derived from the active locale here.
 * Values match the approved Block 4.2 specification verbatim.
 */
const JOB_TITLES: Record<Locale, string> = {
  en: 'Web Design & Business Analytics Consultant',
  de: 'Berater für Webdesign & Business Analytics',
};

/**
 * Service area honouring the Geographic Origin Rule: Berlin is the operating
 * base, and the commercial offer stays open to remote clients across DACH & EU.
 */
const AREA_SERVED: readonly string[] = [
  'Berlin',
  'Germany',
  'Austria',
  'Switzerland',
  'European Union',
];

/** Languages the consultant works in (ISO 639-1 codes for `knowsLanguage`). */
const KNOWS_LANGUAGE: readonly string[] = ['en', 'de', 'es'];

/** Languages the website is published in (BCP 47 tags for `inLanguage`). */
const IN_LANGUAGE: readonly string[] = ['en', 'de-DE'];

/** Human-readable languages the service is available in. */
const AVAILABLE_LANGUAGE: readonly string[] = ['English', 'German', 'Spanish'];

/**
 * Structural address shared by `Person` and `ProfessionalService`.
 *
 * Only the verifiable locality and country are published; the street address in
 * `legal.impressum.addressValue` is a pre-launch placeholder and must not leak
 * into structured data.
 */
const BERLIN_ADDRESS: PostalAddressNode = {
  '@type': 'PostalAddress',
  addressLocality: 'Berlin',
  addressCountry: 'DE',
};

/**
 * Localized breadcrumb labels for every top-level subpage, sourced from the
 * existing typed dictionary so no user-facing string is hardcoded here.
 */
const ROUTE_CRUMB_LABELS: Record<
  Exclude<SubpageRouteKey, 'project_detail'>,
  (t: Dictionary) => string
> = {
  services: (t) => t.nav.services,
  projects: (t) => t.nav.projects,
  architecture: (t) => t.nav.architecture,
  about: (t) => t.nav.about,
  contact: (t) => t.nav.contact,
  impressum: (t) => t.footer.impressum,
  datenschutz: (t) => t.footer.privacy,
};

/** Strips trailing slashes so `@id` and `url` values stay double-slash free. */
function normalizeBaseUrl(siteUrl: string): string {
  return siteUrl.replace(/\/+$/, '');
}

/** Builds the `Person` node. */
function buildPersonNode(base: string, locale: Locale, t: Dictionary): PersonNode {
  return {
    '@type': 'Person',
    '@id': `${base}/#person`,
    name: t.meta.siteName,
    url: `${base}/`,
    jobTitle: JOB_TITLES[locale],
    address: { ...BERLIN_ADDRESS },
    knowsLanguage: [...KNOWS_LANGUAGE],
    sameAs: [...SAME_AS],
  };
}

/** Builds the `WebSite` node. */
function buildWebSiteNode(base: string, t: Dictionary): WebSiteNode {
  return {
    '@type': 'WebSite',
    '@id': `${base}/#website`,
    url: `${base}/`,
    name: t.meta.siteName,
    inLanguage: [...IN_LANGUAGE],
    publisher: { '@id': `${base}/#person` },
  };
}

/** Builds the `ProfessionalService` node. */
function buildProfessionalServiceNode(base: string, t: Dictionary): ProfessionalServiceNode {
  return {
    '@type': 'ProfessionalService',
    '@id': `${base}/#service`,
    name: t.meta.siteName,
    url: `${base}/`,
    description: t.meta.defaultDescription,
    provider: { '@id': `${base}/#person` },
    address: { ...BERLIN_ADDRESS },
    areaServed: [...AREA_SERVED],
    availableLanguage: [...AVAILABLE_LANGUAGE],
  };
}

/**
 * Builds the breadcrumb chain for the active route.
 *
 * Top-level subpages get two items (Home → section); case-study detail pages
 * get three (Home → Projects → case-study title). All URLs are locale-aware
 * trailing-slash canonicals so they match `sitemap-0.xml`.
 */
function buildBreadcrumbItems(
  base: string,
  locale: Locale,
  routeKey: SubpageRouteKey,
  title: string,
  canonicalUrl: string,
  t: Dictionary,
): BreadcrumbListItem[] {
  const homeUrl = getAlternateLinks(base, 'home', undefined, locale).canonical;
  const homeItem: BreadcrumbListItem = {
    '@type': 'ListItem',
    position: 1,
    name: t.meta.siteName,
    item: homeUrl,
  };

  if (routeKey === 'project_detail') {
    const projectsUrl = getAlternateLinks(base, 'projects', undefined, locale).canonical;
    return [
      homeItem,
      {
        '@type': 'ListItem',
        position: 2,
        name: t.nav.projects,
        item: projectsUrl,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: title,
        item: canonicalUrl,
      },
    ];
  }

  return [
    homeItem,
    {
      '@type': 'ListItem',
      position: 2,
      name: ROUTE_CRUMB_LABELS[routeKey](t),
      item: canonicalUrl,
    },
  ];
}

/** Builds the `FAQPage` node from the Services FAQ dictionary items. */
function buildFaqPageNode(canonicalUrl: string, t: Dictionary): FaqPageNode {
  return {
    '@type': 'FAQPage',
    '@id': `${canonicalUrl}#faq`,
    mainEntity: t.services.faq.items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

/**
 * Assembles the complete Schema.org JSON-LD graph for one rendered page.
 *
 * `Person`, `WebSite`, and `ProfessionalService` ship on every route;
 * `BreadcrumbList` is added on every subpage; `FAQPage` is added only on the
 * Services route.
 */
export function buildSchemaGraph(params: SchemaGraphParams): SchemaGraph {
  const { siteUrl, locale, routeKey, title, slug, canonicalUrl, t } = params;

  if (routeKey === 'project_detail' && !slug) {
    throw new Error(
      '[schema-graph] buildSchemaGraph: "slug" is required for routeKey "project_detail".',
    );
  }

  const base = normalizeBaseUrl(siteUrl);

  const graph: SchemaNode[] = [
    buildPersonNode(base, locale, t),
    buildWebSiteNode(base, t),
    buildProfessionalServiceNode(base, t),
  ];

  if (routeKey !== 'home') {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: buildBreadcrumbItems(base, locale, routeKey, title, canonicalUrl, t),
    });
  }

  if (routeKey === 'services') {
    graph.push(buildFaqPageNode(canonicalUrl, t));
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
