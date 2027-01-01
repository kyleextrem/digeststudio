import {
  hubspotToken,
  patchNoteBody,
  searchNotesByToken,
  type FetchLike,
} from '@/lib/hubspot';
import {
  flagMissingNotificationConfig,
  NOTIFICATION_PAYLOAD_TOKEN,
  readNotificationPayload,
  sendOwnerNotification,
  storedNotificationToLead,
} from '@/lib/lead-notification';
import { notificationSentMarker } from '@/lib/submission-id';

export type RecoveryResult = {
  scanned: number;
  retried: number;
  sent: number;
  failed: number;
  skipped: number;
};

function noteContains(body: string, marker: string): boolean {
  return body.toLowerCase().includes(marker.toLowerCase());
}

export async function retryPendingLeadNotifications(
  env: Record<string, string | undefined> = process.env,
  fetchImpl: FetchLike = fetch,
): Promise<RecoveryResult> {
  const result: RecoveryResult = {
    scanned: 0,
    retried: 0,
    sent: 0,
    failed: 0,
    skipped: 0,
  };

  const missing = flagMissingNotificationConfig(env, '[lead-notification-recovery]');
  if (missing.length > 0) {
    throw new Error(`Missing notification configuration: ${missing.join(', ')}`);
  }

  const token = hubspotToken(env);
  const notes = await searchNotesByToken(NOTIFICATION_PAYLOAD_TOKEN, token, fetchImpl);
  result.scanned = notes.length;

  for (const note of notes) {
    const payload = readNotificationPayload(note.body);
    if (!payload) {
      result.skipped += 1;
      continue;
    }

    if (noteContains(note.body, notificationSentMarker(payload.submissionId))) {
      result.skipped += 1;
      continue;
    }

    result.retried += 1;
    const sent = await sendOwnerNotification(
      storedNotificationToLead(payload),
      env,
      fetchImpl,
    );

    if (sent.ok === false) {
      result.failed += 1;
      console.error(
        `[lead-notification-recovery] Retry failed for submission ${payload.submissionId}: ${sent.error}`,
      );
      continue;
    }

    try {
      const marked = `${note.body}<p>${notificationSentMarker(payload.submissionId)}</p>`;
      await patchNoteBody(note.id, marked, token, fetchImpl);
      result.sent += 1;
    } catch (error) {
      result.failed += 1;
      console.error(
        `[lead-notification-recovery] Email sent but note marker was not saved for ${payload.submissionId}:`,
        error,
      );
    }
  }

  if (result.retried > 0) {
    console.error(
      `[lead-notification-recovery] Retried ${result.retried} pending owner notification(s); sent ${result.sent}, failed ${result.failed}.`,
    );
  }

  return result;
}
