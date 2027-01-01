import { NextRequest, NextResponse } from 'next/server';
import { retryPendingLeadNotifications } from '@/lib/notification-recovery';

export const dynamic = 'force-dynamic';

function authorised(request: NextRequest): boolean {
  const secret = process.env.CRON_SECRET?.trim() ?? '';
  if (!secret) return false;
  return request.headers.get('authorization') === `Bearer ${secret}`;
}

export async function GET(request: NextRequest) {
  if (!process.env.CRON_SECRET?.trim()) {
    console.error(
      '[lead-notification-recovery] Missing notification configuration: CRON_SECRET. Pending owner emails cannot be retried automatically.',
    );
    return NextResponse.json(
      { error: 'Missing notification configuration: CRON_SECRET' },
      { status: 503 },
    );
  }

  if (!authorised(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const result = await retryPendingLeadNotifications();
    return NextResponse.json({ success: true, ...result });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Notification recovery failed';
    console.error('[lead-notification-recovery] Recovery run failed:', message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
