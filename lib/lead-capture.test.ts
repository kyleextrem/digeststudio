import assert from 'node:assert/strict';
import { afterEach, describe, it } from 'node:test';
import { POST as postGrowthAudit } from '../app/api/growth-audit/route';
import { POST as postAuditLead } from '../app/api/audit-lead/route';
import { captureLead } from './lead-capture';
import {
  missingNotificationConfig,
  ownerNotificationEmail,
  readNotificationPayload,
} from './lead-notification';
import { retryPendingLeadNotifications } from './notification-recovery';
import { GET as retryNotifications } from '../app/api/internal/retry-lead-notifications/route';

const SUBMISSION_ID = '11111111-1111-4111-8111-111111111111';

type Call = { url: string; method: string; body: string };

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function growthPayload(overrides: Record<string, unknown> = {}) {
  return {
    submissionId: SUBMISSION_ID,
    businessName: 'Harbour Cafe',
    website: 'harbour.example',
    industry: 'Hospitality',
    suburb: 'Merewether',
    improvements: ['More enquiries'],
    frustration: 'Locals cannot find us on Google.',
    opportunity: 'More weekday bookings',
    name: 'Alex Nguyen',
    email: 'alex@harbour.example',
    phone: '0417668744',
    consent: true,
    dsHp: '',
    ...overrides,
  };
}

function visibilityPayload(overrides: Record<string, unknown> = {}) {
  return {
    submissionId: SUBMISSION_ID,
    firstname: 'Alex',
    email: 'alex@harbour.example',
    phone: '0417668744',
    businessName: 'Harbour Cafe',
    audit_score: 8,
    audit_band: 'Getting there',
    audit_suburb: 'Merewether',
    audit_industry: 'Hospitality',
    answers: { 'gbp-0': true, 'gbp-1': false },
    ...overrides,
  };
}

describe('owner notification content', () => {
  it('includes every required enquiry field and a HubSpot contact link', () => {
    const email = ownerNotificationEmail({
      submissionType: 'Growth Audit',
      contactName: 'Alex Nguyen',
      businessName: 'Harbour Cafe',
      email: 'alex@harbour.example',
      phone: '0417668744',
      website: 'https://harbour.example',
      answers: [{ label: 'Frustration', value: 'Locals cannot find us on Google.' }],
      submittedAt: new Date('2026-01-01T02:00:00.000Z'),
      hubspotContactUrl: 'https://app-ap1.hubspot.com/contacts/442301086/record/0-1/101',
    });

    assert.match(email.text, /Submission type: Growth Audit/);
    assert.match(email.text, /Contact name: Alex Nguyen/);
    assert.match(email.text, /Business name: Harbour Cafe/);
    assert.match(email.text, /Email: alex@harbour.example/);
    assert.match(email.text, /Phone: 0417668744/);
    assert.match(email.text, /Website: https:\/\/harbour.example/);
    assert.match(email.text, /Newcastle time/);
    assert.match(email.text, /Frustration: Locals cannot find us on Google./);
    assert.match(email.html, /app-ap1.hubspot.com\/contacts\/442301086\/record\/0-1\/101/);
  });

  it('requires a configured sender and flags missing notification settings', () => {
    assert.deepEqual(missingNotificationConfig({}), ['RESEND_API_KEY', 'LEAD_NOTIFY_FROM']);
    assert.deepEqual(
      missingNotificationConfig({ RESEND_API_KEY: 're_test', LEAD_NOTIFY_FROM: 'not-an-email' }),
      ['LEAD_NOTIFY_FROM'],
    );
    assert.deepEqual(
      missingNotificationConfig({
        RESEND_API_KEY: 're_test',
        LEAD_NOTIFY_FROM: 'Digest Studio <hello@digeststudio.com.au>',
      }),
      [],
    );
  });
});

