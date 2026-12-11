/**
 * ConsentBanner — balanced § 25 TDDDG consent banner for PostHog Cloud EU.
 *
 * Pre-authorized Phase 3 island (`.clinerules/01-architecture-astro.md`).
 * Static HTML/CSS cannot satisfy this requirement: the visitor's choice must
 * persist across pages, the PostHog EU bundle must stay off the wire until
 * explicit opt-in, and the footer's `[data-open-cookie-settings]` control must
 * be able to re-open the banner so consent remains revocable with one click.
 * All three are stateful, cross-page behaviours that only a hydrated island can
 * provide. Hydrated with `client:idle` only — never the eager-load directive:
 * zero network requests and zero storage writes happen before a deliberate
 * Accept/Decline.
 *
 * Equal-prominence rule: both actions use identical size, padding, type scale,
 * and outlined styling — neither option is visually favoured (no dark patterns).
 */

import { useEffect, useRef, useState } from 'react';
import type { Dictionary } from '@i18n/en';
import type { Locale, RouteKey } from '@i18n/routes';
import {
  declineOrRevokeConsent,
  getStoredConsent,
  grantAnalyticsConsent,
  initAnalyticsBridge,
} from '@lib/analytics';

type ConsentBannerCopy = Dictionary['consentBanner'] & {
  privacyLinkLabel: string;
  ariaLabel: string;
};

interface Props {
  locale: Locale;
  routeKey: RouteKey;
  surfaceType: 'dark' | 'light';
  privacyHref: string;
  posthogKey?: string;
  copy: ConsentBannerCopy;
}

export default function ConsentBanner({
  locale,
  routeKey,
  surfaceType,
  privacyHref,
  posthogKey = '',
  copy,
}: Props) {
  // SSR emits nothing (no layout flash). After hydration the banner opens only
  // when there is no stored decision — and opening never writes to storage.
  const [isOpen, setIsOpen] = useState(false);
  const acceptButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (getStoredConsent() === null) {
      setIsOpen(true);
    }
  }, []);

  useEffect(() => {
    const cleanup = initAnalyticsBridge(posthogKey, { locale, routeKey, surfaceType });
    return cleanup;
  }, [posthogKey, locale, routeKey, surfaceType]);

  useEffect(() => {
    const handleOpenSettings = (event: Event): void => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (!target.closest('[data-open-cookie-settings]')) return;

      setIsOpen(true);
      // User-initiated reopen: move focus to the primary action. The automatic
      // first open never steals focus, so keyboard users are not trapped.
      window.requestAnimationFrame(() => {
        acceptButtonRef.current?.focus();
      });
    };

    document.addEventListener('click', handleOpenSettings);
    return () => {
      document.removeEventListener('click', handleOpenSettings);
    };
  }, []);

  const handleAccept = async (): Promise<void> => {
    await grantAnalyticsConsent(posthogKey, { locale, routeKey, surfaceType });
    setIsOpen(false);
  };

  const handleDecline = (): void => {
    declineOrRevokeConsent();
    setIsOpen(false);
  };

  if (!isOpen) return null;

  const actionBase =
    'inline-flex min-h-[44px] items-center justify-center rounded-lg border bg-dark-base px-5 py-2.5 text-sm font-semibold text-dark-text-primary transition-colors duration-200';

  return (
    <div
      role="region"
      aria-label={copy.ariaLabel}
      className="fixed inset-x-0 bottom-0 z-50 border-t border-dark-border bg-dark-surface/95 text-dark-text-primary backdrop-blur-md"
    >
      <div className="mx-auto flex w-full max-w-container flex-col gap-4 px-5 py-5 md:flex-row md:items-center md:justify-between md:gap-6 md:px-8">
        <p className="max-w-[72ch] text-sm text-dark-text-secondary">
          {copy.message}{' '}
          <a
            href={privacyHref}
            className="font-semibold text-dark-text-primary underline underline-offset-4 transition-colors duration-200 hover:text-dark-accent-mint"
          >
            {copy.privacyLinkLabel}
          </a>
        </p>

        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={handleDecline}
            className={`${actionBase} border-dark-border hover:border-dark-accent-mint`}
          >
            {copy.declineLabel}
          </button>
          <button
            ref={acceptButtonRef}
            type="button"
            onClick={() => {
              void handleAccept();
            }}
            className={`${actionBase} border-dark-accent-mint hover:border-dark-cta-bg`}
          >
            {copy.acceptLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
