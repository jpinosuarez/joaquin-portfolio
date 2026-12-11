/**
 * ProjectBriefWizard — the 5-step interactive project brief behind the
 * "Start a project" / "Projekt anfragen" consultative CTAs.
 *
 * Pre-authorized Phase 3 island (`.clinerules/01-architecture-astro.md`).
 * Static HTML cannot satisfy this requirement: the flow is stateful across five
 * conditional steps (Step 04 is skipped for fixed-fee intents), needs keyboard
 * shortcuts, focus management and contextual `?intent=` pre-selection from the
 * Services page, and ends in an asynchronous first-party submission with
 * simulated and confirmed states. Everything runs natively in React 19 — no
 * third-party embeds, no third-party requests until the visitor reaches Step 05
 * (where Cloudflare Turnstile is lazy-loaded for bot protection), and every
 * visible string comes from the typed `wizard` prop.
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import type { ContactWizard } from '@i18n/en';
import type { Locale } from '@i18n/routes';

interface Props {
  locale: Locale;
  wizard: ContactWizard;
  privacyHref: string;
  calUrl: string;
  apiEndpoint?: string;
  turnstileSiteKey?: string;
}

type StepId = 'problem' | 'intent' | 'timeline' | 'budget' | 'contact' | 'confirmation';
type OptionStep = 'problem' | 'intent' | 'timeline' | 'budget';
type ProgressStep = 'problem' | 'intent' | 'timeline' | 'budget' | 'contact';
type ProblemId = ContactWizard['steps']['problem']['options'][number]['id'];
type IntentId = ContactWizard['steps']['intent']['options'][number]['id'];
type TimelineId = ContactWizard['steps']['timeline']['options'][number]['id'];
type BudgetId = ContactWizard['steps']['budget']['options'][number]['id'];
type BudgetRange = BudgetId | 'audit_590' | 'advisory_custom' | '';

interface WizardOptionView {
  id: string;
  keyLabel: string;
  title: string;
  description?: string;
}

interface SummaryRow {
  label: string;
  value: string;
}

interface BriefAnswers {
  problem: ProblemId | '';
  intent: IntentId | '';
  currentUrl: string;
  timeline: TimelineId | '';
  budgetRange: BudgetRange;
  name: string;
  email: string;
  message: string;
  privacyConsent: boolean;
}

type FieldErrors = Partial<Record<'name' | 'email' | 'url' | 'consent', string>>;

interface TurnstileRenderOptions {
  sitekey: string;
  theme: 'light' | 'dark' | 'auto';
  language?: string;
  callback?: (token: string) => void;
  'expired-callback'?: () => void;
  'error-callback'?: () => void;
}

interface TurnstileRenderApi {
  render(container: HTMLElement, options: TurnstileRenderOptions): string;
  reset(widgetId: string): void;
  remove(widgetId: string): void;
}

declare global {
  interface Window {
    turnstile?: TurnstileRenderApi;
  }
}

const TURNSTILE_SCRIPT_URL =
  'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

let turnstileScriptPromise: Promise<void> | null = null;

/**
 * Injects the Turnstile script exactly once, lazily. Called only from the Step 05
 * effect, so no third-party request happens on page load or on Steps 01–04
 * (§ 25 TDDDG data minimisation).
 */
function loadTurnstileScript(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if (window.turnstile) return Promise.resolve();
  if (turnstileScriptPromise) return turnstileScriptPromise;

  turnstileScriptPromise = new Promise<void>((resolve) => {
    const script = document.createElement('script');
    script.src = TURNSTILE_SCRIPT_URL;
    script.async = true;
    script.defer = true;
    script.addEventListener('load', () => resolve());
    script.addEventListener('error', () => {
      turnstileScriptPromise = null;
      resolve();
    });
    document.head.appendChild(script);
  });

  return turnstileScriptPromise;
}

const ORDERED_STEPS: readonly ProgressStep[] = [
  'problem',
  'intent',
  'timeline',
  'budget',
  'contact',
];

const EMPTY_OPTIONS: readonly WizardOptionView[] = [];