describe('lead capture', () => {
  const originalFetch = globalThis.fetch;
  const env = {
    HUBSPOT_PRIVATE_APP_TOKEN: 'test-token',
    RESEND_API_KEY: 're_test',
    LEAD_NOTIFY_FROM: 'Digest Studio <hello@digeststudio.com.au>',
    LEAD_NOTIFY_EMAIL: 'kyle@newcastledigest.com',
  };

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  function installFetch(handler: (call: Call) => Response | Promise<Response>) {
    const calls: Call[] = [];
    globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      const method = (init?.method ?? 'GET').toUpperCase();
      const body = typeof init?.body === 'string' ? init.body : '';
      const call = { url, method, body };
      calls.push(call);
      return handler(call);
    }) as typeof fetch;
    return calls;
  }

  function successfulHubSpot(options?: { existingNote?: string; notifyOk?: boolean; noteOk?: boolean }) {
    return (call: Call) => {
      if (call.url.includes('/crm/v3/objects/contacts/') && call.method === 'GET') {
        return options?.existingNote ? json({ id: '101' }) : json({ message: 'not found' }, 404);
      }
      if (call.url.endsWith('/crm/v3/objects/contacts') && call.method === 'POST') {
        return json({ id: '101' });
      }
      if (call.url.includes('/crm/v3/objects/contacts/101') && call.method === 'PATCH') {
        return json({ id: '101' });
      }
      if (call.url.includes('/associations/notes') && call.method === 'GET') {
        return json({
          results: options?.existingNote ? [{ toObjectId: 'note-1' }] : [],
        });
      }
      if (call.url.includes('/crm/v3/objects/notes/note-1') && call.method === 'GET') {
        return json({ id: 'note-1', properties: { hs_note_body: options?.existingNote ?? '' } });
      }
      if (call.url.endsWith('/crm/v3/objects/notes') && call.method === 'POST') {
        if (options?.noteOk === false) return json({ message: 'note failed' }, 500);
        return json({ id: 'note-1' });
      }
      if (call.url.includes('/crm/v3/objects/notes/note-1') && call.method === 'PATCH') {
        return json({ id: 'note-1' });
      }
      if (call.url === 'https://api.resend.com/emails' && call.method === 'POST') {
        if (options?.notifyOk === false) return json({ message: 'send failed' }, 500);
        return json({ id: 'email-1' });
      }
      return json({ message: `unhandled ${call.method} ${call.url}` }, 500);
    };
  }

  it('stores the contact and note, then notifies the owner', async () => {
    const calls = installFetch(successfulHubSpot());
    const result = await captureLead(
      {
        submissionId: SUBMISSION_ID,
        email: 'alex@harbour.example',
        contactProperties: { email: 'alex@harbour.example', firstname: 'Alex' },
        noteHtml: '<p>Growth Audit</p>',
        logPrefix: '[test]',
        notification: {
          submissionType: 'Growth Audit',
          contactName: 'Alex',
          businessName: 'Harbour Cafe',
          email: 'alex@harbour.example',
          phone: '0417668744',
          website: 'https://harbour.example',
          answers: [{ label: 'Suburb', value: 'Merewether' }],
        },
      },
      env,
    );

    assert.equal(result.ok, true);
    if (result.ok) assert.equal(result.notification, 'sent');
    assert.equal(calls.filter((call) => call.url.endsWith('/notes') && call.method === 'POST').length, 1);
    assert.equal(calls.filter((call) => call.url === 'https://api.resend.com/emails').length, 1);
    const noteBody = calls.find((call) => call.url.endsWith('/notes') && call.method === 'POST')?.body ?? '';
    assert.match(noteBody, /ds-sub:11111111-1111-4111-8111-111111111111/);
    assert.match(noteBody, /dsnotifypayload:/);
    const stored = readNotificationPayload(noteBody);
    assert.equal(stored?.email, 'alex@harbour.example');
    assert.equal(stored?.businessName, 'Harbour Cafe');
  });

  it('stores the lead and flags missing sender configuration without sending email', async () => {
    const calls = installFetch(successfulHubSpot());
    const result = await captureLead(
      {
        submissionId: SUBMISSION_ID,
        email: 'alex@harbour.example',
        contactProperties: { email: 'alex@harbour.example', firstname: 'Alex' },
        noteHtml: '<p>Growth Audit</p>',
        logPrefix: '[test]',
        notification: {
          submissionType: 'Growth Audit',
          contactName: 'Alex',
          businessName: 'Harbour Cafe',
          email: 'alex@harbour.example',
          phone: '0417668744',
          website: 'https://harbour.example',
          answers: [{ label: 'Suburb', value: 'Merewether' }],
        },
      },
      {
        HUBSPOT_PRIVATE_APP_TOKEN: 'test-token',
        RESEND_API_KEY: 're_test',
      },
    );

    assert.equal(result.ok, true);
    if (result.ok) assert.equal(result.notification, 'pending');
    assert.equal(calls.filter((call) => call.url.endsWith('/notes') && call.method === 'POST').length, 1);
    assert.equal(calls.some((call) => call.url === 'https://api.resend.com/emails'), false);
  });

  it('does not report success when the note cannot be stored', async () => {
    const calls = installFetch(successfulHubSpot({ noteOk: false }));
    const result = await captureLead(
      {
        submissionId: SUBMISSION_ID,
        email: 'alex@harbour.example',
        contactProperties: { email: 'alex@harbour.example' },
        noteHtml: '<p>Growth Audit</p>',
        logPrefix: '[test]',
        notification: {
          submissionType: 'Growth Audit',
          contactName: 'Alex',
          businessName: 'Harbour Cafe',
          email: 'alex@harbour.example',
          phone: '',
          website: '',
          answers: [],
        },
      },
      env,
    );

    assert.equal(result.ok, false);
    if (!result.ok) assert.equal(result.status, 500);
    assert.equal(calls.some((call) => call.url === 'https://api.resend.com/emails'), false);
  });

  it('keeps the stored lead and retries notification without creating a second note', async () => {
    const firstCalls = installFetch(successfulHubSpot({ notifyOk: false }));
    const first = await captureLead(
      {
        submissionId: SUBMISSION_ID,
        email: 'alex@harbour.example',
        contactProperties: { email: 'alex@harbour.example' },
        noteHtml: '<p>Growth Audit</p>',
        logPrefix: '[test]',
        notification: {
          submissionType: 'Growth Audit',
          contactName: 'Alex',
          businessName: 'Harbour Cafe',
          email: 'alex@harbour.example',
          phone: '',
          website: '',
          answers: [],
        },
      },
      env,
    );
    assert.equal(first.ok, true);
    if (first.ok) assert.equal(first.notification, 'pending');
    assert.equal(firstCalls.filter((call) => call.url.endsWith('/notes') && call.method === 'POST').length, 1);

    const retryCalls = installFetch(
      successfulHubSpot({
        existingNote: `<p>Growth Audit</p><p>ds-sub:${SUBMISSION_ID}</p>`,
      }),
    );
    const retry = await captureLead(
      {
        submissionId: SUBMISSION_ID,
        email: 'alex@harbour.example',
        contactProperties: { email: 'alex@harbour.example' },
        noteHtml: '<p>Growth Audit</p>',
        logPrefix: '[test]',
        notification: {
          submissionType: 'Growth Audit',
          contactName: 'Alex',
          businessName: 'Harbour Cafe',
          email: 'alex@harbour.example',
          phone: '',
          website: '',
          answers: [],
        },
      },
      env,
    );
    assert.equal(retry.ok, true);
    if (retry.ok) {
      assert.equal(retry.duplicate, true);
      assert.equal(retry.notification, 'sent');
    }
    assert.equal(retryCalls.filter((call) => call.url.endsWith('/notes') && call.method === 'POST').length, 0);
    assert.equal(retryCalls.filter((call) => call.url === 'https://api.resend.com/emails').length, 1);
  });

  it('does not create another note or email when the same submission is retried after success', async () => {
    const calls = installFetch(
      successfulHubSpot({
        existingNote: `<p>Growth Audit</p><p>ds-sub:${SUBMISSION_ID}</p><p>ds-notify-sent:${SUBMISSION_ID}</p>`,
      }),
    );
    const result = await captureLead(
      {
        submissionId: SUBMISSION_ID,
        email: 'alex@harbour.example',
        contactProperties: { email: 'alex@harbour.example' },
        noteHtml: '<p>Growth Audit</p>',
        logPrefix: '[test]',
        notification: {
          submissionType: 'Growth Audit',
          contactName: 'Alex',
          businessName: 'Harbour Cafe',
          email: 'alex@harbour.example',
          phone: '',
          website: '',
          answers: [],
        },
      },
      env,
    );
    assert.equal(result.ok, true);
    if (result.ok) assert.equal(result.duplicate, true);
    assert.equal(calls.filter((call) => call.url.endsWith('/notes') && call.method === 'POST').length, 0);
    assert.equal(calls.filter((call) => call.url === 'https://api.resend.com/emails').length, 0);
  });

  it('fails when HubSpot contact storage fails', async () => {
    installFetch((call) => {
      if (call.url.includes('/crm/v3/objects/contacts/') && call.method === 'GET') {
        return json({ message: 'not found' }, 404);
      }
      if (call.url.endsWith('/crm/v3/objects/contacts') && call.method === 'POST') {
        return json({ message: 'hubspot down' }, 500);
      }
      return json({ message: 'unexpected' }, 500);
    });

    const result = await captureLead(
      {
        submissionId: SUBMISSION_ID,
        email: 'alex@harbour.example',
        contactProperties: { email: 'alex@harbour.example' },
        noteHtml: '<p>Growth Audit</p>',
        logPrefix: '[test]',
        notification: {
          submissionType: 'Growth Audit',
          contactName: 'Alex',
          businessName: 'Harbour Cafe',
          email: 'alex@harbour.example',
          phone: '',
          website: '',
          answers: [],
        },
      },
      env,
    );
    assert.equal(result.ok, false);
  });
});

