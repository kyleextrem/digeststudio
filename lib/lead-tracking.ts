import { hasAdvertisingConsent } from '@/lib/consent';
import { getGoogleAdsConfig, trackGoogleAdsConversion } from '@/lib/google-ads';
import { trackEvent, trackLead } from '@/lib/track-event';

export type EnquiryForm = 'growth_audit' | 'visibility_audit' | 'contact';

declare global {
  interface Window {
    fbq?: (command: 'track', eventName: 'Lead', params?: Record<string, string>) => void;
  }
}

function adsLabelFor(form: EnquiryForm): string | undefined {
  const config = getGoogleAdsConfig();
  switch (form) {
    case 'growth_audit':
      return config.growthAuditLabel;
    case 'visibility_audit':
      return config.visibilityAuditLabel;
    case 'contact':
      return undefined;
    default: {
      const exhaustive: never = form;
      return exhaustive;
    }
  }
}

/** Fire distinct lead events only after a confirmed successful submission. */
export function trackEnquirySuccess(
  form: EnquiryForm,
  params?: Record<string, string | number | boolean>,
) {
  trackLead({ form, ...params });
  trackEvent(`${form}_success`, { form, ...params });

  if (hasAdvertisingConsent()) {
    window.fbq?.('track', 'Lead', { content_name: form });
    const label = adsLabelFor(form);
    if (label) trackGoogleAdsConversion(label);
  }
}