const EMPTY_ANSWERS: BriefAnswers = {
  problem: '',
  intent: '',
  currentUrl: '',
  timeline: '',
  budgetRange: '',
  name: '',
  email: '',
  message: '',
  privacyConsent: false,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MESSAGE_LIMIT = 500;
const AUTO_ADVANCE_MS = 280;

const PRIMARY_BUTTON_CLASS =
  'inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-md bg-light-cta-bg px-5 text-sm font-semibold text-light-cta-text transition-colors duration-200 hover:bg-light-cta-hover focus-visible:outline-light-cta-bg disabled:cursor-not-allowed disabled:opacity-60 md:text-base';

const SECONDARY_BUTTON_CLASS =
  'inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-md border border-light-text-primary/25 bg-light-card px-5 text-sm font-semibold text-light-text-primary transition-colors duration-200 hover:border-light-cta-bg hover:text-light-cta-bg focus-visible:outline-light-cta-bg md:text-base';

const GHOST_BUTTON_CLASS =
  'inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-sm font-semibold text-light-cta-bg underline-offset-4 hover:text-light-cta-hover hover:underline focus-visible:outline-light-cta-bg';

const FIELD_BASE_CLASS =
  'mt-2 min-h-[44px] w-full rounded-md border bg-light-base px-4 py-2.5 text-base text-light-text-primary placeholder:text-light-text-secondary focus-visible:outline-light-cta-bg';

const LABEL_CLASS = 'block text-sm font-semibold text-light-text-primary';

const ERROR_CLASS = 'mt-1.5 text-sm font-semibold text-light-accent-violet';

const OPTION_BASE_CLASS =
  'flex min-h-[44px] w-full cursor-pointer items-start gap-3 rounded-xl border px-4 py-3.5 text-left transition-colors duration-200 focus-visible:outline-light-cta-bg';

const OPTION_SELECTED_CLASS = 'border-light-cta-bg bg-light-cta-bg/5';

const OPTION_IDLE_CLASS = 'border-light-border bg-light-base hover:border-light-cta-bg';

function isOptionStep(value: StepId): value is OptionStep {
  return value === 'problem' || value === 'intent' || value === 'timeline' || value === 'budget';
}

/**
 * Step 04 is conditional: the fixed-fee audit and the advisory/retainer paths
 * never ask for a budget range.
 */
function isBudgetSkipped(intent: IntentId | ''): boolean {
  return intent === 'audit' || intent === 'retainer_advisory';
}

/**
 * Resolves the budget value recorded internally for skipped Step 04 intents.
 */
function resolveBudgetRange(answers: BriefAnswers): BudgetRange {
  if (answers.intent === 'audit') return 'audit_590';
  if (answers.intent === 'retainer_advisory') return 'advisory_custom';
  return answers.budgetRange;
}

/**
 * Validates the optional current-website URL. Empty input is valid; anything
 * else must parse as an absolute http(s) URL with a dotted hostname.
 */
function parseCurrentUrl(raw: string): { value: string; valid: boolean } {
  const trimmed = raw.trim();
  if (trimmed === '') return { value: '', valid: true };
  const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(withScheme);
    if (!parsed.hostname.includes('.')) return { value: trimmed, valid: false };
    return { value: parsed.toString(), valid: true };
  } catch {
    return { value: trimmed, valid: false };
  }
}

/**
 * Detects the simulated dry-run response shape used before the first-party
 * Cloudflare endpoint exists (Sub-step 3.1C).
 */
function isSimulatedPayload(payload: unknown): boolean {
  if (typeof payload !== 'object' || payload === null) return false;
  const record = payload as { ok?: unknown; simulated?: unknown };
  return record.ok === true && record.simulated === true;
}

/**
 * Decoupled, privacy-first telemetry hook: Block 3.2 will subscribe to this
 * event and forward it to PostHog Cloud EU only after explicit consent. No PII
 * is ever placed in `properties` and nothing leaves the browser here.
 */
function emitAnalytics(event: string, properties: Record<string, unknown>): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('portfolio:analytics', { detail: { event, properties } }));
}

function getStepCopy(
  wizard: ContactWizard,
  step: ProgressStep,
): { heading: string; subtitle: string } {
  switch (step) {
    case 'problem':
      return { heading: wizard.steps.problem.heading, subtitle: wizard.steps.problem.subtitle };
    case 'intent':
      return { heading: wizard.steps.intent.heading, subtitle: wizard.steps.intent.subtitle };
    case 'timeline':
      return { heading: wizard.steps.timeline.heading, subtitle: wizard.steps.timeline.subtitle };
    case 'budget':
      return { heading: wizard.steps.budget.heading, subtitle: wizard.steps.budget.subtitle };
    case 'contact':
      return { heading: wizard.steps.contact.heading, subtitle: wizard.steps.contact.subheading };
  }
}

