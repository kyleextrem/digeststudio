import { track } from '@vercel/analytics';

type EventValue = string | number | boolean;
type EventParams = Record<string, EventValue>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** Sends a custom event to GA4, Vercel Analytics, and optionally Google Ads conversion. */
export function trackEvent(name: string, params?: EventParams) {
  if (typeof window === 'undefined') return;

  window.gtag?.('event', name, params);

  try {
    track(name, params);
  } catch {
    // Analytics must not block the application.
  }
}

/** Sends a GA4 lead event. */
export function trackLead(params?: EventParams) {
  trackEvent('generate_lead', params);
}
