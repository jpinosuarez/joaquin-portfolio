// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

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
    }),
    // React 19 integration for the Phase 3 islands (ProjectBriefWizard and the
    // pre-authorized Phase 3 registry). No island is mounted in Sub-step 3.1A,
    // so the static build still emits zero client-side JavaScript.
    react(),
  ],
});
