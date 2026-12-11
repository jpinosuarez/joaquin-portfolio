/**
 * Cloudflare Worker (Static Assets mode) for `joaquin-portfolio`.
 *
 * This Worker owns exactly one dynamic route — `POST /api/contact` — and hands
 * every other request straight to the static Astro build in `./dist` through the
 * `ASSETS` binding. The site itself stays fully static: only the two contact
 * pages hydrate the ProjectBriefWizard island.
 *
 * Why this file carries inline light-surface hex constants and localized EN/DE
 * email templates: transactional email is rendered in a separate runtime that
 * cannot consume the Tailwind `@theme` tokens from `src/styles/global.css` or the
 * Astro i18n dictionaries. The palette below mirrors those tokens 1-to-1 and is
 * therefore a sanctioned, documented exception to the design-token hex audit —
 * exactly like the static DataViz SVGs in `src/assets/projects/`.
 *
 * Secrets never live in the repository. `TURNSTILE_SECRET_KEY`, `BREVO_API_KEY`,
 * `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, and `CONTACT_FROM_NAME` are provided
 * at runtime (`wrangler secret put` in production, `.dev.vars` locally — both
 * outside version control).
 */

interface Env {
  ASSETS: {
    fetch(input: Request | string, init?: RequestInit): Promise<Response>;
  };
  TURNSTILE_SECRET_KEY?: string;
  BREVO_API_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
  CONTACT_FROM_NAME?: string;
}

type Locale = 'en' | 'de';

interface ContactPayload {
  locale: Locale;
  problem: string;
  intent: string;
  timeline: string;
  budgetRange: string;
  currentUrl: string;
  name: string;
  email: string;
  message: string;
  privacyConsent: boolean;
  turnstileToken: string;
}

const CONTACT_ROUTE = '/api/contact';
const TURNSTILE_VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const BREVO_SEND_URL = 'https://api.brevo.com/v3/smtp/email';
const CAL_BOOKING_URL = 'https://cal.com/joaquinpinosuarez/20min';
const SIGNATURE_NAME = 'Dante Joaquín Pino Suárez · Berlin';

/* Sanctioned inline-email palette — mirrors the light-surface @theme tokens. */
const EMAIL_BG = '#F7FAF8';
const EMAIL_CARD = '#FFFDFD';
const EMAIL_BORDER = '#CFD8D3';
const EMAIL_ACCENT = '#1129D3';
const EMAIL_TEXT = '#14034B';
const EMAIL_TEXT_MUTED = '#4B5168';
const EMAIL_FONT = "system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_NAME = 120;
const MAX_EMAIL = 254;
const MAX_FIELD = 200;
const MAX_URL = 2048;
const MAX_MESSAGE = 1000;
const MAX_TOKEN = 2048;

type LabelTable = Record<string, string>;

/* Human-readable labels for the wizard's machine ids (natural Du register). */
const PROBLEM_LABELS: Record<Locale, LabelTable> = {
  en: {
    low_inquiries: 'Website looks outdated or brings no inquiries',
    no_website: 'No website yet — wants a proper launch',
    broken_analytics: 'Analytics are broken, unclear, or not GDPR-ready',
    second_opinion: 'Wants a second opinion before a redesign or ads',
  },
  de: {
    low_inquiries: 'Website wirkt veraltet oder bringt keine Anfragen',
    no_website: 'Noch keine Website – sauberer Start gewünscht',
    broken_analytics: 'Analytics sind kaputt, unklar oder nicht DSGVO-bereit',
    second_opinion: 'Zweite Meinung vor Redesign- oder Ads-Investition',
  },
};

const INTENT_LABELS: Record<Locale, LabelTable> = {
  en: {
    web_design: 'New conversion-focused website or redesign',
    audit: 'Website UX, Speed & Analytics Check (from 590 € net)',
    tracking_analytics: 'Privacy-friendly tracking & BI dashboards',
    retainer_advisory: 'Ongoing care, advisory, or custom inquiry',
  },
  de: {
    web_design: 'Neue conversion-fokussierte Website oder Redesign',
    audit: 'Website-UX-, Speed- & Analytics-Check (ab 590 € netto)',
    tracking_analytics: 'Datenschutzfreundliches Tracking & BI-Dashboards',
    retainer_advisory: 'Laufende Betreuung, Beratung oder individuelle Anfrage',
  },
};

