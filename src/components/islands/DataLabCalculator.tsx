/**
 * DataLabCalculator — interactive conversion & revenue lift simulator mounted on
 * `/architecture` and `/de/architektur`.
 *
 * Pre-authorized Phase 3 island (`.clinerules/01-architecture-astro.md`, §4
 * "React Islands Policy"). Static HTML cannot satisfy this requirement: four
 * sliders must recompute a deterministic lead and revenue model plus a live SVG
 * comparison chart on every value change — client state by definition, and
 * impossible inside a prerendered document that ships 0 KB core JavaScript.
 *
 * Hydration: `client:visible` only — eager load-time hydration is banned. Everything
 * runs natively in React 19: zero third-party embeds, zero chart libraries, zero
 * network requests, and zero PII. The only outbound side effect is a
 * `portfolio:analytics` CustomEvent that `src/lib/analytics.ts` forwards to
 * PostHog Cloud EU exclusively after the visitor opts in under § 25 TDDDG.
 *
 * Chart colours are the existing dark-surface DataViz tokens from
 * `src/styles/global.css`: `fill-viz-dark-2` (cyan) marks the current baseline,
 * `fill-viz-dark-1` (lime) marks the projected scenario. No raw hex appears in
 * this file — every colour resolves through the `@theme` tokens.
 */

import { useEffect, useRef, useState } from 'react';
import type { Dictionary } from '@i18n/en';
import type { Locale } from '@i18n/routes';

/** Preset scenario ids; the visible labels live in the typed dictionary. */
export type DataLabPresetId = 'local_studio' | 'b2b_consultancy' | 'ecommerce_saas';

/** The `interaction_type` reported by the `datalab_interacted` telemetry event. */
export type DataLabInteractionType = 'slider' | 'preset' | 'reset';

/** The four independent simulator inputs. */
interface DataLabValues {
  monthlyVisitors: number;
  baselineRate: number;
  targetRate: number;
  avgDealValue: number;
}

type SliderKey = keyof DataLabValues;

interface SliderDefinition {
  key: SliderKey;
  id: string;
  min: number;
  max: number;
  step: number;
  label: string;
  unit: string;
}

interface Props {
  locale: Locale;
  copy: Dictionary['architecture']['dataLab'];
  ctaHref: string;
  ctaLabel: string;
}

const DEFAULT_VALUES: DataLabValues = {
  monthlyVisitors: 4000,
  baselineRate: 1.4,
  targetRate: 2.6,
  avgDealValue: 650,
};

/** Realistic one-click scenarios; every value sits inside its slider range. */
const PRESET_VALUES: Record<DataLabPresetId, DataLabValues> = {
  local_studio: { monthlyVisitors: 1500, baselineRate: 1.2, targetRate: 2.6, avgDealValue: 250 },
  b2b_consultancy: {
    monthlyVisitors: 2500,
    baselineRate: 2.0,
    targetRate: 4.2,
    avgDealValue: 1800,
  },
  ecommerce_saas: { monthlyVisitors: 12000, baselineRate: 1.0, targetRate: 2.4, avgDealValue: 450 },
};

const PRESET_ORDER: readonly DataLabPresetId[] = [
  'local_studio',
  'b2b_consultancy',
  'ecommerce_saas',
];

const PRESET_COPY_KEYS: Record<
  DataLabPresetId,
  'localStudio' | 'b2bConsultancy' | 'ecommerceSaaS'
> = {
  local_studio: 'localStudio',
  b2b_consultancy: 'b2bConsultancy',
  ecommerce_saas: 'ecommerceSaaS',
};

/** Slider telemetry is debounced so one drag never floods the event stream. */
const SLIDER_DEBOUNCE_MS = 800;

/** Container measurement for the SVG viewBox is debounced as well. */
const RESIZE_DEBOUNCE_MS = 150;

/** SSR fallback viewBox width; replaced by the measured container width. */
const SVG_FALLBACK_WIDTH = 960;

/** Smallest viewBox width, so bars and value labels never collapse. */
const SVG_MIN_WIDTH = 260;

