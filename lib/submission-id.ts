const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function isSubmissionId(value: unknown): value is string {
  return typeof value === 'string' && UUID_PATTERN.test(value.trim());
}

export function readSubmissionId(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

export function submissionMarker(submissionId: string): string {
  return `ds-sub:${submissionId.toLowerCase()}`;
}

export function notificationSentMarker(submissionId: string): string {
  return `ds-notify-sent:${submissionId.toLowerCase()}`;
}

export function getOrCreateSubmissionId(storageKey: string): string {
  if (typeof window === 'undefined') return '';

  try {
    const existing = window.sessionStorage.getItem(storageKey);
    if (existing && isSubmissionId(existing)) return existing;
    const created = window.crypto.randomUUID();
    window.sessionStorage.setItem(storageKey, created);
    return created;
  } catch {
    return window.crypto.randomUUID();
  }
}
