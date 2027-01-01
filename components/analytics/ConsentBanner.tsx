'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useConsent } from '@/hooks/useConsent';
import {
  OPEN_CONSENT_EVENT,
  readConsent,
  saveConsent,
  type ConsentChoice,
} from '@/lib/consent';

export function ConsentBanner() {
  const pathname = usePathname();
  const consent = useConsent();
  const [preferencesOpen, setPreferencesOpen] = useState(false);
  const [managing, setManaging] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(false);
  const open = preferencesOpen || consent === null;

  useEffect(() => {
    const openPreferences = () => {
      const saved = readConsent();
      setAnalytics(saved?.analytics === true);
      setAdvertising(saved?.advertising === true);
      setManaging(true);
      setPreferencesOpen(true);
    };
    window.addEventListener(OPEN_CONSENT_EVENT, openPreferences);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, openPreferences);
  }, []);

  if (!open || pathname?.startsWith('/studio')) return null;

  const apply = (choice: ConsentChoice) => {
    const withdrawn = saveConsent(choice);
    setPreferencesOpen(false);
    setManaging(false);
    if (withdrawn) window.location.reload();
  };

  const buttonClass =
    'rounded-xl px-4 py-2.5 text-[13px] font-semibold tracking-[-0.01em] transition-colors';

  return (
    <div
      role="dialog"
      aria-label="Cookie preferences"
      className="fixed inset-x-0 bottom-0 z-[100] border-t border-[#ececec] bg-white text-accent shadow-[0_-8px_30px_rgba(17,24,39,0.08)]"
    >
      {!managing ? (
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:px-6 md:hidden">
          <p className="min-w-0 flex-1 text-[13px] leading-snug text-accent/70">
            Optional cookies for analytics and ads.{' '}
            <Link href="/privacy" className="underline hover:text-primary">
              Privacy
            </Link>
          </p>
          <button
            type="button"
            onClick={() => apply({ analytics: true, advertising: true })}
            className={`${buttonClass} shrink-0 bg-accent text-white hover:bg-primary`}
          >
            Accept
          </button>
          <button
            type="button"
            onClick={() => setManaging(true)}
            className={`${buttonClass} shrink-0 border border-[#ececec] hover:border-primary hover:text-primary`}
          >
            Settings
          </button>
        </div>
      ) : null}

      <div className={`mx-auto max-w-6xl px-4 sm:px-6 md:px-8 ${managing ? 'py-5' : 'hidden py-5 md:block'}`}>
        <p className="text-[14px] leading-relaxed text-accent/70">
          We use optional cookies for analytics (Google Analytics) and advertising measurement (Meta
          Pixel and Google Ads). They stay off unless you allow them, and you can change your choice
          at any time from Cookie preferences in the footer. See our{' '}
          <Link href="/privacy" className="underline hover:text-primary">
            privacy policy
          </Link>
          .
        </p>

        {managing ? (
          <div className="mt-4 space-y-3 text-[14px]">
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                className="mt-1"
                checked={analytics}
                onChange={(event) => setAnalytics(event.target.checked)}
              />
              <span>
                <strong>Analytics.</strong> Helps us understand which pages are used so we can improve
                the site.
              </span>
            </label>
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                className="mt-1"
                checked={advertising}
                onChange={(event) => setAdvertising(event.target.checked)}
              />
              <span>
                <strong>Advertising measurement.</strong> Lets Meta and Google Ads measure whether
                ads lead to enquiries.
              </span>
            </label>
          </div>
        ) : null}

        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => apply({ analytics: true, advertising: true })}
            className={`${buttonClass} bg-accent text-white hover:bg-primary`}
          >
            Accept all
          </button>
          <button
            type="button"
            onClick={() => apply({ analytics: false, advertising: false })}
            className={`${buttonClass} border border-[#ececec] hover:border-primary hover:text-primary`}
          >
            Reject all
          </button>
          {managing ? (
            <button
              type="button"
              onClick={() => apply({ analytics, advertising })}
              className={`${buttonClass} border border-[#ececec] hover:border-primary hover:text-primary`}
            >
              Save preferences
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setManaging(true)}
              className={`${buttonClass} border border-[#ececec] hover:border-primary hover:text-primary`}
            >
              Manage preferences
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