/** Chart coordinate-system height, also used as the rendered pixel height. */
const SVG_HEIGHT = 148;

const BAR_HEIGHT = 26;
const BAR_ROW_ONE_Y = 30;
const BAR_ROW_TWO_Y = 96;
const VALUE_LABEL_GUTTER = 190;
const VALUE_LABEL_RIGHT_PADDING = 8;

const RATE_KEYS: readonly SliderKey[] = ['baselineRate', 'targetRate'];

/**
 * Locale-aware integer and decimal formatting. `Intl.NumberFormat` is fully
 * deterministic for `en` and `de` on both Node and browsers, so the prerendered
 * HTML and the first client render always match.
 */
function formatNumber(value: number, locale: Locale, fractionDigits: number): string {
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(value);
}

/** Signed formatter using the house-style minus sign (−, U+2212). */
function formatSigned(value: number, locale: Locale): string {
  const absolute = formatNumber(Math.abs(value), locale, 0);
  if (value > 0) return `+${absolute}`;
  if (value < 0) return `−${absolute}`;
  return absolute;
}

/** Replaces `{token}` placeholders in dictionary templates. */
function fillTemplate(template: string, replacements: Record<string, string>): string {
  return Object.entries(replacements).reduce(
    (result, [token, value]) => result.replace(token, value),
    template,
  );
}

/** Formats a live slider readout while keeping each locale's spacing rules. */
function formatSliderValue(key: SliderKey, value: number, locale: Locale, unit: string): string {
  const fractionDigits = RATE_KEYS.includes(key) ? 1 : 0;
  const separator = key === 'monthlyVisitors' ? ' ' : '';
  return `${formatNumber(value, locale, fractionDigits)}${separator}${unit}`;
}

/**
 * Dispatches a privacy-first analytics event on `window`. Zero PII and zero
 * network requests: the PostHog Cloud EU bridge subscribes to this event only
 * after the visitor opts in under § 25 TDDDG.
 */
function emitAnalytics(interactionType: DataLabInteractionType, locale: Locale): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent('portfolio:analytics', {
      detail: {
        event: 'datalab_interacted',
        properties: {
          tool_name: 'conversion_lift_simulator',
          interaction_type: interactionType,
          locale,
        },
      },
    }),
  );
}

