'use client';

import Script from 'next/script';
import { useConsent } from '@/hooks/useConsent';

/**
 * HubSpot tracking can inject the Meta ads pixel. Load it only after
 * advertising consent, matching the Newcastle Digest approach.
 */
export function HubSpotTracking() {
  const consent = useConsent();
  if (consent?.advertising !== true) return null;

  return (
    <Script
      type="text/javascript"
      id="hs-script-loader"
      async
      defer
      src="//js-ap1.hs-scripts.com/442301086.js"
      strategy="lazyOnload"
    />
  );
}
