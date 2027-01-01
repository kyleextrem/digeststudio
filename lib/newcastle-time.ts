const NEWCASTLE_TIME_ZONE = 'Australia/Sydney';

export function formatNewcastleTimestamp(date: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-AU', {
    timeZone: NEWCASTLE_TIME_ZONE,
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
    timeZoneName: 'short',
  }).format(date);
}
