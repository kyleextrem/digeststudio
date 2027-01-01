import { hasAdvertisingConsent } from '@/lib/consent';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export interface GoogleAdsConfig {
  adsId?: string;
  growthAuditLabel?: string;
  visibilityAuditLabel?: string;
  callBookedLabel?: string;
}

export function getGoogleAdsConfig(): GoogleAdsConfig {
  if (typeof window === 'undefined') {
    return {};
  }

  return {
    adsId: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID,
    growthAuditLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_GROWTH_AUDIT_LABEL,
    visibilityAuditLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_VISIBILITY_AUDIT_LABEL,
    callBookedLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_CALL_BOOKED_LABEL,
  };
}

export function trackGoogleAdsConversion(label?: string) {
  if (typeof window === 'undefined' || !window.gtag) {
    return;
  }
  if (!hasAdvertisingConsent()) {
    return;
  }

  const config = getGoogleAdsConfig();

  if (!config.adsId || !label) {
    return;
  }

  window.gtag('event', 'conversion', {
    send_to: `${config.adsId}/${label}`,
  });
}
