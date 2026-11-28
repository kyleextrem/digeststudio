'use client';

import { trackEvent } from '@/lib/track-event';
import { trackGoogleAdsConversion, getGoogleAdsConfig } from '@/lib/google-ads';

interface CalLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  target?: string;
  rel?: string;
}

export default function CalLink({ href, children, className, target = '_blank', rel = 'noopener noreferrer' }: CalLinkProps) {
  const handleClick = () => {
    trackEvent('call_booking_click', { url: href });
    
    const adsConfig = getGoogleAdsConfig();
    if (adsConfig.callBookedLabel) {
      trackGoogleAdsConversion(adsConfig.callBookedLabel);
    }
  };

  return (
    <a
      href={href}
      target={target}
      rel={rel}
      onClick={handleClick}
      className={className}
    >
      {children}
    </a>
  );
}
