import { escapeHtml } from '@/lib/hubspot';
import { formatNewcastleTimestamp } from '@/lib/newcastle-time';

const RESEND_API = 'https://api.resend.com/emails';
const SEND_TIMEOUT_MS = 8_000;

export const OWNER_NOTIFY_EMAIL = 'kyle@newcastledigest.com';

const FROM_ADDRESS_PATTERN =
  /^(?:[^<>]+<\s*)?([^\s@<>]+@[^\s@<>]+\.[^\s@<>]+)(?:\s*>)?$/;

export type LeadNotification = {
  submissionType: string;
  contactName: string;
  businessName: string;
  email: string;
  phone: string;
  website: string;
  answers: Array<{ label: string; value: string }>;
  submittedAt: Date;
  hubspotContactUrl: string;
};

export type NotifyResult = { ok: true } | { ok: false; error: string };

export const NOTIFICATION_PAYLOAD_TOKEN = 'dsnotifypayload';

export type StoredLeadNotification = Omit<LeadNotification, 'submittedAt'> & {
  submissionId: string;
  submittedAt: string;
};

export function isConfiguredSender(value: string): boolean {
  return FROM_ADDRESS_PATTERN.test(value.trim());
}

export function missingNotificationConfig(
  env: Record<string, string | undefined> = process.env,
): string[] {
  const missing: string[] = [];
  if (!env.RESEND_API_KEY?.trim()) missing.push('RESEND_API_KEY');
  const from = env.LEAD_NOTIFY_FROM?.trim() ?? '';
  if (!from) missing.push('LEAD_NOTIFY_FROM');
  else if (!isConfiguredSender(from)) missing.push('LEAD_NOTIFY_FROM');
  return missing;
}

export function flagMissingNotificationConfig(
  env: Record<string, string | undefined> = process.env,
  logPrefix = '[lead-notification]',
): string[] {
  const missing = missingNotificationConfig(env);
  if (missing.length > 0) {
    console.error(
      `${logPrefix} Missing notification configuration: ${missing.join(', ')}. Owner emails cannot be sent until these are set.`,
    );
  }
  return missing;
}

export function encodeNotificationPayload(payload: StoredLeadNotification): string {
  return Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
}

export function notificationPayloadMarker(payload: StoredLeadNotification): string {
  return `${NOTIFICATION_PAYLOAD_TOKEN}:${encodeNotificationPayload(payload)}`;
}

export function readNotificationPayload(noteBody: string): StoredLeadNotification | null {
  const match = noteBody.match(new RegExp(`${NOTIFICATION_PAYLOAD_TOKEN}:([A-Za-z0-9_-]+)`));
  if (!match?.[1]) return null;

  try {
    const parsed = JSON.parse(Buffer.from(match[1], 'base64url').toString('utf8')) as unknown;
    if (!parsed || typeof parsed !== 'object') return null;
    const value = parsed as Partial<StoredLeadNotification>;
    if (
      typeof value.submissionId !== 'string' ||
      typeof value.submissionType !== 'string' ||
      typeof value.contactName !== 'string' ||
      typeof value.businessName !== 'string' ||
      typeof value.email !== 'string' ||
      typeof value.phone !== 'string' ||
      typeof value.website !== 'string' ||
      typeof value.submittedAt !== 'string' ||
      typeof value.hubspotContactUrl !== 'string' ||
      !Array.isArray(value.answers)
    ) {
      return null;
    }
    return {
      submissionId: value.submissionId,
      submissionType: value.submissionType,
      contactName: value.contactName,
      businessName: value.businessName,
      email: value.email,
      phone: value.phone,
      website: value.website,
      submittedAt: value.submittedAt,
      hubspotContactUrl: value.hubspotContactUrl,
      answers: value.answers.flatMap((answer) => {
        if (!answer || typeof answer !== 'object') return [];
        const item = answer as { label?: unknown; value?: unknown };
        if (typeof item.label !== 'string' || typeof item.value !== 'string') return [];
        return [{ label: item.label, value: item.value }];
      }),
    };
  } catch {
    return null;
  }
}

export function storedNotificationToLead(payload: StoredLeadNotification): LeadNotification {
  return {
    submissionType: payload.submissionType,
    contactName: payload.contactName,
    businessName: payload.businessName,
    email: payload.email,
    phone: payload.phone,
    website: payload.website,
    answers: payload.answers,
    submittedAt: new Date(payload.submittedAt),
    hubspotContactUrl: payload.hubspotContactUrl,
  };
}

export function ownerNotificationEmail(input: LeadNotification): {
  subject: string;
  text: string;
  html: string;
} {
  const timestamp = formatNewcastleTimestamp(input.submittedAt);
  const phone = input.phone.trim() || 'Not supplied';
  const website = input.website.trim() || 'Not supplied';
  const businessName = input.businessName.trim() || 'Not supplied';

  const lines = [
    `New Digest Studio enquiry: ${input.submissionType}`,
    '',
    `Submission type: ${input.submissionType}`,
    `Contact name: ${input.contactName}`,
    `Business name: ${businessName}`,
    `Email: ${input.email}`,
    `Phone: ${phone}`,
    `Website: ${website}`,
    `Submitted: ${timestamp} (Newcastle time)`,
    `HubSpot contact: ${input.hubspotContactUrl}`,
    '',
    'Submitted answers:',
    ...input.answers.map((answer) => `${answer.label}: ${answer.value || 'Not supplied'}`),
  ];

  const text = lines.join('\n');
  const html = lines
    .map((line) => {
      if (!line) return '<br>';
      if (line.startsWith('HubSpot contact: ')) {
        return `<p>HubSpot contact: <a href="${escapeHtml(input.hubspotContactUrl)}">${escapeHtml(input.hubspotContactUrl)}</a></p>`;
      }
      return `<p>${escapeHtml(line)}</p>`;
    })
    .join('');

  return {
    subject: `${input.submissionType}: ${businessName !== 'Not supplied' ? businessName : input.contactName}`,
    text,
    html,
  };
}

export async function sendOwnerNotification(
  notification: LeadNotification,
  env: Record<string, string | undefined> = process.env,
  fetchImpl: typeof fetch = fetch,
): Promise<NotifyResult> {
  const missing = flagMissingNotificationConfig(env);
  if (missing.length > 0) {
    return {
      ok: false,
      error: `Missing notification configuration: ${missing.join(', ')}`,
    };
  }

  const apiKey = env.RESEND_API_KEY?.trim() ?? '';
  const to = env.LEAD_NOTIFY_EMAIL?.trim() || OWNER_NOTIFY_EMAIL;
  const from = env.LEAD_NOTIFY_FROM?.trim() ?? '';
  const email = ownerNotificationEmail(notification);

  try {
    const response = await fetchImpl(RESEND_API, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: email.subject,
        text: email.text,
        html: email.html,
        reply_to: notification.email,
      }),
      cache: 'no-store',
      signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
    });

    if (!response.ok) {
      const errorBody = await response.text().catch(() => '');
      return { ok: false, error: `Resend failed (${response.status}): ${errorBody}` };
    }

    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : 'Notification send failed',
    };
  }
}
