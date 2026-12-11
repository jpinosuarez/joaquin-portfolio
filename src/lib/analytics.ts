/**
 * Privacy-first analytics wrapper for PostHog Cloud EU (Frankfurt am Main).
 *
 * Sanctioned client-only module. `.clinerules`/`systemPatterns.md` requires
 * `@lib/*` utilities to stay free of module-scope DOM access; this module is the
 * documented exception, because consent persistence and the PostHog bridge are
 * inherently browser-side concerns. Every browser API therefore lives *inside*
 * a function body behind a `typeof window === 'undefined'` guard (and try/catch),
 * so Astro's server pass over `ConsentBanner.tsx` never touches `window`,
 * `document`, or `localStorage`.
 *
 * § 25 TDDDG gate (hard requirement):
 * - `jps_analytics_consent` is written only on an explicit Accept/Decline click.
 * - `posthog-js` is pulled in exclusively through `await import('posthog-js')`
 *   inside `grantAnalyticsConsent`, i.e. only after `'granted'` consent, so the
 *   bundle and any request to `https://eu.i.posthog.com` stay off the wire for
 *   every visitor who ignores or declines the banner.
 * - Zero PII: only explicit custom events (autocapture and session recording are
 *   disabled), no IP properties, no cookies before consent, no storage at all
 *   until the visitor decides.
 */

import type { PostHog } from 'posthog-js';
import type { Locale, RouteKey } from '@i18n/routes';

export type ConsentState = 'granted' | 'denied';

export interface AnalyticsContext {
  locale: Locale;
  routeKey: RouteKey;
  surfaceType: 'dark' | 'light';
}

type AnalyticsProperties = Record<string, string | number | boolean>;

interface BufferedEvent {
  event: string;
  properties: AnalyticsProperties;
}

const CONSENT_KEY = 'jps_analytics_consent';
const POSTHOG_API_HOST = 'https://eu.i.posthog.com';
const MAX_BUFFERED_EVENTS = 20;
const POSTHOG_STORAGE_PREFIX = 'ph_';

let posthog: PostHog | null = null;
let isInitialized = false;
let pendingEvents: BufferedEvent[] = [];

/**
 * Returns the localStorage handle, or `null` when running server-side or when
 * the browser blocks storage access (for example private mode).
 */
function getStorage(): Storage | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

/**
 * Read-only consent check. Returns `null` while the visitor has not decided
 * anything yet — reading never writes to storage.
 */
export function getStoredConsent(): ConsentState | null {
  const storage = getStorage();
  if (!storage) return null;
  try {
    const value = storage.getItem(CONSENT_KEY);
    if (value === 'granted' || value === 'denied') return value;
    return null;
  } catch {
    return null;
  }
}

/**
 * Persists the explicit choice. Only ever called from an Accept/Decline click.
 */
function persistConsent(state: ConsentState): void {
  const storage = getStorage();
  if (!storage) return;
  try {
    storage.setItem(CONSENT_KEY, state);
  } catch {
    // Storage unavailable: consent stays in memory for this page session only.
  }
}

/**
 * Captures through PostHog when the client is initialized; never throws into
 * the UI.
 */
function captureIfReady(event: string, properties: AnalyticsProperties): void {
  if (!posthog || !isInitialized) return;
  try {
    posthog.capture(event, properties);
  } catch {
    // Telemetry must never break the interface.
  }
}

/**
 * Applies `'granted'`: persists the choice, lazily loads and initializes
 * PostHog Cloud EU, flushes same-session buffered events, and records the
 * manual `$pageview`. A missing project key (local development) still records
 * consent but sends nothing.
 */
export async function grantAnalyticsConsent(
  posthogKey: string,
  context: AnalyticsContext,
): Promise<void> {
  persistConsent('granted');

  if (typeof window === 'undefined') return;

  const key = posthogKey.trim();
  if (key === '') {
    pendingEvents = [];
    return;
  }

  if (!isInitialized) {
    try {
      const module = await import('posthog-js');
      const loaded = module.posthog ?? module.default;
      posthog = loaded;
      loaded.init(key, {
        api_host: POSTHOG_API_HOST,
        autocapture: false,
        capture_pageview: false,
        disable_session_recording: true,
        persistence: 'localStorage',
        property_blacklist: ['$ip'],
      });
      isInitialized = true;
      loaded.opt_in_capturing();
    } catch {
      // Bundle or network unavailable (for example an ad-blocker): stay silent,
      // keep the stored consent, and send nothing.
      posthog = null;
      isInitialized = false;
      return;
    }
  } else if (posthog) {
    try {
      posthog.opt_in_capturing();
    } catch {
      // Ignore: the client remains initialized and opted-in where possible.
    }
  }

  const buffered = pendingEvents;
  pendingEvents = [];
  for (const item of buffered) {
    captureIfReady(item.event, item.properties);
  }

  captureIfReady('$pageview', {
    locale: context.locale,
    route_key: context.routeKey,
    surface_type: context.surfaceType,
  });
}

