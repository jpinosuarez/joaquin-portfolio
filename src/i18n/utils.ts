import { de } from '@i18n/de';
import { en, type Dictionary } from '@i18n/en';
import type { Locale } from '@i18n/routes';

/**
 * Returns the typed dictionary for the given locale.
 */
export function useTranslations(locale: Locale): Dictionary {
  return locale === 'de' ? de : en;
}

/**
 * Builds a page <title> in the form "Page Title — Site Name".
 */
export function buildPageTitle(pageTitle: string, siteName: string): string {
  return `${pageTitle} — ${siteName}`;
}
