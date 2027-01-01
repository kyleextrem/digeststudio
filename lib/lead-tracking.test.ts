import assert from 'node:assert/strict';
import { afterEach, describe, it } from 'node:test';
import { trackEnquirySuccess } from './lead-tracking';

describe('enquiry success tracking', () => {
  const events: Array<{ name: string; params?: Record<string, unknown> }> = [];
  const ads: Array<Record<string, unknown>> = [];
  const meta: string[] = [];

  afterEach(() => {
    events.length = 0;
    ads.length = 0;
    meta.length = 0;
    delete (globalThis as { window?: unknown }).window;
    delete (globalThis as { document?: unknown }).document;
  });

  function installWindow(cookie: string) {
    (globalThis as { document: { cookie: string; referrer: string } }).document = {
      cookie,
      referrer: '',
    };
    (globalThis as { window: unknown }).window = {
      gtag(...args: unknown[]) {
        if (args[0] === 'event' && args[1] === 'conversion') {
          ads.push(args[2] as Record<string, unknown>);
        } else if (args[0] === 'event') {
          events.push({
            name: String(args[1]),
            params: args[2] as Record<string, unknown> | undefined,
          });
        }
      },
      fbq(_command: string, eventName: string) {
        meta.push(eventName);
      },
    };
  }

  it('does not fire GA4 or ads events without consent', () => {
    installWindow('');
    trackEnquirySuccess('growth_audit');
    assert.equal(events.length, 0);
    assert.equal(ads.length, 0);
    assert.equal(meta.length, 0);
  });

  it('fires distinct generate_lead events after consent', () => {
    installWindow('ds_consent=1%3A1%3A1%3A1796630000');
    process.env.NEXT_PUBLIC_GOOGLE_ADS_ID = 'AW-18599973276';
    process.env.NEXT_PUBLIC_GOOGLE_ADS_GROWTH_AUDIT_LABEL = 'qOlsCN6i98AdEJyjlKVF';
    process.env.NEXT_PUBLIC_GOOGLE_ADS_VISIBILITY_AUDIT_LABEL = '41eUCOGi98AdEJyjlKVF';

    trackEnquirySuccess('growth_audit');
    trackEnquirySuccess('visibility_audit', { score: 8 });
    trackEnquirySuccess('contact');

    const leads = events.filter((event) => event.name === 'generate_lead');
    assert.deepEqual(
      leads.map((event) => event.params?.form),
      ['growth_audit', 'visibility_audit', 'contact'],
    );
    assert.equal(meta.filter((event) => event === 'Lead').length, 3);
  });
});
