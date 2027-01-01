import {
  createNote,
  hubspotContactUrl,
  hubspotToken,
  listContactNotes,
  patchNoteBody,
  upsertContact,
  type FetchLike,
} from '@/lib/hubspot';
import {
  flagMissingNotificationConfig,
  notificationPayloadMarker,
  sendOwnerNotification,
  type LeadNotification,
} from '@/lib/lead-notification';
import {
  isSubmissionId,
  notificationSentMarker,
  submissionMarker,
} from '@/lib/submission-id';

export type CaptureLeadInput = {
  submissionId: string;
  email: string;
  contactProperties: Record<string, string>;
  noteHtml: string;
  notification: Omit<LeadNotification, 'submittedAt' | 'hubspotContactUrl'>;
  logPrefix: string;
};

export type CaptureLeadResult =
  | { ok: true; contactId: string; notification: 'sent' | 'pending'; duplicate: boolean }
  | { ok: false; error: string; status: number };

function noteContains(body: string, marker: string): boolean {
  return body.toLowerCase().includes(marker.toLowerCase());
}

async function findExistingSubmission(
  contactId: string,
  submissionId: string,
  token: string,
  fetchImpl: FetchLike,
): Promise<{ id: string; body: string } | null> {
  const notes = await listContactNotes(contactId, token, fetchImpl);
  const marker = submissionMarker(submissionId);
  return notes.find((note) => noteContains(note.body, marker)) ?? null;
}

async function markNotificationSent(
  noteId: string,
  noteHtml: string,
  submissionId: string,
  token: string,
  fetchImpl: FetchLike,
): Promise<void> {
  const marked = `${noteHtml}<p>${notificationSentMarker(submissionId)}</p>`;
  await patchNoteBody(noteId, marked, token, fetchImpl);
}

async function notifyAndMark(
  input: CaptureLeadInput,
  contactId: string,
  noteId: string,
  noteHtml: string,
  env: Record<string, string | undefined>,
  fetchImpl: FetchLike,
  token: string,
): Promise<'sent' | 'pending'> {
  const notification: LeadNotification = {
    ...input.notification,
    submittedAt: new Date(),
    hubspotContactUrl: hubspotContactUrl(contactId),
  };

  const missing = flagMissingNotificationConfig(env, input.logPrefix);
  let lastError = missing.length > 0 ? `Missing notification configuration: ${missing.join(', ')}` : '';
  const attempts = missing.length > 0 ? 0 : 2;
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    const sent = await sendOwnerNotification(notification, env, fetchImpl);
    if (sent.ok === true) {
      try {
        await markNotificationSent(noteId, noteHtml, input.submissionId, token, fetchImpl);
      } catch (error) {
        console.error(`${input.logPrefix} Notification sent but the note marker was not saved:`, error);
      }
      return 'sent';
    }
    lastError = sent.error;
  }

  console.error(`${input.logPrefix} Lead stored but owner notification failed:`, lastError);
  console.error(
    `${input.logPrefix} Recovery will retry from the stored HubSpot note for submission ${input.submissionId} on contact ${contactId}. Visitor retry is optional.`,
  );
  return 'pending';
}

export async function captureLead(
  input: CaptureLeadInput,
  env: Record<string, string | undefined> = process.env,
  fetchImpl: FetchLike = fetch,
): Promise<CaptureLeadResult> {
  if (!isSubmissionId(input.submissionId)) {
    return { ok: false, error: 'Check the highlighted fields and try again.', status: 400 };
  }

  try {
    const token = hubspotToken(env);
    const contactId = await upsertContact(
      input.email,
      input.contactProperties,
      token,
      fetchImpl,
      input.logPrefix,
    );

    const existing = await findExistingSubmission(contactId, input.submissionId, token, fetchImpl);
    if (existing) {
      if (noteContains(existing.body, notificationSentMarker(input.submissionId))) {
        return { ok: true, contactId, notification: 'sent', duplicate: true };
      }

      const notification = await notifyAndMark(
        input,
        contactId,
        existing.id,
        existing.body.replace(/<p>ds-notify-sent:[^<]+<\/p>/i, ''),
        env,
        fetchImpl,
        token,
      );
      return { ok: true, contactId, notification, duplicate: true };
    }

    const submittedAt = new Date();
    const noteHtml = [
      input.noteHtml,
      `<p>${submissionMarker(input.submissionId)}</p>`,
      `<p>${notificationPayloadMarker({
        ...input.notification,
        submissionId: input.submissionId,
        submittedAt: submittedAt.toISOString(),
        hubspotContactUrl: hubspotContactUrl(contactId),
      })}</p>`,
    ].join('');
    let noteId: string;
    try {
      noteId = await createNote(contactId, noteHtml, token, fetchImpl);
    } catch (error) {
      console.error(`${input.logPrefix} Essential enquiry note was not stored:`, error);
      return {
        ok: false,
        error: 'Something went wrong. Please try again.',
        status: 500,
      };
    }

    const notification = await notifyAndMark(
      input,
      contactId,
      noteId,
      noteHtml,
      env,
      fetchImpl,
      token,
    );

    return { ok: true, contactId, notification, duplicate: false };
  } catch (error) {
    console.error(`${input.logPrefix} Unexpected error:`, error);
    return {
      ok: false,
      error: 'Something went wrong. Please try again.',
      status: 500,
    };
  }
}
