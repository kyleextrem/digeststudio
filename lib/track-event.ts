import { track } from '@vercel/analytics';
import { hasAnalyticsConsent } from '@/lib/consent';

type EventValue = string | number | boolean;
type EventParams = Record<string, EventValue>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Hosts that can reliably identify AI / answer-engine referral traffic
 * when the browser exposes document.referrer.
 *
 * Intentionally excludes google.com and bing.com so ordinary organic
 * search is never classified as AI traffic.
 */
export const AI_REFERRER_HOSTS = [
  'chat.openai.com',
  'chatgpt.com',
  'perplexity.ai',
  'www.perplexity.ai',
  'gemini.google.com',
  'copilot.microsoft.com',
] as const;

/**
 * Best-effort classification from document.referrer only.
 * Returns null when no reliable AI referral signal exists.
 * Does not invent attribution or rewrite source/medium.
 */
export function detectAiReferrer(referrer = ''): string | null {
  if (!referrer) return null;
  try {
    const host = new URL(referrer).hostname.toLowerCase();
    const match = AI_REFERRER_HOSTS.find(
      (known) => host === known || host.endsWith(`.${known}`),
    );
    return match ?? null;
  } catch {
    return null;
  }
}

/**
 * Sends a custom event to GA4 and Vercel Analytics.
 * GA4 events fire only after analytics cookie consent.
 */
export function trackEvent(name: string, params?: EventParams) {
  if (typeof window === 'undefined') return;

  const aiReferrer = detectAiReferrer(document.referrer);
  const enriched: EventParams = {
    ...params,
    ...(aiReferrer ? { ai_referrer: aiReferrer } : {}),
  };

  if (hasAnalyticsConsent()) {
    window.gtag?.('event', name, enriched);
  }

  try {
    track(name, enriched);
  } catch {
    // Analytics must not block the application.
  }
}

/** Sends a GA4 lead event. */
export function trackLead(params?: EventParams) {
  trackEvent('generate_lead', params);
}