/**
 * Builds the confirmation summary from dictionary copy only — the row labels are
 * the step headings and the values are the selected option titles. Skipped
 * budget steps are omitted rather than duplicated.
 */
function buildSummaryRows(wizard: ContactWizard, answers: BriefAnswers): SummaryRow[] {
  const rows: SummaryRow[] = [];

  const problem = wizard.steps.problem.options.find((option) => option.id === answers.problem);
  if (problem) rows.push({ label: wizard.steps.problem.heading, value: problem.title });

  const intent = wizard.steps.intent.options.find((option) => option.id === answers.intent);
  if (intent) rows.push({ label: wizard.steps.intent.heading, value: intent.title });

  if (answers.currentUrl.trim() !== '') {
    rows.push({ label: wizard.steps.intent.urlLabel, value: answers.currentUrl.trim() });
  }

  const timeline = wizard.steps.timeline.options.find((option) => option.id === answers.timeline);
  if (timeline) rows.push({ label: wizard.steps.timeline.heading, value: timeline.title });

  if (!isBudgetSkipped(answers.intent)) {
    const budget = wizard.steps.budget.options.find((option) => option.id === answers.budgetRange);
    if (budget) rows.push({ label: wizard.steps.budget.heading, value: budget.title });
  }

  return rows;
}