export default function DataLabCalculator({ locale, copy, ctaHref, ctaLabel }: Props) {
  // Always start on the documented defaults so the prerendered HTML and the
  // first client render match exactly (no hydration mismatch).
  const [values, setValues] = useState<DataLabValues>(DEFAULT_VALUES);
  const [activePreset, setActivePreset] = useState<DataLabPresetId | null>(null);
  const [chartWidth, setChartWidth] = useState<number>(SVG_FALLBACK_WIDTH);
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const sliderTimerRef = useRef<number | null>(null);
  const resizeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (sliderTimerRef.current !== null) {
        window.clearTimeout(sliderTimerRef.current);
        sliderTimerRef.current = null;
      }
    };
  }, []);

  // Measure the chart container so the SVG viewBox matches the rendered width.
  // SVG text scales with its viewBox, so a fixed 960-unit viewBox would shrink
  // the labels to an unreadable size on mobile. Measuring keeps them crisp at
  // every viewport width; the 960 fallback keeps SSR fully deterministic.
  useEffect(() => {
    const measure = (): void => {
      const node = chartContainerRef.current;
      if (!node) return;
      const width = Math.round(node.getBoundingClientRect().width);
      if (width <= 0) return;
      setChartWidth(Math.max(width, SVG_MIN_WIDTH));
    };

    measure();

    const handleResize = (): void => {
      if (resizeTimerRef.current !== null) {
        window.clearTimeout(resizeTimerRef.current);
      }
      resizeTimerRef.current = window.setTimeout(measure, RESIZE_DEBOUNCE_MS);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (resizeTimerRef.current !== null) {
        window.clearTimeout(resizeTimerRef.current);
        resizeTimerRef.current = null;
      }
    };
  }, []);

  const scheduleSliderTelemetry = (): void => {
    if (typeof window === 'undefined') return;
    if (sliderTimerRef.current !== null) {
      window.clearTimeout(sliderTimerRef.current);
    }
    sliderTimerRef.current = window.setTimeout(() => {
      sliderTimerRef.current = null;
      emitAnalytics('slider', locale);
    }, SLIDER_DEBOUNCE_MS);
  };

  const handleSliderChange = (key: SliderKey, rawValue: string): void => {
    const parsed = Number(rawValue);
    if (!Number.isFinite(parsed)) return;
    const nextValue = RATE_KEYS.includes(key) ? Math.round(parsed * 10) / 10 : Math.round(parsed);
    setValues((current) => ({ ...current, [key]: nextValue }));
    setActivePreset(null);
    scheduleSliderTelemetry();
  };

  const handlePreset = (presetId: DataLabPresetId): void => {
    setValues({ ...PRESET_VALUES[presetId] });
    setActivePreset(presetId);
    emitAnalytics('preset', locale);
  };

  const handleReset = (): void => {
    setValues({ ...DEFAULT_VALUES });
    setActivePreset(null);
    emitAnalytics('reset', locale);
  };

  const { monthlyVisitors, baselineRate, targetRate, avgDealValue } = values;

  const baselineLeads = Math.round((monthlyVisitors * baselineRate) / 100);
  const projectedLeads = Math.round((monthlyVisitors * targetRate) / 100);
  const leadsDelta = projectedLeads - baselineLeads;
  const monthlyLift = leadsDelta * avgDealValue;
  const annualLift = monthlyLift * 12;

  // Zero-division guard: the tallest bar always fills the full track, and an
  // empty funnel (0 leads) still renders a valid chart.
  const maxLeads = Math.max(baselineLeads, projectedLeads, 1);
  const baselineRatio = baselineLeads / maxLeads;
  const projectedRatio = projectedLeads / maxLeads;

  const viewBoxWidth = chartWidth;
  const valueGutter = Math.min(VALUE_LABEL_GUTTER, Math.max(Math.round(viewBoxWidth * 0.3), 100));
  const barMaxWidth = viewBoxWidth - valueGutter;

  const deltaValue = fillTemplate(copy.outputs.leadsDeltaTemplate, {
    '{delta}': formatSigned(leadsDelta, locale),
  });
  const monthlyLiftValue = fillTemplate(copy.outputs.monthlyLiftTemplate, {
    '{value}': formatSigned(monthlyLift, locale),
  });
  const annualLiftValue = fillTemplate(copy.outputs.annualLiftTemplate, {
    '{value}': formatSigned(annualLift, locale),
  });
  const chartAriaLabel = fillTemplate(copy.chart.ariaLabelTemplate, {
    '{current}': formatNumber(baselineLeads, locale, 0),
    '{projected}': formatNumber(projectedLeads, locale, 0),
  });

  const sliders: SliderDefinition[] = [
    {
      key: 'monthlyVisitors',
      id: 'datalab-monthly-visitors',
      min: 500,
      max: 50000,
      step: 500,
      label: copy.controls.monthlyVisitorsLabel,
      unit: copy.controls.monthlyVisitorsUnit,
    },
    {
      key: 'baselineRate',
      id: 'datalab-baseline-rate',
      min: 0.5,
      max: 8,
      step: 0.1,
      label: copy.controls.baselineRateLabel,
      unit: copy.controls.baselineRateUnit,
    },
    {
      key: 'targetRate',
      id: 'datalab-target-rate',
      min: 0.8,
      max: 12,
      step: 0.1,
      label: copy.controls.targetRateLabel,
      unit: copy.controls.targetRateUnit,
    },
    {
      key: 'avgDealValue',
      id: 'datalab-avg-deal-value',
      min: 150,
      max: 5000,
      step: 50,
      label: copy.controls.avgDealValueLabel,
      unit: copy.controls.avgDealValueUnit,
    },
  ];

  return (
    <div>
      <p className="font-mono text-xs tracking-wider text-dark-accent-mint uppercase">
        {copy.eyebrow}
      </p>
      <h2 className="mt-4 max-w-[26ch] font-display text-2xl font-bold tracking-tight text-dark-text-primary md:text-4xl">
        {copy.heading}
      </h2>
      <p className="mt-4 max-w-[70ch] text-base text-dark-text-secondary md:text-lg">
        {copy.subtitle}
      </p>

      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
        {sliders.map((slider) => (
          <div key={slider.key}>
            <div className="flex items-baseline justify-between gap-4">
              <label htmlFor={slider.id} className="text-sm font-medium text-dark-text-primary">
                {slider.label}
              </label>
              <span className="shrink-0 font-mono text-sm text-dark-accent-mint tabular-nums">
                {formatSliderValue(slider.key, values[slider.key], locale, slider.unit)}
              </span>
            </div>
            <input
              id={slider.id}
              type="range"
              min={slider.min}
              max={slider.max}
              step={slider.step}
              value={values[slider.key]}
              onChange={(event) => handleSliderChange(slider.key, event.target.value)}
              className="mt-3 h-11 w-full cursor-pointer accent-dark-cta-bg focus-visible:outline-dark-cta-bg"
            />
          </div>
        ))}
      </div>

      <div role="group" aria-label={copy.presets.groupLabel} className="mt-8 flex flex-wrap gap-3">
        {PRESET_ORDER.map((presetId) => {
          const isActive = activePreset === presetId;
          return (
            <button
              key={presetId}
              type="button"
              aria-pressed={isActive}
              onClick={() => handlePreset(presetId)}
              className={[
                'inline-flex min-h-[44px] cursor-pointer items-center rounded-full border px-4 text-sm transition-colors duration-200 focus-visible:outline-dark-cta-bg',
                isActive
                  ? 'border-dark-cta-bg bg-dark-cta-bg text-dark-cta-text'
                  : 'border-dark-border bg-dark-surface text-dark-text-secondary hover:border-dark-accent-mint hover:text-dark-text-primary',
              ].join(' ')}
            >
              {copy.presets[PRESET_COPY_KEYS[presetId]]}
            </button>
          );
        })}
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex min-h-[44px] cursor-pointer items-center rounded-full border border-dark-accent-mint/50 bg-dark-surface px-4 text-sm text-dark-text-primary transition-colors duration-200 hover:border-dark-accent-mint focus-visible:outline-dark-cta-bg"
        >
          {copy.presets.resetLabel}
        </button>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-dark-border bg-dark-surface p-6">
          <dl className="space-y-5">
            <div>
              <dt className="font-mono text-xs tracking-wider text-dark-text-secondary uppercase">
                {copy.outputs.currentLeadsLabel}
              </dt>
              <dd className="mt-1 font-mono text-2xl font-medium text-dark-text-primary tabular-nums md:text-3xl">
                {formatNumber(baselineLeads, locale, 0)}
                <span className="ml-1.5 text-xs font-normal text-dark-text-secondary">
                  {copy.outputs.leadsUnit}
                </span>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs tracking-wider text-dark-text-secondary uppercase">
                {copy.outputs.projectedLeadsLabel}
              </dt>
              <dd className="mt-1 font-mono text-2xl font-medium text-dark-text-primary tabular-nums md:text-3xl">
                {formatNumber(projectedLeads, locale, 0)}
                <span className="ml-1.5 text-xs font-normal text-dark-text-secondary">
                  {copy.outputs.leadsUnit}
                </span>
              </dd>
            </div>
          </dl>
          <p className="mt-5 inline-flex items-center rounded-sm bg-dark-cta-bg/15 px-2.5 py-1 font-mono text-sm text-dark-cta-bg tabular-nums">
            {deltaValue}
          </p>
        </div>

        <div className="rounded-2xl border border-dark-border bg-dark-surface p-6">
          <p className="font-mono text-xs tracking-wider text-dark-text-secondary uppercase">
            {copy.outputs.monthlyLiftLabel}
          </p>
          <p className="mt-3 font-mono text-2xl font-medium text-dark-cta-bg tabular-nums md:text-3xl">
            {monthlyLiftValue}
          </p>
        </div>

        <div className="rounded-2xl border border-dark-border bg-dark-surface p-6">
          <p className="font-mono text-xs tracking-wider text-dark-text-secondary uppercase">
            {copy.outputs.annualLiftLabel}
          </p>
          <p className="mt-3 font-mono text-2xl font-medium text-dark-cta-bg tabular-nums md:text-3xl">
            {annualLiftValue}
          </p>
        </div>
      </div>

      <figure className="mt-10 rounded-2xl border border-dark-border bg-dark-surface p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-5">
            <span className="inline-flex items-center gap-2 text-sm text-dark-text-secondary">
              <span aria-hidden="true" className="h-3 w-3 rounded-sm bg-viz-dark-2" />
              {copy.chart.baselineLegend}
            </span>
            <span className="inline-flex items-center gap-2 text-sm text-dark-text-secondary">
              <span aria-hidden="true" className="h-3 w-3 rounded-sm bg-viz-dark-1" />
              {copy.chart.projectedLegend}
            </span>
          </div>
          <p className="font-mono text-xs tracking-wider text-dark-text-secondary uppercase">
            {copy.chart.verticalLabel}
          </p>
        </div>

        <div ref={chartContainerRef} className="mt-6">
          <svg
            role="img"
            aria-label={chartAriaLabel}
            viewBox={`0 0 ${viewBoxWidth} ${SVG_HEIGHT}`}
            preserveAspectRatio="xMinYMid meet"
            className="block w-full"
            style={{ height: SVG_HEIGHT }}
          >
            <g aria-hidden="true">
              <rect
                x={0}
                y={BAR_ROW_ONE_Y}
                width={barMaxWidth}
                height={BAR_HEIGHT}
                rx={6}
                className="fill-dark-border"
              />
              <rect
                x={0}
                y={BAR_ROW_ONE_Y}
                width={barMaxWidth}
                height={BAR_HEIGHT}
                rx={6}
                className="fill-viz-dark-2 transition-transform duration-500 ease-out"
                style={{ transform: `scaleX(${baselineRatio})`, transformOrigin: '0 0' }}
              />
              <text
                x={viewBoxWidth - VALUE_LABEL_RIGHT_PADDING}
                y={BAR_ROW_ONE_Y + BAR_HEIGHT / 2 + 5}
                textAnchor="end"
                className="fill-dark-text-primary font-mono text-sm tabular-nums"
              >
                {formatNumber(baselineLeads, locale, 0)}
              </text>

              <rect
                x={0}
                y={BAR_ROW_TWO_Y}
                width={barMaxWidth}
                height={BAR_HEIGHT}
                rx={6}
                className="fill-dark-border"
              />
              <rect
                x={0}
                y={BAR_ROW_TWO_Y}
                width={barMaxWidth}
                height={BAR_HEIGHT}
                rx={6}
                className="fill-viz-dark-1 transition-transform duration-500 ease-out"
                style={{ transform: `scaleX(${projectedRatio})`, transformOrigin: '0 0' }}
              />
              <text
                x={viewBoxWidth - VALUE_LABEL_RIGHT_PADDING}
                y={BAR_ROW_TWO_Y + BAR_HEIGHT / 2 + 5}
                textAnchor="end"
                className="fill-dark-text-primary font-mono text-sm tabular-nums"
              >
                {formatNumber(projectedLeads, locale, 0)}
              </text>
            </g>
          </svg>
        </div>
      </figure>

      <div className="mt-10 flex flex-col gap-6 border-t border-dark-border pt-8 lg:flex-row lg:items-center lg:justify-between">
        <p className="max-w-[70ch] text-xs leading-relaxed text-dark-text-secondary">
          {copy.disclaimer}
        </p>
        <a
          href={ctaHref}
          className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-md bg-dark-cta-bg px-7 text-base font-semibold text-dark-cta-text transition-colors duration-200 hover:bg-dark-cta-hover focus-visible:outline-dark-cta-bg"
        >
          {ctaLabel}
        </a>
      </div>
    </div>
  );
}