const TIMELINE_LABELS: Record<Locale, LabelTable> = {
  en: {
    asap_2_4w: 'As soon as possible (2–4 weeks)',
    '1_3_months': 'Within 1–3 months',
    flexible: 'Flexible / exploring options',
  },
  de: {
    asap_2_4w: 'So bald wie möglich (2–4 Wochen)',
    '1_3_months': 'Innerhalb von 1–3 Monaten',
    flexible: 'Flexibel / Orientierung offen',
  },
};

const BUDGET_LABELS: Record<Locale, LabelTable> = {
  en: {
    under_1500: 'Under 1.500 €',
    '1500_3500': '1.500 – 3.500 €',
    over_3500: '3.500 €+',
    unsure_scope: 'Not sure yet — scope it together',
    audit_590: 'Fixed audit fee — from 590 € net',
    advisory_custom: 'Advisory / retainer — scoped together',
  },
  de: {
    under_1500: 'Unter 1.500 €',
    '1500_3500': '1.500 – 3.500 €',
    over_3500: '3.500 €+',
    unsure_scope: 'Noch unsicher – gemeinsam eingrenzen',
    audit_590: 'Fester Audit-Preis – ab 590 € netto',
    advisory_custom: 'Beratung / Retainer – gemeinsam eingrenzen',
  },
};

interface ResolvedLabels {
  problem: string;
  intent: string;
  timeline: string;
  budget: string;
}

function resolveLabel(table: Record<Locale, LabelTable>, locale: Locale, value: string): string {
  return table[locale][value] ?? value;
}

function resolveLabels(payload: ContactPayload): ResolvedLabels {
  return {
    problem: resolveLabel(PROBLEM_LABELS, payload.locale, payload.problem),
    intent: resolveLabel(INTENT_LABELS, payload.locale, payload.intent),
    timeline: resolveLabel(TIMELINE_LABELS, payload.locale, payload.timeline),
    budget:
      payload.budgetRange === ''
        ? '—'
        : resolveLabel(BUDGET_LABELS, payload.locale, payload.budgetRange),
  };
}

interface ProspectCopy {
  eyebrow: string;
  greeting: string;
  intro: string;
  promise: string;
  labels: {
    problem: string;
    intent: string;
    url: string;
    timeline: string;
    budget: string;
    message: string;
  };
  calLead: string;
  calNote: string;
  legalHeading: string;
}

/* Bilingual prospect confirmation copy — professional Du register. */
const PROSPECT_COPY: Record<Locale, ProspectCopy> = {
  en: {
    eyebrow: 'BRIEF RECEIVED',
    greeting: 'Hi {name},',
    intro:
      'Thanks for your project brief — it has arrived. I will review your answers and your current website before we talk.',
    promise: 'You will hear back from me within 1 business day.',
    labels: {
      problem: 'Problem',
      intent: 'Solution / intent',
      url: 'Current website',
      timeline: 'Timeline',
      budget: 'Budget / scope',
      message: 'Your message',
    },
    calLead: 'Prefer to talk sooner?',
    calNote:
      'The booking link opens Cal.com externally. This email loads no images, no tracking pixels, and no cookies.',
    legalHeading: 'Information pursuant to § 5 DDG',
  },
  de: {
    eyebrow: 'BRIEFING ERHALTEN',
    greeting: 'Hallo {name},',
    intro:
      'danke für dein Projekt-Briefing – es ist angekommen. Ich prüfe deine Antworten und deine aktuelle Website, bevor wir sprechen.',
    promise: 'Du hörst innerhalb eines Werktags von mir.',
    labels: {
      problem: 'Problem',
      intent: 'Lösung / Ziel',
      url: 'Aktuelle Website',
      timeline: 'Zeitrahmen',
      budget: 'Budget / Umfang',
      message: 'Deine Nachricht',
    },
    calLead: 'Lieber früher sprechen?',
    calNote:
      'Der Buchungslink öffnet Cal.com extern. Diese E-Mail lädt keine Bilder, keine Tracking-Pixel und keine Cookies.',
    legalHeading: 'Angaben gemäß § 5 DDG',
  },
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function singleLine(value: string): string {
  return value.replace(/[\r\n\t]+/g, ' ').trim();
}

function stripTags(value: string): string {
  return value.replace(/<[^>]*>/g, '');
}

function htmlBreaks(value: string): string {
  return escapeHtml(value).replace(/\r?\n/g, '<br />');
}

function jsonResponse(status: number, body: Record<string, unknown>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  });
}

