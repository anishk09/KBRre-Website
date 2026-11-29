import { NextResponse } from 'next/server';

/**
 * Receives contact-form inquiries and emails them to the office via Resend
 * (https://resend.com). Required environment variables (set in Vercel):
 *   RESEND_API_KEY      – API key from Resend
 *   INQUIRY_TO_EMAIL    – inbox that should receive inquiries (comma-separate for several)
 * Optional:
 *   INQUIRY_FROM_EMAIL  – verified sender, e.g. "KBR Website <web@kbrre.com>"
 */

export const runtime = 'nodejs';

const INQUIRY_TYPES = [
  'Selling a property',
  'Leasing space',
  'Development partnership',
  'Broker submission',
  'General inquiry',
] as const;

const LIMITS: Record<string, number> = {
  name: 120,
  email: 200,
  phone: 40,
  company: 160,
  inquiryType: 60,
  property: 200,
  propertyId: 60,
  message: 5000,
};

type InquiryPayload = Record<keyof typeof LIMITS, string> & { website?: string };

function clean(value: unknown, max: number): string {
  return String(value ?? '').trim().slice(0, max);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function readPayload(request: Request): Promise<{ data: Record<string, unknown>; isForm: boolean }> {
  const contentType = request.headers.get('content-type') ?? '';
  if (contentType.includes('application/json')) {
    return { data: await request.json(), isForm: false };
  }
  const form = await request.formData();
  return { data: Object.fromEntries(form.entries()), isForm: true };
}

export async function POST(request: Request) {
  let data: Record<string, unknown>;
  let isForm = false;
  try {
    ({ data, isForm } = await readPayload(request));
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 400 });
  }

  const redirectTo = (status: 'sent' | 'error') =>
    NextResponse.redirect(new URL(`/contact?status=${status}#contact-form`, request.url), 303);

  // Honeypot: real visitors never see or fill this field.
  if (clean(data.website, 200)) {
    return isForm ? redirectTo('sent') : NextResponse.json({ ok: true });
  }

  const payload = Object.fromEntries(
    Object.entries(LIMITS).map(([key, max]) => [key, clean(data[key], max)]),
  ) as InquiryPayload;

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email);
  if (!payload.name || !emailValid || !payload.message) {
    return isForm
      ? redirectTo('error')
      : NextResponse.json(
          { ok: false, error: 'Please provide your name, a valid email, and a message.' },
          { status: 400 },
        );
  }
  if (!INQUIRY_TYPES.includes(payload.inquiryType as (typeof INQUIRY_TYPES)[number])) {
    payload.inquiryType = 'General inquiry';
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.INQUIRY_TO_EMAIL;
  const from = process.env.INQUIRY_FROM_EMAIL || 'KBR Website <onboarding@resend.dev>';

  if (!apiKey || !to) {
    console.error('Inquiry form is not configured: set RESEND_API_KEY and INQUIRY_TO_EMAIL.');
    return isForm
      ? redirectTo('error')
      : NextResponse.json(
          { ok: false, error: 'Online inquiries are temporarily unavailable.' },
          { status: 503 },
        );
  }

  const rows: [string, string][] = [
    ['Inquiry type', payload.inquiryType],
    ['Name', payload.name],
    ['Company', payload.company],
    ['Email', payload.email],
    ['Phone', payload.phone],
    ['Property', payload.property ? `${payload.property} (${payload.propertyId || 'n/a'})` : ''],
  ].filter((row): row is [string, string] => Boolean(row[1]));

  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\n${payload.message}`;
  const html = `<table cellpadding="4">${rows
    .map(([k, v]) => `<tr><td><strong>${escapeHtml(k)}</strong></td><td>${escapeHtml(v)}</td></tr>`)
    .join('')}</table><p style="white-space:pre-wrap">${escapeHtml(payload.message)}</p>`;

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: to.split(',').map((address) => address.trim()).filter(Boolean),
        reply_to: payload.email,
        subject: `Website inquiry: ${payload.inquiryType}${payload.property ? ` – ${payload.property}` : ''}`,
        text,
        html,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      console.error('Resend rejected inquiry email:', response.status, await response.text());
      throw new Error('send failed');
    }
  } catch (error) {
    console.error('Failed to send inquiry email:', error);
    return isForm
      ? redirectTo('error')
      : NextResponse.json({ ok: false, error: 'We could not send your message.' }, { status: 502 });
  }

  return isForm ? redirectTo('sent') : NextResponse.json({ ok: true });
}
