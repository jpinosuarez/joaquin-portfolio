/**
 * Bilingual route mapping — the single source of truth for navigation and the
 * language switch. Every page has exactly one EN↔DE counterpart.
 */
export type Locale = 'en' | 'de';

export const DEFAULT_LOCALE: Locale = 'en';

export const LOCALES: readonly Locale[] = ['en', 'de'] as const;

export type RouteKey =
  | 'home'
  | 'services'
  | 'projects'
  | 'project_detail'
  | 'architecture'
  | 'about'
  | 'contact'
  | 'impressum'
  | 'datenschutz';

interface RouteRecord {
  en: string;
  de: string;
}

const SLUG_PLACEHOLDER = '{slug}';

const ROUTES: Record<RouteKey, RouteRecord> = {
  home: { en: '/', de: '/de/' },
  services: { en: '/services', de: '/de/leistungen' },
  projects: { en: '/projects', de: '/de/projekte' },
  project_detail: {
    en: `/projects/${SLUG_PLACEHOLDER}`,
    de: `/de/projekte/${SLUG_PLACEHOLDER}`,
  },
  architecture: { en: '/architecture', de: '/de/architektur' },
  about: { en: '/about', de: '/de/ueber-mich' },
  contact: { en: '/contact', de: '/de/kontakt' },
  impressum: { en: '/impressum', de: '/de/impressum' },
  datenschutz: { en: '/datenschutz', de: '/de/datenschutz' },
};

/**
 * Returns the localized path for a route key in the given locale.
 * `slug` is required for the `project_detail` route and ignored otherwise.
 */
export function getLocalizedPath(locale: Locale, routeKey: RouteKey, slug?: string): string {
  const path = ROUTES[routeKey][locale];
  if (routeKey === 'project_detail') {
    if (!slug) {
      throw new Error('[i18n] getLocalizedPath: "slug" is required for routeKey "project_detail".');
    }
    return path.replace(SLUG_PLACEHOLDER, slug);
  }
  return path;
}

/**
 * Normalizes a path to the trailing-slash convention emitted by
 * `@astrojs/sitemap` (`/`, `/de/`, `/about/`, …) without ever producing double
 * slashes. Root stays `/`.
 */
function withTrailingSlash(path: string): string {
  if (path === '/') {
    return '/';
  }
  return path.endsWith('/') ? path : `${path}/`;
}

/**
 * Builds reciprocal alternate-link URLs. `en` and `de` are used for the
 * `hreflang` alternates, `xDefault` points at the English route, and `canonical`
 * reflects the currently rendered locale (`activeLocale`). Every URL is
 * normalized to the sitemap's trailing-slash form so the canonical and
 * `hreflang` links match the `<loc>` values in `sitemap-0.xml`.
 */
export function getAlternateLinks(
  siteUrl: string,
  routeKey: RouteKey,
  slug?: string,
  activeLocale: Locale = DEFAULT_LOCALE,
): { en: string; de: string; xDefault: string; canonical: string } {
  const base = siteUrl.replace(/\/+$/, '');
  return {
    en: base + withTrailingSlash(getLocalizedPath('en', routeKey, slug)),
    de: base + withTrailingSlash(getLocalizedPath('de', routeKey, slug)),
    xDefault: base + withTrailingSlash(getLocalizedPath(DEFAULT_LOCALE, routeKey, slug)),
    canonical: base + withTrailingSlash(getLocalizedPath(activeLocale, routeKey, slug)),
  };
}

/**
 * Detects the active locale from a pathname. The German locale is prefixed with
 * `/de`; every other path is treated as the default (English) locale.
 */
export function getLocaleFromPath(pathname: string): Locale {
  return pathname === '/de' || pathname.startsWith('/de/') ? 'de' : DEFAULT_LOCALE;
}
