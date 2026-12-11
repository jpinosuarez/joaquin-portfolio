/**
 * ProjectFilter — the interactive case-study filter on /projects and /de/projekte.
 *
 * Pre-authorized Phase 3 island (`.clinerules/01-architecture-astro.md`).
 * Static HTML cannot satisfy this requirement: instant client-side filtering
 * needs toggle state (`aria-pressed`), a live result count, and `?category=`
 * URL synchronisation without a page reload — none of which is expressible in
 * prerendered documents under `output: 'static'` that ship 0 KB core JS.
 * Everything runs natively in React 19: no third-party embeds, zero network
 * requests, zero PII, and every visible string arrives from the typed `props`.
 */

import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import type { Dictionary } from '@i18n/en';
import type { Locale } from '@i18n/routes';

/**
 * Content-collection category ids (see `src/content.config.ts`). These values
 * also double as the `?category=` query contract.
 */
export type ProjectCategory = 'web-cro' | 'tracking-dsgvo' | 'data-analytics';

/**
 * Filter-bar ids. They mirror the `t.projects.filterLabels` keys and are the
 * `filter_tag` reported by the `case_study_filtered` telemetry event.
 */
export type ProjectFilterId = 'all' | 'web_cro' | 'tracking_dsgvo' | 'data_analytics';

/**
 * A single metric shown in the case-study card metric strip.
 */
export interface ProjectMetric {
  value: string;
  label: string;
  detail?: string;
}

/**
 * Serializable card payload passed from the Astro pages to the island.
 * `href` is pre-resolved by the page via
 * `getLocalizedPath(locale, 'project_detail', slug)`.
 */
export interface ProjectCardItem {
  slug: string;
  href: string;
  category: ProjectCategory;
  categoryLabel: string;
  audienceTag: string;
  title: string;
  summary: string;
  metrics: ProjectMetric[];
  stack: string[];
  ctaLabel: string;
  featured?: boolean;
}

interface Props {
  locale: Locale;
  items: ProjectCardItem[];
  filterLabels: Dictionary['projects']['filterLabels'];
  filterGroupLabel: string;
  resultCountSingular: string;
  resultCountPlural: string;
  emptyTitle: string;
  emptyBody: string;
  emptyResetLabel: string;
  architectureHref: string;
  architectureCtaLabel: string;
}

const FILTER_ORDER: readonly ProjectFilterId[] = [
  'all',
  'web_cro',
  'tracking_dsgvo',
  'data_analytics',
];

const QUERY_PARAM = 'category';

const FILTER_TO_CATEGORY = {
  web_cro: 'web-cro',
  tracking_dsgvo: 'tracking-dsgvo',
  data_analytics: 'data-analytics',
} as const satisfies Record<Exclude<ProjectFilterId, 'all'>, ProjectCategory>;

const CATEGORY_TO_FILTER = {
  'web-cro': 'web_cro',
  'tracking-dsgvo': 'tracking_dsgvo',
  'data-analytics': 'data_analytics',
} as const satisfies Record<ProjectCategory, Exclude<ProjectFilterId, 'all'>>;

/**
 * Type guard for the `?category=` query contract: only content-collection
 * category ids are accepted, every other value is ignored.
 */
function isProjectCategory(value: string | null): value is ProjectCategory {
  return value === 'web-cro' || value === 'tracking-dsgvo' || value === 'data-analytics';
}

/**
 * Dispatches a privacy-first analytics event on `window`. Zero PII and zero
 * network requests: the PostHog Cloud EU bridge (Sub-step 3.2B) subscribes to
 * this event only after the visitor opts in under § 25 TDDDG.
 */
function emitAnalytics(event: string, properties: Record<string, unknown>): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('portfolio:analytics', { detail: { event, properties } }));
}

/**
 * Mirrors the light-surface `Badge` recipe from `@components/ui/Badge.astro` so
 * the hydrated output is visually identical to the server-rendered markup.
 */
function CardBadge({ variant, children }: { variant: 'category' | 'tech'; children: ReactNode }) {
  const variantClasses =
    variant === 'category'
      ? 'border-light-border bg-light-card text-light-accent-violet'
      : 'border-light-border bg-light-card text-light-accent-mint';

  return (
    <span
      className={`inline-flex items-center rounded-sm border px-2.5 py-1 font-mono text-xs tracking-wider tabular-nums ${variantClasses}`}
    >
      {children}
    </span>
  );
}

/**
 * Mirrors the light-surface `Button` secondary variant (44 px touch target) for
 * the per-card call to action.
 */
function CardCta({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="inline-flex min-h-[44px] w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-md border border-light-text-primary/25 bg-light-card px-5 text-sm font-semibold text-light-text-primary transition-colors duration-200 select-none hover:border-light-cta-bg hover:text-light-cta-bg focus-visible:outline-light-cta-bg sm:w-auto md:text-base"
    >
      {children}
    </a>
  );
}