describe('enquiry API routes', () => {
  const originalFetch = globalThis.fetch;
  const originalEnv = { ...process.env };

  afterEach(() => {
    globalThis.fetch = originalFetch;
    process.env.HUBSPOT_PRIVATE_APP_TOKEN = originalEnv.HUBSPOT_PRIVATE_APP_TOKEN;
    process.env.RESEND_API_KEY = originalEnv.RESEND_API_KEY;
    process.env.LEAD_NOTIFY_FROM = originalEnv.LEAD_NOTIFY_FROM;
    process.env.CRON_SECRET = originalEnv.CRON_SECRET;
  });

  it('returns validation errors for an empty Growth Audit payload', async () => {
    const response = await postGrowthAudit(
      new Request('http://localhost/api/growth-audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}),
      }) as never,
    );
    assert.equal(response.status, 400);
  });

  it('rejects a Visibility Audit payload that is missing the business name', async () => {
    const response = await postAuditLead(
      new Request('http://localhost/api/audit-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(visibilityPayload({ businessName: '' })),
      }) as never,
    );
    assert.equal(response.status, 400);
  });

  it('stores a complete Visibility Audit including business name', async () => {
    process.env.HUBSPOT_PRIVATE_APP_TOKEN = 'test-token';
    process.env.RESEND_API_KEY = 're_test';
    process.env.LEAD_NOTIFY_FROM = 'Digest Studio <hello@digeststudio.com.au>';
    const calls: Call[] = [];
    globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      const method = (init?.method ?? 'GET').toUpperCase();
      const body = typeof init?.body === 'string' ? init.body : '';
      calls.push({ url, method, body });
      if (url.includes('/crm/v3/objects/contacts/') && method === 'GET') return json({ message: 'missing' }, 404);
      if (url.endsWith('/crm/v3/objects/contacts') && method === 'POST') {
        assert.match(body, /Harbour Cafe/);
        return json({ id: '202' });
      }
      if (url.includes('/associations/notes')) return json({ results: [] });
      if (url.endsWith('/crm/v3/objects/notes') && method === 'POST') {
        assert.match(body, /Harbour Cafe/);
        return json({ id: 'note-2' });
      }
      if (url.includes('/crm/v3/objects/notes/note-2') && method === 'PATCH') return json({ id: 'note-2' });
      if (url === 'https://api.resend.com/emails') {
        assert.match(body, /kyle@newcastledigest.com/);
        assert.match(body, /Visibility Audit/);
        return json({ id: 'email-2' });
      }
      return json({ message: `unhandled ${method} ${url}` }, 500);
    }) as typeof fetch;

    const response = await postAuditLead(
      new Request('http://localhost/api/audit-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(visibilityPayload()),
      }) as never,
    );
    const payload = (await response.json()) as { success?: boolean };
    assert.equal(response.status, 200);
    assert.equal(payload.success, true);
  });

  it('accepts a valid Growth Audit payload through the mocked HubSpot path', async () => {
    process.env.HUBSPOT_PRIVATE_APP_TOKEN = 'test-token';
    process.env.RESEND_API_KEY = 're_test';
    process.env.LEAD_NOTIFY_FROM = 'Digest Studio <hello@digeststudio.com.au>';
    globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      const method = (init?.method ?? 'GET').toUpperCase();
      if (url.includes('/crm/v3/objects/contacts/') && method === 'GET') return json({ message: 'missing' }, 404);
      if (url.endsWith('/crm/v3/objects/contacts') && method === 'POST') return json({ id: '303' });
      if (url.includes('/associations/notes')) return json({ results: [] });
      if (url.endsWith('/crm/v3/objects/notes') && method === 'POST') return json({ id: 'note-3' });
      if (url.includes('/crm/v3/objects/notes/note-3') && method === 'PATCH') return json({ id: 'note-3' });
      if (url === 'https://api.resend.com/emails') return json({ id: 'email-3' });
      return json({ message: `unhandled ${method} ${url}` }, 500);
    }) as typeof fetch;

    const response = await postGrowthAudit(
      new Request('http://localhost/api/growth-audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(growthPayload()),
      }) as never,
    );
    assert.equal(response.status, 200);
  });
});

