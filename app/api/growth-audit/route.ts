import { NextRequest, NextResponse } from 'next/server';
import { captureLead } from '@/lib/lead-capture';
import { toHtml } from '@/lib/hubspot';
import {
  normaliseWebsite,
  validateGrowthAudit,
  type GrowthAuditFields,
} from '@/lib/growth-audit';
import { readSubmissionId } from '@/lib/submission-id';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function readString(value: unknown): string {
  return typeof value === 'string' ? value : '';
}

function readBoolean(value: unknown): boolean {
  return value === true;
}

function readImprovements(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === 'string');
}

function parseBody(value: unknown): GrowthAuditFields & { submissionId: string } {
  const body = isRecord(value) ? value : {};

  return {
    businessName: readString(body.businessName),
    website: readString(body.website),
    industry: readString(body.industry),
    suburb: readString(body.suburb),
    improvements: readImprovements(body.improvements),
    frustration: readString(body.frustration),
    opportunity: readString(body.opportunity),
    name: readString(body.name),
    email: readString(body.email),
    phone: readString(body.phone),
    consent: readBoolean(body.consent),
    dsHp: readString(body.dsHp),
    submissionId: readSubmissionId(body.submissionId),
  };
}

function splitName(fullName: string): { firstname: string; lastname: string } {
  const parts = fullName.trim().split(/\s+/);
  return {
    firstname: parts[0] ?? '',
    lastname: parts.slice(1).join(' '),
  };
}

function contactProperties(input: GrowthAuditFields): Record<string, string> {
  const { firstname, lastname } = splitName(input.name);
  const properties: Record<string, string> = {
    firstname,
    email: input.email.trim(),
    phone: input.phone.trim(),
    company: input.businessName.trim(),
    website: normaliseWebsite(input.website),
    city: input.suburb.trim(),
    audit_suburb: input.suburb.trim(),
    audit_industry: input.industry.trim(),
    lead_source_audit: 'Growth Audit',
  };

  if (lastname) properties.lastname = lastname;
  return properties;
}

function buildNoteHtml(input: GrowthAuditFields): string {
  const opportunity = input.opportunity.trim();

  return [
    '<p><strong>Newcastle Business Growth Audit</strong></p>',
    `<p><strong>Business:</strong> ${toHtml(input.businessName)}</p>`,
    `<p><strong>Website:</strong> ${toHtml(normaliseWebsite(input.website))}</p>`,
    `<p><strong>Industry:</strong> ${toHtml(input.industry)}</p>`,
    `<p><strong>Suburb:</strong> ${toHtml(input.suburb)}</p>`,
    `<p><strong>Trying to improve:</strong> ${toHtml(input.improvements.join(', '))}</p>`,
    `<p><strong>What is frustrating them:</strong><br>${toHtml(input.frustration)}</p>`,
    opportunity
      ? `<p><strong>Biggest difference over 6-12 months:</strong><br>${toHtml(opportunity)}</p>`
      : '',
    `<p><strong>Name:</strong> ${toHtml(input.name)}<br><strong>Email:</strong> ${toHtml(input.email)}<br><strong>Phone:</strong> ${toHtml(input.phone)}</p>`,
    '<p>Consent to be contacted about the Growth Audit: yes</p>',
  ]
    .filter(Boolean)
    .join('');
}

export async function POST(request: NextRequest) {
  try {
    const contentLength = Number(request.headers.get('content-length') ?? 0);
    if (contentLength > 40_000) {
      return NextResponse.json({ error: 'That application is too long.' }, { status: 413 });
    }

    const input = parseBody(await request.json());

    if (input.dsHp.trim()) {
      return NextResponse.json({ success: true });
    }

    const fields = validateGrowthAudit(input);
    if (Object.keys(fields).length > 0) {
      return NextResponse.json(
        { error: 'Check the highlighted fields and try again.', fields },
        { status: 400 },
      );
    }

    const opportunity = input.opportunity.trim();
    const result = await captureLead({
      submissionId: input.submissionId,
      email: input.email.trim(),
      contactProperties: contactProperties(input),
      noteHtml: buildNoteHtml(input),
      logPrefix: '[growth-audit]',
      notification: {
        submissionType: 'Growth Audit',
        contactName: input.name.trim(),
        businessName: input.businessName.trim(),
        email: input.email.trim(),
        phone: input.phone.trim(),
        website: normaliseWebsite(input.website),
        answers: [
          { label: 'Industry', value: input.industry.trim() },
          { label: 'Suburb', value: input.suburb.trim() },
          { label: 'Trying to improve', value: input.improvements.join(', ') },
          { label: 'Frustration', value: input.frustration.trim() },
          { label: 'Biggest difference over 6-12 months', value: opportunity || 'Not supplied' },
          { label: 'Consent', value: 'yes' },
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
    console.error('[growth-audit] Unexpected error:', error);
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 },
    );
  }
}
