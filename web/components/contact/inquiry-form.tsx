'use client';

import Link from 'next/link';
import { FormEvent, useState } from 'react';

import { siteConfig } from '@/data/site-config';
import { toTelHref } from '@/lib/format-phone';

export const INQUIRY_TYPES = [
  'General inquiry',
  'Acquisition opportunity',
  'Leasing space',
  'Development partnership',
];

const FIELD_CLASS =
  'mt-2 w-full rounded-none border border-brand-blue/15 bg-white px-4 py-3 text-sm text-brand-dark outline-none transition-colors duration-300 focus:border-brand-gold focus:ring-1 focus:ring-brand-gold/40';

type InquiryFormProps = {
  propertyId?: string;
  propertyTitle?: string;
  /** Result of a no-JavaScript form post, passed back via ?status= */
  initialStatus?: string;
  /** Preselects the "Nature of Inquiry" field, e.g. from ?type=Leasing%20space */
  initialType?: string;
};

export function InquiryForm({
  propertyId,
  propertyTitle,
  initialStatus,
  initialType,
}: InquiryFormProps) {
  const defaultType = INQUIRY_TYPES.includes(initialType ?? '') ? initialType : 'General inquiry';
  const [submitted, setSubmitted] = useState(initialStatus === 'sent');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(initialStatus === 'error');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSending(true);
    setError(false);
    try {
      const data = Object.fromEntries(new FormData(event.currentTarget).entries());
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error(`Inquiry failed: ${response.status}`);
      setSubmitted(true);
    } catch {
      setError(true);
    } finally {
      setSending(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-none border border-brand-gold/30 bg-brand-gold/5 p-6">
        <p className="font-sans text-lg font-semibold text-brand-blue-dark">Thank you for your inquiry.</p>
        <p className="mt-2 text-sm text-brand-dark/70">
          Our team will review your message and follow up shortly. For immediate assistance,
          call us at{' '}
          <a href={toTelHref(siteConfig.contact.phone)}>
            {siteConfig.contact.phone}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form action="/api/inquiry" method="post" onSubmit={handleSubmit} className="space-y-5">
      {/* Honeypot for spam bots; hidden from people and screen readers. */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label>
          Leave this field empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-luxury text-brand-blue">
            Name
          </span>
          <input
            type="text"
            name="name"
            required
            autoComplete="name"
            className={FIELD_CLASS}
          />
        </label>

        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-luxury text-brand-blue">
            Email
          </span>
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            className={FIELD_CLASS}
          />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
      <label className="block">
        <span className="text-xs font-semibold uppercase tracking-luxury text-brand-blue">
          Company <span className="normal-case tracking-normal text-brand-dark/50">(optional)</span>
        </span>
        <input type="text" name="company" autoComplete="organization" className={FIELD_CLASS} />
      </label>

      <label className="block">
        <span className="text-xs font-semibold uppercase tracking-luxury text-brand-blue">
          Phone <span className="normal-case tracking-normal text-brand-dark/50">(optional)</span>
        </span>
        <input
          type="tel"
          name="phone"
          autoComplete="tel"
          className={FIELD_CLASS}
        />
      </label>

      </div>

      <label className="block">
        <span className="text-xs font-semibold uppercase tracking-luxury text-brand-blue">
          Nature of Inquiry
        </span>
        <select name="inquiryType" defaultValue={defaultType} className={FIELD_CLASS}>
          {INQUIRY_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </label>

      {propertyTitle && (
        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-luxury text-brand-blue">
            Property of Interest
          </span>
          <input
            type="text"
            name="property"
            readOnly
            defaultValue={propertyTitle}
            className="mt-2 w-full rounded-none border border-brand-blue/10 bg-brand-dark/5 px-4 py-3 text-sm text-brand-dark/80"
          />
          {propertyId && <input type="hidden" name="propertyId" value={propertyId} />}
        </label>
      )}

      <label className="block">
        <span className="text-xs font-semibold uppercase tracking-luxury text-brand-blue">
          Message
        </span>
        <textarea
          name="message"
          required
          rows={5}
          defaultValue={
            propertyTitle
              ? `I would like to learn more about ${propertyTitle}.`
              : undefined
          }
          className={`${FIELD_CLASS} resize-y`}
        />
      </label>

      {error && (
        <p role="alert" className="border border-red-700/30 bg-red-50 px-4 py-3 text-sm text-red-900">
          Sorry, your message could not be sent. Please call us at{' '}
          <a className="underline" href={toTelHref(siteConfig.contact.phone)}>
            {siteConfig.contact.phone}
          </a>
          .
        </p>
      )}

      <p className="text-xs text-brand-dark/60">
        We use your details only to respond to this inquiry. See our{' '}
        <Link href="/privacy" className="underline hover:text-brand-gold">
          Privacy Policy
        </Link>
        .
      </p>

      <button type="submit" className="btn-primary" disabled={sending}>
        {sending ? 'Sending…' : 'Submit Inquiry'}
      </button>
    </form>
  );
}