describe('notification recovery', () => {
  const originalFetch = globalThis.fetch;
  const originalEnv = { ...process.env };

  afterEach(() => {
    globalThis.fetch = originalFetch;
    process.env.CRON_SECRET = originalEnv.CRON_SECRET;
    process.env.HUBSPOT_PRIVATE_APP_TOKEN = originalEnv.HUBSPOT_PRIVATE_APP_TOKEN;
    process.env.RESEND_API_KEY = originalEnv.RESEND_API_KEY;
    process.env.LEAD_NOTIFY_FROM = originalEnv.LEAD_NOTIFY_FROM;
  });

  it('retries a pending HubSpot note without a visitor resubmission', async () => {
    const payloadNote = [
      '<p>Growth Audit</p>',
      `<p>ds-sub:${SUBMISSION_ID}</p>`,
      `<p>dsnotifypayload:${Buffer.from(
        JSON.stringify({
          submissionId: SUBMISSION_ID,
          submissionType: 'Growth Audit',
          contactName: 'Alex Nguyen',
          businessName: 'Harbour Cafe',
          email: 'alex@harbour.example',
          phone: '0417668744',
          website: 'https://harbour.example',
          answers: [{ label: 'Suburb', value: 'Merewether' }],
          submittedAt: '2026-01-01T02:00:00.000Z',
          hubspotContactUrl: 'https://app-ap1.hubspot.com/contacts/442301086/record/0-1/101',
        }),
        'utf8',
      ).toString('base64url')}</p>`,
    ].join('');

    const calls: Call[] = [];
    globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      const method = (init?.method ?? 'GET').toUpperCase();
      const body = typeof init?.body === 'string' ? init.body : '';
      calls.push({ url, method, body });
      if (url.endsWith('/crm/v3/objects/notes/search') && method === 'POST') {
        return json({ results: [{ id: 'note-9', properties: { hs_note_body: payloadNote } }] });
      }
      if (url === 'https://api.resend.com/emails' && method === 'POST') {
        assert.match(body, /Growth Audit/);
        assert.match(body, /harbour.example/);
        return json({ id: 'email-9' });
      }
      if (url.includes('/crm/v3/objects/notes/note-9') && method === 'PATCH') {
        assert.match(body, /ds-notify-sent:/);
        return json({ id: 'note-9' });
      }
      return json({ message: `unhandled ${method} ${url}` }, 500);
    }) as typeof fetch;

    const result = await retryPendingLeadNotifications({
      HUBSPOT_PRIVATE_APP_TOKEN: 'test-token',
      RESEND_API_KEY: 're_test',
      LEAD_NOTIFY_FROM: 'Digest Studio <hello@digeststudio.com.au>',
    });

    assert.equal(result.retried, 1);
    assert.equal(result.sent, 1);
    assert.equal(calls.filter((call) => call.url.endsWith('/notes') && call.method === 'POST').length, 0);
  });

  it('does not retry historical notes that lack a recovery payload', async () => {
    globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      const method = (init?.method ?? 'GET').toUpperCase();
      if (url.endsWith('/crm/v3/objects/notes/search') && method === 'POST') {
        return json({
          results: [{ id: 'legacy-1', properties: { hs_note_body: '<p>Old Growth Audit note</p>' } }],
        });
      }
      return json({ message: `unhandled ${method} ${url}` }, 500);
    }) as typeof fetch;

    const result = await retryPendingLeadNotifications({
      HUBSPOT_PRIVATE_APP_TOKEN: 'test-token',
      RESEND_API_KEY: 're_test',
      LEAD_NOTIFY_FROM: 'Digest Studio <hello@digeststudio.com.au>',
    });
    assert.equal(result.skipped, 1);
    assert.equal(result.retried, 0);
  });

  it('rejects recovery requests without the cron secret', async () => {
    process.env.CRON_SECRET = 'cron-test-secret';
    const response = await retryNotifications(
      new Request('http://localhost/api/internal/retry-lead-notifications') as never,
    );
    assert.equal(response.status, 401);
  });
});

