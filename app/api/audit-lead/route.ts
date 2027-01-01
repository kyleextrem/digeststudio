import { NextRequest, NextResponse } from 'next/server';
import { captureLead } from '@/lib/lead-capture';
import { toHtml } from '@/lib/hubspot';
import { readSubmissionId } from '@/lib/submission-id';
import {
  formatVisibilityAnswers,
  parseVisibilityAnswers,
  validateVisibilityAuditLead,
  type VisibilityAuditLead,
} from '@/lib/visibility-audit';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function readString(value: unknown): string {
  return typeof value === 'string' ? value : '';
}

function readScore(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : 0;
}

function parseBody(value: unknown): VisibilityAuditLead {
  const body = isRecord(value) ? value : {};
  return {
    submissionId: readSubmissionId(body.submissionId),
    firstname: readString(body.firstname),
    email: readString(body.email),
    phone: readString(body.phone),
    businessName: readString(body.businessName),
    suburb: readString(body.audit_suburb) || readString(body.suburb),
    industry: readString(body.audit_industry) || readString(body.industry),
    auditScore: readScore(body.audit_score),
    auditBand: readString(body.audit_band),
    answers: parseVisibilityAnswers(body.answers),
  };
}

function contactProperties(input: VisibilityAuditLead): Record<string, string> {
  const properties: Record<string, string> = {
    firstname: input.firstname.trim(),
    email: input.email.trim(),
    company: input.businessName.trim(),
    city: input.suburb.trim(),
    audit_score: String(input.auditScore),
    audit_band: input.auditBand,
    audit_suburb: input.suburb.trim(),
    audit_industry: input.industry.trim(),
    lead_source_audit: 'Visibility Audit',
  };

  if (input.phone.trim()) properties.phone = input.phone.trim();
  return properties;
}

function buildNoteHtml(input: VisibilityAuditLead): string {
  const answerLines = formatVisibilityAnswers(input.answers)
    .map((line) => toHtml(line))
    .join('<br>');

  return [
    '<p><strong>Newcastle Local Business Visibility Audit</strong></p>',
    `<p><strong>Business:</strong> ${toHtml(input.businessName)}</p>`,
    `<p><strong>Suburb:</strong> ${toHtml(input.suburb)}</p>`,
    `<p><strong>Industry:</strong> ${toHtml(input.industry)}</p>`,
    `<p><strong>Score:</strong> ${toHtml(String(input.auditScore))} (${toHtml(input.auditBand)})</p>`,
    `<p><strong>Name:</strong> ${toHtml(input.firstname)}<br><strong>Email:</strong> ${toHtml(input.email)}<br><strong>Phone:</strong> ${toHtml(input.phone || 'Not supplied')}</p>`,
    `<p><strong>Answers:</strong><br>${answerLines}</p>`,
  ].join('');
}

export async function POST(request: NextRequest) {
  try {
    const input = parseBody(await request.json());
    const validationError = validateVisibilityAuditLead(input);
    if (validationError) {
      return NextResponse.json({ error: validationError }, { status: 400 });
    }

    const answerSummary = formatVisibilityAnswers(input.answers).join('\n');
    const result = await captureLead({
      submissionId: input.submissionId,
      email: input.email.trim(),
      contactProperties: contactProperties(input),
      noteHtml: buildNoteHtml(input),
      logPrefix: '[audit-lead]',
      notification: {
        submissionType: 'Visibility Audit',
        contactName: input.firstname.trim(),
        businessName: input.businessName.trim(),
        email: input.email.trim(),
        phone: input.phone.trim(),
        website: '',
        answers: [
          { label: 'Suburb', value: input.suburb.trim() },
          { label: 'Industry', value: input.industry.trim() },
          { label: 'Score', value: `${input.auditScore} (${input.auditBand})` },
          { label: 'Answers', value: answerSummary },
        ],
      },
    });

    if (result.ok === false) {
      return NextResponse.json({ error: result.error }, { status: result.status });
    }

    return NextResponse.json({
      success: true,
      notification: result.notification,
    });
  } catch (error) {
    console.error('[audit-lead] Unexpected error:', error);
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 },
    );
  }
}
