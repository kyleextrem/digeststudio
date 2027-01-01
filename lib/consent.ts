/**
 * Visitor consent for analytics (Google Analytics) and advertising measurement
 * (Meta Pixel and Google Ads). Nothing loads until the visitor opts in.
 *
 * Format matches the Newcastle Digest approach: "1:<analytics>:<advertising>:<unix seconds>".
 * Digest Studio stores this on digeststudio.com.au only.
 */
export const CONSENT_COOKIE = 'ds_consent';
export const CONSENT_CHANGE_EVENT = 'ds-consent-change';
export const OPEN_CONSENT_EVENT = 'ds-open-consent-preferences';
const CONSENT_MAX_AGE_SECONDS = 365 * 24 * 60 * 60;

export type ConsentChoice = { analytics: boolean; advertising: boolean };

const CONSENT_PATTERN = /^1:([01]):([01]):(\d{1,12})$/;

export function parseConsent(raw: string | null | undefined): ConsentChoice | null {
  const match = raw?.trim().match(CONSENT_PATTERN);
  if (!match) return null;
  return { analytics: match[1] === '1', advertising: match[2] === '1' };
}

export function serializeConsent(choice: ConsentChoice, now: Date = new Date()): string {
  return `1:${choice.analytics ? 1 : 0}:${choice.advertising ? 1 : 0}:${Math.floor(now.getTime() / 1000)}`;
}

export function readConsent(): ConsentChoice | null {
  if (typeof document === 'undefined') return null;
  const prefix = `${CONSENT_COOKIE}=`;
  for (const part of document.cookie.split(';')) {
    const trimmed = part.trim();
    if (trimmed.startsWith(prefix)) return parseConsent(decodeURIComponent(trimmed.slice(prefix.length)));
  }
  return null;
}

export function hasAnalyticsConsent(): boolean {
  return readConsent()?.analytics === true;
}

export function hasAdvertisingConsent(): boolean {
  return readConsent()?.advertising === true;
}

const ANALYTICS_COOKIE_PATTERN = /^(_ga|_gid|_gat)/;
const ADVERTISING_COOKIE_PATTERN = /^(_fbp|_fbc|_gcl)/;

function clearProviderCookies(choice: ConsentChoice): void {
  const host = window.location.hostname;
  const domains = new Set<string>(['', host, `.${host}`]);

  for (const part of document.cookie.split(';')) {
    const name = part.split('=')[0]?.trim();
    if (!name) continue;
    const revoke =
      (!choice.analytics && ANALYTICS_COOKIE_PATTERN.test(name)) ||
      (!choice.advertising && ADVERTISING_COOKIE_PATTERN.test(name));
    if (!revoke) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; Path=/; Max-Age=0${domain ? `; Domain=${domain}` : ''}`;
    }
  }
}

/**
 * Saves the visitor's choice. Returns true when consent was withdrawn for a
 * provider that may already be loaded, so the page should reload without it.
 */
export function saveConsent(choice: ConsentChoice): boolean {
  const previous = readConsent();
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${CONSENT_COOKIE}=${encodeURIComponent(serializeConsent(choice))}; Path=/; Max-Age=${CONSENT_MAX_AGE_SECONDS}; SameSite=Lax${secure}`;
  clearProviderCookies(choice);
  window.dispatchEvent(new CustomEvent(CONSENT_CHANGE_EVENT));
  return (previous?.analytics === true && !choice.analytics) || (previous?.advertising === true && !choice.advertising);
}

export function openConsentPreferences(): void {
  window.dispatchEvent(new CustomEvent(OPEN_CONSENT_EVENT));
}