export default function ProjectFilter({
  locale,
  items,
  filterLabels,
  filterGroupLabel,
  resultCountSingular,
  resultCountPlural,
  emptyTitle,
  emptyBody,
  emptyResetLabel,
  architectureHref,
  architectureCtaLabel,
}: Props) {
  // Always start on "All" so the prerendered HTML and the first client render
  // match identically (no hydration mismatch). The `?category=` deep link is
  // applied after hydration in the effect below.
  const [activeFilter, setActiveFilter] = useState<ProjectFilterId>('all');
  const hasSyncedFromUrl = useRef(false);

  useEffect(() => {
    if (hasSyncedFromUrl.current) return;
    hasSyncedFromUrl.current = true;

    const params = new URLSearchParams(window.location.search);
    const queryValue = params.get(QUERY_PARAM);
    // A deep link is a read, not a user action: apply it silently (no telemetry).
    if (isProjectCategory(queryValue)) {
      setActiveFilter(CATEGORY_TO_FILTER[queryValue]);
    }
  }, []);

  const syncQueryParam = (next: ProjectFilterId): void => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    if (next === 'all') {
      url.searchParams.delete(QUERY_PARAM);
    } else {
      url.searchParams.set(QUERY_PARAM, FILTER_TO_CATEGORY[next]);
    }
    // replaceState keeps filter changes out of the history stack and never
    // triggers a page reload or a server request.
    window.history.replaceState(null, '', url.toString());
  };

  const handleFilterChange = (next: ProjectFilterId): void => {
    if (next === activeFilter) return;
    setActiveFilter(next);
    syncQueryParam(next);
    emitAnalytics('case_study_filtered', { filter_tag: next, locale });
  };

  const visibleItems =
    activeFilter === 'all'
      ? items
      : items.filter((item) => item.category === FILTER_TO_CATEGORY[activeFilter]);

  const count = visibleItems.length;
  const countTemplate = count === 1 ? resultCountSingular : resultCountPlural;
  const countLabel = countTemplate.replace('{count}', String(count));

  return (
    <div>
      <div role="group" aria-label={filterGroupLabel} className="flex flex-wrap gap-3">
        {FILTER_ORDER.map((filterId) => {
          const isActive = activeFilter === filterId;

          return (
            <button
              key={filterId}
              type="button"
              aria-pressed={isActive}
              onClick={() => handleFilterChange(filterId)}
              className={[
                'inline-flex min-h-[44px] cursor-pointer items-center rounded-full border px-4 font-mono text-xs tracking-wider uppercase transition-colors duration-200',
                isActive
                  ? 'border-light-cta-bg bg-light-cta-bg text-light-cta-text'
                  : 'border-light-border bg-light-card text-light-text-secondary hover:border-light-cta-bg hover:text-light-text-primary',
              ].join(' ')}
            >
              {filterLabels[filterId]}
            </button>
          );
        })}
      </div>

      <p
        aria-live="polite"
        className="mt-4 font-mono text-xs tracking-wider text-light-text-secondary tabular-nums"
      >
        {countLabel}
      </p>

      {count > 0 ? (
        <div className="mt-8 space-y-8">
          {visibleItems.map((item) => (
            <article
              key={item.slug}
              className="flex flex-col justify-between rounded-2xl border border-light-border bg-light-card p-6 transition-colors duration-200 hover:border-light-cta-bg md:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <CardBadge variant="category">{item.categoryLabel}</CardBadge>
                  <p className="font-mono text-xs tracking-wider text-light-accent-mint uppercase">
                    {item.audienceTag}
                  </p>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-light-text-primary md:text-2xl">
                  {item.title}
                </h3>

                <p className="mt-3 leading-relaxed text-light-text-secondary">{item.summary}</p>

                <div className="mt-6 grid grid-cols-1 gap-3 border-t border-light-border pt-5 sm:grid-cols-3">
                  {item.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-xl border border-light-border/70 bg-light-base p-3.5"
                    >
                      <p className="font-mono text-base font-semibold text-light-cta-bg tabular-nums md:text-lg">
                        {metric.value}
                      </p>
                      <p className="text-xs text-light-text-secondary">{metric.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-4 border-t border-light-border/70 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap gap-2">
                  {item.stack.map((tech) => (
                    <CardBadge key={tech} variant="tech">
                      {tech}
                    </CardBadge>
                  ))}
                </div>
                <CardCta href={item.href}>{item.ctaLabel}</CardCta>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-light-border bg-light-card p-8">
          <h3 className="font-display text-xl font-bold text-light-text-primary">{emptyTitle}</h3>
          <p className="mt-3 max-w-[60ch] leading-relaxed text-light-text-secondary">{emptyBody}</p>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href={architectureHref}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-light-cta-bg px-5 text-sm font-semibold text-light-cta-text transition-colors duration-200 hover:bg-light-cta-hover focus-visible:outline-light-cta-bg sm:w-auto md:text-base"
            >
              {architectureCtaLabel}
            </a>
            {activeFilter !== 'all' && (
              <button
                type="button"
                onClick={() => handleFilterChange('all')}
                className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-light-text-primary/25 bg-light-card px-5 text-sm font-semibold text-light-text-primary transition-colors duration-200 hover:border-light-cta-bg hover:text-light-cta-bg focus-visible:outline-light-cta-bg sm:w-auto md:text-base"
              >
                {emptyResetLabel}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
