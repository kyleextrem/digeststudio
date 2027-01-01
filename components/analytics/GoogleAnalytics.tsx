'use client';

import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { useConsent } from '@/hooks/useConsent';

const GA_MEASUREMENT_ID = 'G-Q1RMQQ4VLQ';

export function GoogleAnalytics() {
  const pathname = usePathname() || '/';
  const consent = useConsent();
  const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
  const analyticsOn = consent?.analytics === true;
  const advertisingOn = consent?.advertising === true && Boolean(adsId);
  const enabled = (analyticsOn || consent?.advertising === true) && !pathname.startsWith('/studio');

  if (!enabled) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          ${analyticsOn ? `gtag('config', '${GA_MEASUREMENT_ID}');` : ''}
          ${advertisingOn ? `gtag('config', '${adsId}');` : ''}
        `}
      </Script>
    </>
  );
}