export default function ProjectBriefWizard({
  locale,
  wizard,
  privacyHref,
  calUrl,
  apiEndpoint = '/api/contact',
  turnstileSiteKey = '',
}: Props) {
  const [step, setStep] = useState<StepId>('problem');
  const [answers, setAnswers] = useState<BriefAnswers>(EMPTY_ANSWERS);
  const [isPreselected, setIsPreselected] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [simulated, setSimulated] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');

  const advanceTimer = useRef<number | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const urlInputRef = useRef<HTMLInputElement | null>(null);
  const shouldFocusUrl = useRef(false);
  const preselectedIntent = useRef<IntentId | null>(null);
  const skipInitialHeadingFocus = useRef(true);
  const turnstileContainerRef = useRef<HTMLDivElement | null>(null);
  const turnstileWidgetId = useRef<string | null>(null);
  const turnstileEnabled = turnstileSiteKey !== '';

  const clearAdvanceTimer = useCallback(() => {
    if (advanceTimer.current !== null) {
      window.clearTimeout(advanceTimer.current);
      advanceTimer.current = null;
    }
  }, []);

  const optionsForStep = useCallback(
    (current: StepId): readonly WizardOptionView[] => {
      switch (current) {
        case 'problem':
          return wizard.steps.problem.options;
        case 'intent':
          return wizard.steps.intent.options;
        case 'timeline':
          return wizard.steps.timeline.options;
        case 'budget':
          return wizard.steps.budget.options;
        default:
          return EMPTY_OPTIONS;
      }
    },
    [wizard],
  );

  const trackStepCompleted = useCallback(
    (completed: ProgressStep, skipped: boolean) => {
      emitAnalytics('brief_step_completed', {
        step_number: ORDERED_STEPS.indexOf(completed) + 1,
        skipped,
        preselected_intent: isPreselected ? answers.intent || null : null,
        locale,
      });
    },
    [answers.intent, isPreselected, locale],
  );

  const applyOption = useCallback((current: OptionStep, optionId: string) => {
    if (current === 'intent') {
      shouldFocusUrl.current = true;
      if (preselectedIntent.current !== null && optionId !== preselectedIntent.current) {
        setIsPreselected(false);
      }
    }
    setAnswers((previous) => {
      switch (current) {
        case 'problem':
          return { ...previous, problem: optionId as ProblemId };
        case 'intent':
          return { ...previous, intent: optionId as IntentId };
        case 'timeline':
          return { ...previous, timeline: optionId as TimelineId };
        case 'budget':
          return { ...previous, budgetRange: optionId as BudgetId };
        default:
          return previous;
      }
    });
    setFieldErrors((previous) => ({ ...previous, url: undefined }));
  }, []);

  const goToNext = useCallback(
    (from: StepId) => {
      clearAdvanceTimer();
      switch (from) {
        case 'problem':
          setStep('intent');
          return;
        case 'intent':
          setStep('timeline');
          return;
        case 'timeline': {
          if (isBudgetSkipped(answers.intent)) {
            setAnswers((previous) => ({
              ...previous,
              budgetRange: previous.intent === 'audit' ? 'audit_590' : 'advisory_custom',
            }));
            trackStepCompleted('budget', true);
            setStep('contact');
            return;
          }
          setStep('budget');
          return;
        }
        case 'budget':
          setStep('contact');
          return;
        default:
          return;
      }
    },
    [answers.intent, clearAdvanceTimer, trackStepCompleted],
  );

  const scheduleAdvance = useCallback(
    (from: OptionStep) => {
      clearAdvanceTimer();
      if (typeof window === 'undefined') return;
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      advanceTimer.current = window.setTimeout(
        () => {
          advanceTimer.current = null;
          goToNext(from);
        },
        prefersReducedMotion ? 0 : AUTO_ADVANCE_MS,
      );
    },
    [clearAdvanceTimer, goToNext],
  );

  const selectOption = useCallback(
    (current: OptionStep, optionId: string) => {
      clearAdvanceTimer();
      applyOption(current, optionId);
      // Step 02 deliberately waits for Continue so the visitor can paste a URL.
      if (current === 'intent') return;
      trackStepCompleted(current, false);
      scheduleAdvance(current);
    },
    [applyOption, clearAdvanceTimer, scheduleAdvance, trackStepCompleted],
  );

  const goBack = useCallback(() => {
    clearAdvanceTimer();
    switch (step) {
      case 'intent':
        setIsPreselected(false);
        setStep('problem');
        return;
      case 'timeline':
        setStep('intent');
        return;
      case 'budget':
        setStep('timeline');
        return;
      case 'contact':
        setStep(isBudgetSkipped(answers.intent) ? 'timeline' : 'budget');
        return;
      default:
        return;
    }
  }, [answers.intent, clearAdvanceTimer, step]);

  const handleIntentContinue = useCallback(() => {
    if (!answers.intent) return;
    const parsed = parseCurrentUrl(answers.currentUrl);
    if (!parsed.valid) {
      setFieldErrors({ url: wizard.steps.contact.validationErrors.urlInvalid });
      return;
    }
    setAnswers((previous) => ({ ...previous, currentUrl: parsed.value }));
    setFieldErrors({});
    clearAdvanceTimer();
    trackStepCompleted('intent', false);
    setStep('timeline');
  }, [answers.currentUrl, answers.intent, clearAdvanceTimer, trackStepCompleted, wizard]);

  const handleSubmit = useCallback(async () => {
    if (submitting) return;
    // A configured Turnstile widget must produce a token before we post.
    if (turnstileEnabled && turnstileToken === '') return;

    const errors: FieldErrors = {};
    if (answers.name.trim() === '') {
      errors.name = wizard.steps.contact.validationErrors.nameRequired;
    }
    if (!EMAIL_PATTERN.test(answers.email.trim())) {
      errors.email = wizard.steps.contact.validationErrors.emailInvalid;
    }
    if (!answers.privacyConsent) {
      errors.consent = wizard.steps.contact.validationErrors.consentRequired;
    }
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setSubmitError('');
      return;
    }

    setFieldErrors({});
    setSubmitError('');
    trackStepCompleted('contact', false);
    emitAnalytics('contact_form_submitted', {
      problem: answers.problem,
      intent: answers.intent,
      timeline: answers.timeline,
      budget_range: resolveBudgetRange(answers),
      has_url: answers.currentUrl.trim() !== '',
      locale,
    });

    const payload = {
      locale,
      problem: answers.problem,
      intent: answers.intent,
      currentUrl: answers.currentUrl.trim(),
      timeline: answers.timeline,
      budgetRange: resolveBudgetRange(answers),
      name: answers.name.trim(),
      email: answers.email.trim(),
      message: answers.message.trim(),
      privacyConsent: answers.privacyConsent,
      turnstileToken,
    };

    setSubmitting(true);
    try {
      const response = await fetch(apiEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      // Before Sub-step 3.1C ships the first-party Worker endpoint, the static
      // preview answers with 404/405/501. Treat that as a clean dry run.
      if (response.status === 404 || response.status === 405 || response.status === 501) {
        setSimulated(true);
        setStep('confirmation');
        return;
      }

      let parsed: unknown = null;
      try {
        parsed = await response.json();
      } catch {
        parsed = null;
      }

      if (response.ok) {
        setSimulated(isSimulatedPayload(parsed));
        setStep('confirmation');
        return;
      }

      setSubmitError(wizard.steps.contact.validationErrors.submitError);
    } catch {
      setSubmitError(wizard.steps.contact.validationErrors.submitError);
    } finally {
      setSubmitting(false);
    }
  }, [
    answers,
    apiEndpoint,
    locale,
    submitting,
    trackStepCompleted,
    turnstileEnabled,
    turnstileToken,
    wizard,
  ]);

  const removeTurnstileWidget = useCallback(() => {
    if (turnstileWidgetId.current !== null && typeof window !== 'undefined' && window.turnstile) {
      window.turnstile.remove(turnstileWidgetId.current);
    }
    turnstileWidgetId.current = null;
    setTurnstileToken('');
  }, []);

  const resetWizard = useCallback(() => {
    clearAdvanceTimer();
    removeTurnstileWidget();
    preselectedIntent.current = null;
    shouldFocusUrl.current = false;
    setAnswers(EMPTY_ANSWERS);
    setIsPreselected(false);
    setFieldErrors({});
    setSubmitError('');
    setSimulated(false);
    setSubmitting(false);
    setStep('problem');
  }, [clearAdvanceTimer, removeTurnstileWidget]);

  useEffect(() => () => clearAdvanceTimer(), [clearAdvanceTimer]);

  // Contextual pre-selection: the Services package CTAs deep-link with
  // `?intent=<id>`; a valid value opens Step 02 directly and shows the banner.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const candidate = new URLSearchParams(window.location.search).get('intent');
    if (!candidate) return;
    const match = wizard.steps.intent.options.find((option) => option.id === candidate);
    if (!match) return;
    preselectedIntent.current = match.id;
    setAnswers((previous) => ({ ...previous, intent: match.id }));
    setIsPreselected(true);
    setStep('intent');
  }, [wizard]);

  // Move focus to the new step heading after user-driven navigation only, so
  // hydration itself never steals focus.
  useEffect(() => {
    if (skipInitialHeadingFocus.current) {
      skipInitialHeadingFocus.current = false;
      return;
    }
    headingRef.current?.focus({ preventScroll: true });
  }, [step]);

  // Reveal + focus the optional URL field only right after the visitor actively
  // picks an intent option.
  useEffect(() => {
    if (step !== 'intent' || !shouldFocusUrl.current) return;
    shouldFocusUrl.current = false;
    urlInputRef.current?.focus({ preventScroll: true });
  }, [answers.intent, step]);

  // Keyboard shortcuts: 1–4 and a–d select option cards on Steps 01–04. Events
  // originating in form fields are ignored so typing never jumps steps.
  useEffect(() => {
    if (!isOptionStep(step)) return;
    const options = optionsForStep(step);

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target) {
        const tagName = target.tagName;
        if (
          tagName === 'INPUT' ||
          tagName === 'TEXTAREA' ||
          tagName === 'SELECT' ||
          target.isContentEditable
        ) {
          return;
        }
      }
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      const key = event.key.toLowerCase();
      let index = -1;
      if (key >= '1' && key <= '4') {
        index = Number(key) - 1;
      } else if (key >= 'a' && key <= 'd') {
        index = key.charCodeAt(0) - 'a'.charCodeAt(0);
      }
      if (index < 0 || index >= options.length) return;

      event.preventDefault();
      selectOption(step, options[index].id);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [optionsForStep, selectOption, step]);

  // Lazy Cloudflare Turnstile: the third-party script is injected only when the
  // visitor reaches Step 05 and a public site key is configured — never on page
  // load and never on Steps 01–04 (§ 25 TDDDG data minimisation).
  useEffect(() => {
    if (step !== 'contact' || !turnstileEnabled) return;
    let cancelled = false;
    setTurnstileToken('');

    const initialise = async () => {
      await loadTurnstileScript();
      if (cancelled || !window.turnstile || !turnstileContainerRef.current) return;
      if (turnstileWidgetId.current !== null) return;
      turnstileWidgetId.current = window.turnstile.render(turnstileContainerRef.current, {
        sitekey: turnstileSiteKey,
        theme: 'light',
        language: locale,
        callback: (token: string) => setTurnstileToken(token),
        'expired-callback': () => setTurnstileToken(''),
        'error-callback': () => setTurnstileToken(''),
      });
    };

    void initialise();

    return () => {
      cancelled = true;
    };
  }, [locale, step, turnstileEnabled, turnstileSiteKey]);

  // Drop the widget and its token whenever the visitor leaves Step 05, so no
  // expired token can ever be submitted from another step.
  useEffect(() => {
    if (step === 'contact') return;
    removeTurnstileWidget();
  }, [removeTurnstileWidget, step]);

  const copy = getStepCopy(wizard, step as ProgressStep);
  const currentStepNumber = ORDERED_STEPS.indexOf(step as ProgressStep) + 1;
  const canGoBack = step !== 'problem' && step !== 'confirmation';
  const summaryRows = buildSummaryRows(wizard, answers);
  const confirmation = wizard.steps.contact.confirmation;
  const fieldClassName = (invalid: boolean) =>
    `${FIELD_BASE_CLASS} ${invalid ? 'border-light-accent-violet' : 'border-light-border'}`;

  const renderOptionGrid = (
    options: readonly WizardOptionView[],
    selectedId: string,
    current: OptionStep,
  ) => (
    <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
      {options.map((option) => {
        const isSelected = option.id === selectedId;
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={isSelected}
            onClick={() => selectOption(current, option.id)}
            className={`${OPTION_BASE_CLASS} ${isSelected ? OPTION_SELECTED_CLASS : OPTION_IDLE_CLASS}`}
          >
            <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded border border-light-border bg-light-card font-mono text-xs font-semibold text-light-text-secondary tabular-nums">
              {option.keyLabel}
            </span>
            <span className="flex flex-col">
              <span className="font-display text-base font-bold text-light-text-primary">
                {option.title}
              </span>
              {option.description ? (
                <span className="mt-1 text-sm leading-relaxed text-light-text-secondary">
                  {option.description}
                </span>
              ) : null}
            </span>
          </button>
        );
      })}
    </div>
  );

  if (step === 'confirmation') {
    return (
      <section
        aria-labelledby="project-brief-heading"
        className="rounded-2xl border border-light-border bg-light-card p-6 md:p-8"
      >
        <p className="font-mono text-xs font-semibold tracking-wider text-light-cta-bg uppercase tabular-nums">
          {confirmation.eyebrow}
        </p>
        <h2
          id="project-brief-heading"
          ref={headingRef}
          tabIndex={-1}
          className="mt-3 font-display text-xl font-bold tracking-tight text-light-text-primary md:text-2xl"
        >
          {confirmation.heading}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-light-text-secondary md:text-base">
          {confirmation.body}
        </p>

        {simulated ? (
          <p
            role="status"
            className="mt-4 rounded-lg border border-light-cta-bg/30 bg-light-cta-bg/5 px-4 py-3 text-sm font-medium text-light-text-primary"
          >
            {confirmation.simulatedNotice}
          </p>
        ) : null}

        {summaryRows.length > 0 ? (
          <div className="mt-6 rounded-xl border border-light-border bg-light-base p-4 md:p-5">
            <h3 className="font-display text-base font-bold text-light-text-primary">
              {confirmation.summaryHeading}
            </h3>
            <dl className="mt-3 space-y-2 text-sm">
              {summaryRows.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col gap-0.5 border-b border-light-border/60 pb-2 last:border-b-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between sm:gap-6"
                >
                  <dt className="font-semibold text-light-text-secondary">{row.label}</dt>
                  <dd className="break-words text-light-text-primary sm:text-right">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        ) : null}

        <a
          href={calUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${SECONDARY_BUTTON_CLASS} mt-6 w-full sm:w-auto`}
        >
          {confirmation.calCtaLabel}
        </a>
        <p className="mt-3 text-xs leading-relaxed text-light-text-secondary">
          {confirmation.calPrivacyNote}
        </p>

        <div className="mt-7">
          <button type="button" className={GHOST_BUTTON_CLASS} onClick={resetWizard}>
            {confirmation.resetLabel}
          </button>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-labelledby="project-brief-heading"
      className="rounded-2xl border border-light-border bg-light-card p-6 md:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-xs font-semibold tracking-wider text-light-cta-bg uppercase tabular-nums">
          {`${wizard.stepLabel} ${String(currentStepNumber).padStart(2, '0')} ${wizard.ofLabel} ${String(ORDERED_STEPS.length).padStart(2, '0')}`}
        </p>
        {isOptionStep(step) ? (
          <p className="font-mono text-xs tracking-wider text-light-text-secondary">
            {wizard.keyboardHint}
          </p>
        ) : null}
      </div>

      {isPreselected ? (
        <p
          role="status"
          className="mt-4 rounded-lg border border-light-cta-bg/30 bg-light-cta-bg/5 px-4 py-3 text-sm font-medium text-light-text-primary"
        >
          {wizard.preselectedBanner}
        </p>
      ) : null}

      <div aria-live="polite" className="mt-5">
        <h2
          id="project-brief-heading"
          ref={headingRef}
          tabIndex={-1}
          className="font-display text-xl font-bold tracking-tight text-light-text-primary md:text-2xl"
        >
          {copy.heading}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-light-text-secondary md:text-base">
          {copy.subtitle}
        </p>
      </div>

      {step === 'problem'
        ? renderOptionGrid(wizard.steps.problem.options, answers.problem, 'problem')
        : null}

      {step === 'intent' ? (
        <div>
          {renderOptionGrid(wizard.steps.intent.options, answers.intent, 'intent')}
          {answers.intent ? (
            <div className="mt-6">
              <label htmlFor="current-url" className={LABEL_CLASS}>
                {wizard.steps.intent.urlLabel}{' '}
                <span className="ml-1 inline-block rounded bg-light-mint px-2 py-0.5 align-middle font-mono text-[11px] font-semibold tracking-wider text-light-text-secondary uppercase">
                  {wizard.optionalLabel}
                </span>
              </label>
              <input
                id="current-url"
                ref={urlInputRef}
                type="url"
                name="currentUrl"
                inputMode="url"
                autoComplete="url"
                placeholder={wizard.steps.intent.urlPlaceholder}
                value={answers.currentUrl}
                onChange={(event) => {
                  const value = event.target.value;
                  setAnswers((previous) => ({ ...previous, currentUrl: value }));
                  setFieldErrors((previous) => ({ ...previous, url: undefined }));
                }}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    event.preventDefault();
                    handleIntentContinue();
                  }
                }}
                aria-invalid={fieldErrors.url ? true : undefined}
                aria-describedby={fieldErrors.url ? 'current-url-error' : undefined}
                className={fieldClassName(Boolean(fieldErrors.url))}
              />
              {fieldErrors.url ? (
                <p id="current-url-error" role="alert" className={ERROR_CLASS}>
                  {fieldErrors.url}
                </p>
              ) : null}
            </div>
          ) : null}
          {answers.intent ? (
            <div className="mt-6">
              <button type="button" className={PRIMARY_BUTTON_CLASS} onClick={handleIntentContinue}>
                {wizard.continueLabel}
              </button>
            </div>
          ) : null}
        </div>
      ) : null}

      {step === 'timeline'
        ? renderOptionGrid(wizard.steps.timeline.options, answers.timeline, 'timeline')
        : null}

      {step === 'budget'
        ? renderOptionGrid(wizard.steps.budget.options, answers.budgetRange, 'budget')
        : null}

      {step === 'contact' ? (
        <form
          noValidate
          className="mt-6 space-y-5"
          onSubmit={(event) => {
            event.preventDefault();
            void handleSubmit();
          }}
        >
          <div>
            <label htmlFor="brief-name" className={LABEL_CLASS}>
              {wizard.steps.contact.nameLabel}
            </label>
            <input
              id="brief-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              placeholder={wizard.steps.contact.namePlaceholder}
              value={answers.name}
              onChange={(event) => {
                const value = event.target.value;
                setAnswers((previous) => ({ ...previous, name: value }));
                setFieldErrors((previous) => ({ ...previous, name: undefined }));
              }}
              aria-invalid={fieldErrors.name ? true : undefined}
              aria-describedby={fieldErrors.name ? 'brief-name-error' : undefined}
              className={fieldClassName(Boolean(fieldErrors.name))}
            />
            {fieldErrors.name ? (
              <p id="brief-name-error" role="alert" className={ERROR_CLASS}>
                {fieldErrors.name}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="brief-email" className={LABEL_CLASS}>
              {wizard.steps.contact.emailLabel}
            </label>
            <input
              id="brief-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder={wizard.steps.contact.emailPlaceholder}
              value={answers.email}
              onChange={(event) => {
                const value = event.target.value;
                setAnswers((previous) => ({ ...previous, email: value }));
                setFieldErrors((previous) => ({ ...previous, email: undefined }));
              }}
              aria-invalid={fieldErrors.email ? true : undefined}
              aria-describedby={fieldErrors.email ? 'brief-email-error' : undefined}
              className={fieldClassName(Boolean(fieldErrors.email))}
            />
            {fieldErrors.email ? (
              <p id="brief-email-error" role="alert" className={ERROR_CLASS}>
                {fieldErrors.email}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="brief-message" className={LABEL_CLASS}>
              {wizard.steps.contact.messageLabel}
            </label>
            <textarea
              id="brief-message"
              name="message"
              rows={4}
              maxLength={MESSAGE_LIMIT}
              placeholder={wizard.steps.contact.messagePlaceholder}
              value={answers.message}
              onChange={(event) => {
                const value = event.target.value;
                setAnswers((previous) => ({ ...previous, message: value }));
              }}
              className={`${FIELD_BASE_CLASS} border-light-border`}
            />
            <p className="mt-1.5 text-right font-mono text-xs text-light-text-secondary tabular-nums">
              {answers.message.length} / {MESSAGE_LIMIT} {wizard.steps.contact.messageCounterLabel}
            </p>
          </div>

          <div className="rounded-xl border border-light-border bg-light-base p-4">
            <div className="flex items-start gap-3">
              <input
                id="brief-consent"
                name="privacyConsent"
                type="checkbox"
                checked={answers.privacyConsent}
                onChange={(event) => {
                  const checked = event.target.checked;
                  setAnswers((previous) => ({ ...previous, privacyConsent: checked }));
                  setFieldErrors((previous) => ({ ...previous, consent: undefined }));
                }}
                aria-invalid={fieldErrors.consent ? true : undefined}
                aria-describedby={fieldErrors.consent ? 'brief-consent-error' : undefined}
                className="mt-1 h-5 w-5 shrink-0 rounded border-light-border accent-light-cta-bg focus-visible:outline-light-cta-bg"
              />
              <p className="text-sm leading-relaxed text-light-text-secondary">
                <label htmlFor="brief-consent" className="cursor-pointer">
                  {wizard.steps.contact.privacyConsentLabel}
                </label>{' '}
                <a
                  href={privacyHref}
                  className="font-semibold text-light-cta-bg underline underline-offset-4 hover:text-light-cta-hover focus-visible:outline-light-cta-bg"
                >
                  {wizard.steps.contact.privacyConsentLinkLabel}
                </a>
              </p>
            </div>
            {fieldErrors.consent ? (
              <p id="brief-consent-error" role="alert" className={ERROR_CLASS}>
                {fieldErrors.consent}
              </p>
            ) : null}
          </div>

          {turnstileEnabled ? (
            <div className="mt-2">
              <div ref={turnstileContainerRef} className="min-h-16" />
              {turnstileToken === '' ? (
                <p
                  role="status"
                  className="mt-2 font-mono text-xs tracking-wider text-light-text-secondary"
                >
                  {wizard.steps.contact.turnstilePendingLabel}
                </p>
              ) : null}
            </div>
          ) : null}

          {submitError ? (
            <p role="alert" className={ERROR_CLASS}>
              {submitError}
            </p>
          ) : null}

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="submit"
              disabled={submitting || (turnstileEnabled && turnstileToken === '')}
              className={PRIMARY_BUTTON_CLASS}
            >
              {submitting ? wizard.steps.contact.submittingLabel : wizard.steps.contact.submitLabel}
            </button>
          </div>
        </form>
      ) : null}

      {canGoBack ? (
        <div className="mt-7">
          <button type="button" className={GHOST_BUTTON_CLASS} onClick={goBack}>
            <span aria-hidden="true">←</span>
            {wizard.backLabel}
          </button>
        </div>
      ) : null}
    </section>
  );
}
