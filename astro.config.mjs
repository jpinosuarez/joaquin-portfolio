// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

/**
 * Static EN↔DE route pairs, mirroring `src/i18n/routes.ts` (the single source of
 * truth). `@astrojs/sitemap` only auto-emits reciprocal `xhtml:link` alternates
 * for routes whose path suffix is identical across locales; the renamed pairs
 * (`/services` ↔ `/de/leistungen`, `/about` ↔ `/de/ueber-mich`, …) must be
 * declared explicitly so every sitemap entry carries `en`, `de-DE`, and
 * `x-default` alternates. Keep in sync with `routes.ts`.
 */
const STATIC_ROUTE_PAIRS = [
  { en: '/', de: '/de/' },
  { en: '/services/', de: '/de/leistungen/' },
  { en: '/projects/', de: '/de/projekte/' },
  { en: '/architecture/', de: '/de/architektur/' },
  { en: '/about/', de: '/de/ueber-mich/' },
  { en: '/contact/', de: '/de/kontakt/' },
  { en: '/impressum/', de: '/de/impressum/' },
  { en: '/datenschutz/', de: '/de/datenschutz/' },
];

/**
 * Builds the reciprocal alternate link list for a resolved EN/DE path pair.
 * URLs are absolutized against the sitemap entry origin so the emitted
 * `xhtml:link` hrefs are always fully qualified.
 *
 * @param {string} origin
 * @param {string} enPath
 * @param {string} dePath
 * @returns {{ lang: string; url: string }[]}
 */
function buildAlternates(origin, enPath, dePath) {
  return [
    { lang: 'en', url: new URL(enPath, origin).href },
    { lang: 'de-DE', url: new URL(dePath, origin).href },
    { lang: 'x-default', url: new URL(enPath, origin).href },
  ];
}

/**
 * Resolves the reciprocal alternates for a single sitemap URL, covering both
 * the static route pairs and the dynamic `/projects/{slug}` ↔
 * `/de/projekte/{slug}` case-study routes.
 *
 * @param {string} absoluteUrl
 * @returns {{ lang: string; url: string }[] | undefined}
 */
function resolveSitemapAlternates(absoluteUrl) {
  const { pathname, origin } = new URL(absoluteUrl);

  for (const pair of STATIC_ROUTE_PAIRS) {
    if (pathname === pair.en || pathname === pair.de) {
      return buildAlternates(origin, pair.en, pair.de);
    }
  }

  const detailMatch =
    pathname.match(/^\/projects\/([^/]+)\/$/) ?? pathname.match(/^\/de\/projekte\/([^/]+)\/$/);
  if (detailMatch) {
    const slug = detailMatch[1];
    return buildAlternates(origin, `/projects/${slug}/`, `/de/projekte/${slug}/`);
  }

  return undefined;
}

// https://astro.build/config
export default defineConfig({
  // Placeholder production URL, to be driven by env/config in a later block.
  site: 'https://joaquinpinosuarez.com',
  // Static output for Cloudflare Pages.
  output: 'static',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'de'],
    routing: {
      // English is served at "/", German at "/de/".
      prefixDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          de: 'de-DE',
        },
      },
      // Attach reciprocal en / de-DE / x-default alternates to every URL so the
      // sitemap stays consistent with `routes.ts`, even for the renamed locale
      // paths `@astrojs/sitemap` cannot auto-pair. Always return the item so no
      // URL is ever dropped from the sitemap.
      serialize(item) {
        const links = resolveSitemapAlternates(item.url);
        return links ? { ...item, links } : item;
      },
    }),
    // React 19 integration for the Phase 3 islands (ProjectBriefWizard and the
    // pre-authorized Phase 3 registry). No island is mounted in Sub-step 3.1A,
    // so the static build still emits zero client-side JavaScript.
    react(),
  ],
});