function readText(value: unknown, maxLength: number, allowEmpty: boolean): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  if (!allowEmpty && trimmed.length === 0) return null;
  if (trimmed.length > maxLength) return null;
  return trimmed;
}

/**
 * Validates and normalizes the wizard payload. Every user value is trimmed and
 * length-capped here; HTML escaping happens again at template time.
 */
function validatePayload(body: unknown): ContactPayload | null {
  if (typeof body !== 'object' || body === null) return null;
  const record = body as Record<string, unknown>;

  const localeValue = record.locale;
  if (localeValue !== 'en' && localeValue !== 'de') return null;

  const name = readText(record.name, MAX_NAME, false);
  if (name === null) return null;

  const email = readText(record.email, MAX_EMAIL, false);
  if (email === null || !EMAIL_PATTERN.test(email)) return null;

  const problem = readText(record.problem, MAX_FIELD, false);
  const intent = readText(record.intent, MAX_FIELD, false);
  const timeline = readText(record.timeline, MAX_FIELD, false);
  if (problem === null || intent === null || timeline === null) return null;

  const budgetRange = readText(record.budgetRange, MAX_FIELD, true);
  if (budgetRange === null) return null;

  let currentUrl = '';
  const rawUrl = record.currentUrl;
  if (rawUrl !== undefined && rawUrl !== null) {
    const url = readText(rawUrl, MAX_URL, true);
    if (url === null) return null;
    if (url !== '') {
      if (!/^https?:\/\//i.test(url)) return null;
      try {
        new URL(url);
      } catch {
        return null;
      }
    }
    currentUrl = url;
  }

  const message = readText(record.message, MAX_MESSAGE, true);
  if (message === null) return null;

  if (record.privacyConsent !== true) return null;

  const turnstileToken = readText(record.turnstileToken, MAX_TOKEN, false);
  if (turnstileToken === null) return null;

  return {
    locale: localeValue,
    problem,
    intent,
    timeline,
    budgetRange,
    currentUrl,
    name,
    email,
    message,
    privacyConsent: true,
    turnstileToken,
  };
}

/**
 * Server-side Turnstile verification. The visitor IP (`remoteip`) is deliberately
 * omitted so no additional personal data leaves the Worker.
 */
async function verifyTurnstile(secret: string, token: string): Promise<boolean> {
  try {
    const form = new FormData();
    form.set('secret', secret);
    form.set('response', token);
    const response = await fetch(TURNSTILE_VERIFY_URL, { method: 'POST', body: form });
    if (!response.ok) return false;
    const outcome = (await response.json()) as { success?: unknown };
    return outcome.success === true;
  } catch {
    return false;
  }
}

interface BrevoRecipient {
  email: string;
  name?: string;
}

interface OutboundEmail {
  to: BrevoRecipient[];
  subject: string;
  htmlContent: string;
  replyTo?: BrevoRecipient;
}

async function sendBrevoEmail(
  apiKey: string,
  fromEmail: string,
  fromName: string,
  email: OutboundEmail,
): Promise<boolean> {
  try {
    const requestBody: Record<string, unknown> = {
      sender: { email: fromEmail, name: fromName },
      to: email.to,
      subject: email.subject,
      htmlContent: email.htmlContent,
    };
    if (email.replyTo) requestBody.replyTo = email.replyTo;
    const response = await fetch(BREVO_SEND_URL, {
      method: 'POST',
      headers: {
        'api-key': apiKey,
        'content-type': 'application/json',
        accept: 'application/json',
      },
      body: JSON.stringify(requestBody),
    });
    return response.ok;
  } catch {
    return false;
  }
}

function emailShell(lang: Locale, eyebrow: string, headingHtml: string, inner: string): string {
  return [
    '<!doctype html>',
    `<html lang="${lang}">`,
    '<head>',
    '<meta charset="utf-8" />',
    '<meta name="viewport" content="width=device-width, initial-scale=1" />',
    `<title>${stripTags(headingHtml)}</title>`,
    '</head>',
    `<body style="margin:0;padding:24px 12px;background:${EMAIL_BG};">`,
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">',
    '<tr><td align="center">',
    `<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;border-collapse:collapse;background:${EMAIL_CARD};border:1px solid ${EMAIL_BORDER};border-radius:12px;">`,
    `<tr><td style="padding:28px 28px 0 28px;"><p style="margin:0;font:600 12px/1.4 ${EMAIL_FONT};letter-spacing:0.08em;text-transform:uppercase;color:${EMAIL_ACCENT};">${eyebrow}</p><h1 style="margin:8px 0 0;font:700 22px/1.3 ${EMAIL_FONT};color:${EMAIL_TEXT};">${headingHtml}</h1></td></tr>`,
    `<tr><td style="padding:16px 28px 28px 28px;">${inner}</td></tr>`,
    '</table>',
    '</td></tr>',
    '</table>',
    '</body>',
    '</html>',
  ].join('');
}

function emailRow(label: string, valueHtml: string): string {
  return `<tr><td style="padding:8px 0;border-bottom:1px solid ${EMAIL_BORDER};font:600 13px/1.5 ${EMAIL_FONT};color:${EMAIL_TEXT_MUTED};vertical-align:top;width:38%;">${label}</td><td style="padding:8px 0;border-bottom:1px solid ${EMAIL_BORDER};font:400 13px/1.5 ${EMAIL_FONT};color:${EMAIL_TEXT};vertical-align:top;word-break:break-word;">${valueHtml}</td></tr>`;
}

function emailTable(rows: string): string {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:0 0 4px;"><tbody>${rows}</tbody></table>`;
}

function emailLink(href: string, text: string): string {
  return `<a href="${escapeHtml(href)}" style="color:${EMAIL_ACCENT};text-decoration:underline;word-break:break-all;">${escapeHtml(text)}</a>`;
}

function deriveFirstName(name: string): string {
  const cleaned = singleLine(name);
  const first = cleaned.split(/\s+/)[0] ?? '';
  return first === '' ? 'there' : first;
}

/** Email 1 — actionable owner notification (English chrome, localized answers). */
function buildOwnerEmailHtml(payload: ContactPayload, labels: ResolvedLabels): string {
  const safeName = escapeHtml(payload.name);
  const safeEmail = escapeHtml(payload.email);
  const currentUrlHtml =
    payload.currentUrl === '' ? '—' : emailLink(payload.currentUrl, payload.currentUrl);

  const rows = [
    emailRow('Name', safeName),
    emailRow(
      'Email',
      `<a href="mailto:${safeEmail}" style="color:${EMAIL_ACCENT};text-decoration:underline;word-break:break-all;">${safeEmail}</a>`,
    ),
    emailRow('Problem', escapeHtml(labels.problem)),
    emailRow('Solution / Intent', escapeHtml(labels.intent)),
    emailRow('Current URL', currentUrlHtml),
    emailRow('Timeline', escapeHtml(labels.timeline)),
    emailRow('Budget / Scope', escapeHtml(labels.budget)),
    emailRow('Message', payload.message === '' ? '—' : htmlBreaks(payload.message)),
    emailRow('Consent', 'Art. 13 DSGVO consent: accepted'),
    emailRow('Security', 'Cloudflare Turnstile: verified (zero IP stored)'),
  ].join('');

  return emailShell(
    'en',
    'NEW PROJECT BRIEF',
    `${safeName} · ${escapeHtml(labels.intent)}`,
    emailTable(rows),
  );
}

/** Email 2 — bilingual prospect confirmation and receipt (no images, no pixels). */
function buildProspectEmailHtml(payload: ContactPayload, labels: ResolvedLabels): string {
  const copy = PROSPECT_COPY[payload.locale];
  const greetingHtml = escapeHtml(copy.greeting.replace('{name}', deriveFirstName(payload.name)));

  const rows = [
    emailRow(copy.labels.problem, escapeHtml(labels.problem)),
    emailRow(copy.labels.intent, escapeHtml(labels.intent)),
  ];
  if (payload.currentUrl !== '') {
    rows.push(emailRow(copy.labels.url, emailLink(payload.currentUrl, payload.currentUrl)));
  }
  rows.push(emailRow(copy.labels.timeline, escapeHtml(labels.timeline)));
  rows.push(emailRow(copy.labels.budget, escapeHtml(labels.budget)));
  if (payload.message !== '') {
    rows.push(emailRow(copy.labels.message, htmlBreaks(payload.message)));
  }

  const inner = [
    `<p style="margin:0 0 12px;font:400 14px/1.6 ${EMAIL_FONT};color:${EMAIL_TEXT_MUTED};">${escapeHtml(copy.intro)}</p>`,
    `<p style="margin:0 0 18px;padding:12px 16px;background:${EMAIL_BG};border:1px solid ${EMAIL_BORDER};border-radius:8px;font:600 14px/1.6 ${EMAIL_FONT};color:${EMAIL_TEXT};">${escapeHtml(copy.promise)}</p>`,
    emailTable(rows.join('')),
    `<p style="margin:20px 0 6px;font:600 14px/1.6 ${EMAIL_FONT};color:${EMAIL_TEXT};">${escapeHtml(copy.calLead)}</p>`,
    `<p style="margin:0 0 4px;font:400 14px/1.6 ${EMAIL_FONT};">${emailLink(CAL_BOOKING_URL, CAL_BOOKING_URL)}</p>`,
    `<p style="margin:0 0 20px;font:400 12px/1.6 ${EMAIL_FONT};color:${EMAIL_TEXT_MUTED};">${escapeHtml(copy.calNote)}</p>`,
    `<p style="margin:0;padding-top:16px;border-top:1px solid ${EMAIL_BORDER};font:400 12px/1.6 ${EMAIL_FONT};color:${EMAIL_TEXT_MUTED};">${escapeHtml(copy.legalHeading)}<br />${SIGNATURE_NAME}</p>`,
  ].join('');

  return emailShell(payload.locale, copy.eyebrow, greetingHtml, inner);
}

async function handleContact(request: Request, env: Env): Promise<Response> {
  const turnstileSecret = env.TURNSTILE_SECRET_KEY;
  const brevoKey = env.BREVO_API_KEY;
  const toEmail = env.CONTACT_TO_EMAIL;
  const fromEmail = env.CONTACT_FROM_EMAIL;
  const fromName = env.CONTACT_FROM_NAME ?? 'Joaquín Pino Suárez';

  if (!turnstileSecret || !brevoKey || !toEmail || !fromEmail) {
    return jsonResponse(500, { ok: false, error: 'server_misconfigured' });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonResponse(400, { ok: false, error: 'invalid_payload' });
  }

  const payload = validatePayload(body);
  if (payload === null) {
    return jsonResponse(400, { ok: false, error: 'invalid_payload' });
  }

  const verified = await verifyTurnstile(turnstileSecret, payload.turnstileToken);
  if (!verified) {
    return jsonResponse(400, { ok: false, error: 'turnstile_failed' });
  }

  const labels = resolveLabels(payload);
  const safeName = singleLine(payload.name);
  const firstName = deriveFirstName(payload.name);

  const ownerEmail: OutboundEmail = {
    to: [{ email: toEmail, name: fromName }],
    subject: `[PORTFOLIO] [${payload.locale.toUpperCase()}] [${payload.intent.toUpperCase()}] · ${safeName} (${singleLine(labels.timeline)})`,
    replyTo: { email: payload.email, name: safeName },
    htmlContent: buildOwnerEmailHtml(payload, labels),
  };

  const ownerSent = await sendBrevoEmail(brevoKey, fromEmail, fromName, ownerEmail);
  if (!ownerSent) {
    return jsonResponse(502, { ok: false, error: 'email_delivery_failed' });
  }

  const prospectEmail: OutboundEmail = {
    to: [{ email: payload.email, name: safeName }],
    subject:
      payload.locale === 'de'
        ? `Dein Projekt-Briefing ist eingegangen, ${firstName} – hier ist deine Zusammenfassung`
        : `Got your project brief, ${firstName} — here is your summary`,
    htmlContent: buildProspectEmailHtml(payload, labels),
  };

  const prospectSent = await sendBrevoEmail(brevoKey, fromEmail, fromName, prospectEmail);
  if (!prospectSent) {
    return jsonResponse(502, { ok: false, error: 'email_delivery_failed' });
  }

  return jsonResponse(200, { ok: true, simulated: false });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname === CONTACT_ROUTE || pathname === `${CONTACT_ROUTE}/`) {
      if (request.method !== 'POST') {
        return jsonResponse(405, { ok: false, error: 'method_not_allowed' });
      }
      try {
        return await handleContact(request, env);
      } catch {
        return jsonResponse(500, { ok: false, error: 'server_error' });
      }
    }
    return env.ASSETS.fetch(request);
  },
};