/**
 * Applies `'denied'`: persists the choice, opts the client out, resets any
 * identity, removes every PostHog `ph_*` localStorage entry, and drops buffered
 * events. Rejection is exactly as easy as acceptance and fully revocable.
 */
export function declineOrRevokeConsent(): void {
  persistConsent('denied');

  if (typeof window === 'undefined') return;

  if (posthog) {
    try {
      posthog.opt_out_capturing();
      posthog.reset();
    } catch {
      // Ignore: opt-out is best-effort, storage cleanup still runs below.
    }
  }

  pendingEvents = [];

  const storage = getStorage();
  if (!storage) return;
  try {
    const posthogKeys = Object.keys(storage).filter((storageKey) =>
      storageKey.startsWith(POSTHOG_STORAGE_PREFIX),
    );
    for (const storageKey of posthogKeys) {
      storage.removeItem(storageKey);
    }
  } catch {
    // Ignore: clearing PostHog state is best-effort; no PII is involved.
  }
}

/**
 * Forwards a strictly PII-free event. After consent it captures immediately;
 * while the visitor has not decided, up to 20 events are buffered in memory so
 * a same-session opt-in can still count them; a denied session drops events.
 */
export function trackEvent(event: string, properties: AnalyticsProperties): void {
  if (typeof window === 'undefined') return;

  const consent = getStoredConsent();
  if (consent === 'denied') return;

  if (consent === 'granted' && isInitialized && posthog) {
    captureIfReady(event, properties);
    return;
  }

  if (pendingEvents.length >= MAX_BUFFERED_EVENTS) return;
  pendingEvents.push({ event, properties });
}

/**
 * Reduces an href to a same-origin pathname so click telemetry never carries
 * query strings, origins, or other potentially identifying fragments.
 */
function getPathname(href: string): string {
  try {
    return new URL(href, window.location.origin).pathname;
  } catch {
    return '';
  }
}

/**
 * Wires the privacy-first telemetry bridge for the current page:
 * - forwards `portfolio:analytics` `CustomEvent`s dispatched by
 *   `ProjectBriefWizard.tsx` and `ProjectFilter.tsx`;
 * - tracks delegated clicks on `[data-analytics-cta]` (`cta_clicked`), PDF
 *   downloads (`cv_pdf_downloaded`), and Cal.com links (`cal_booking_opened`)
 *   with zero PII;
 * - initializes PostHog EU and records the `$pageview` when consent was already
 *   granted for this browser.
 * Returns a cleanup that removes both listeners.
 */
export function initAnalyticsBridge(posthogKey: string, context: AnalyticsContext): () => void {
  if (typeof window === 'undefined') return () => {};

  const handleAnalyticsEvent = (event: Event): void => {
    const detail = (event as CustomEvent<{ event?: unknown; properties?: unknown }>).detail;
    if (!detail || typeof detail.event !== 'string') return;

    const properties: AnalyticsProperties = {};
    if (detail.properties && typeof detail.properties === 'object') {
      for (const [key, value] of Object.entries(detail.properties as Record<string, unknown>)) {
        if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
          properties[key] = value;
        }
      }
    }

    trackEvent(detail.event, { ...properties, locale: context.locale });
  };

  const handleDocumentClick = (event: MouseEvent): void => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const anchor = target.closest('a');
    if (!anchor) return;

    const href = anchor.getAttribute('href') ?? '';

    const ctaElement = anchor.closest('[data-analytics-cta]');
    if (ctaElement) {
      trackEvent('cta_clicked', {
        locale: context.locale,
        cta_path: getPathname(href),
        cta_label: (ctaElement.getAttribute('data-analytics-cta') ?? '').trim(),
      });
      return;
    }

    if (/\.pdf(?:$|[?#])/.test(href)) {
      trackEvent('cv_pdf_downloaded', {
        locale: context.locale,
        file: getPathname(href),
      });
      return;
    }

    if (href.includes('cal.com')) {
      trackEvent('cal_booking_opened', { locale: context.locale });
    }
  };

  window.addEventListener('portfolio:analytics', handleAnalyticsEvent);
  document.addEventListener('click', handleDocumentClick);

  if (getStoredConsent() === 'granted') {
    void grantAnalyticsConsent(posthogKey, context);
  }

  return () => {
    window.removeEventListener('portfolio:analytics', handleAnalyticsEvent);
    document.removeEventListener('click', handleDocumentClick);
  };
}
