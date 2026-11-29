import type { Metadata } from 'next';

import { InquiryForm } from '@/components/contact/inquiry-form';
import { InteriorPageShell } from '@/components/layout/interior-page-shell';
import { MobileCtaBar } from '@/components/layout/mobile-cta-bar';
import { siteConfig } from '@/data/site-config';
import { toTelHref } from '@/lib/format-phone';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact KBR Real Estate Group in Metuchen, NJ about properties, leasing, acquisitions, and development partnerships.',
  alternates: { canonical: '/contact' },
};

type ContactPageProps = {
  searchParams?: {
    property?: string;
    propertyTitle?: string;
    status?: string;
    type?: string;
  };
};

export default function ContactPage({ searchParams }: ContactPageProps) {
  const propertyId = searchParams?.property;
  const propertyTitle = searchParams?.propertyTitle;

  const phoneHref = toTelHref(siteConfig.contact.phone);

  return (
    <InteriorPageShell>
      <section className="mx-auto max-w-7xl px-4 py-16 pb-32 sm:px-6 md:py-24 lg:px-8">
      <div className="divider-gold" />
      <p className="heading-overline mt-6">Contact</p>
      <h1 className="heading-display mt-3">Get in Touch</h1>
      <p className="mt-6 max-w-2xl text-brand-dark/80">
        We welcome inquiries from property owners, brokers, prospective tenants, and development partners. Send us a note below or call our office directly.
      </p>

      <div className="mt-12 grid gap-12 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-2">
          <div className="card-premium p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-luxury text-brand-gold-ink">
              Direct Contact
            </p>

            <div className="mt-6 flex gap-4">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth={1.5}
                stroke="currentColor"
                className="mt-0.5 h-5 w-5 shrink-0 text-brand-gold-ink"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 6.75c0 8.284 6.716 15 15 15h.75a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106a1.125 1.125 0 0 0-1.173.417l-.97 1.293a11.25 11.25 0 0 1-5.395-5.395l1.293-.97a1.125 1.125 0 0 0 .417-1.173L7.766 5.852a1.125 1.125 0 0 0-1.091-.852H5.25A2.25 2.25 0 0 0 3 7.25v-.5Z"
                />
              </svg>
              <div>
                <p className="text-xs font-semibold uppercase tracking-luxury text-brand-blue">
                  {siteConfig.contact.phoneLabel}
                </p>
                <p className="mt-1 tabular-nums">
                  <a href={toTelHref(siteConfig.contact.phone)}>
                    {siteConfig.contact.phone}
                  </a>
                </p>
              </div>
            </div>

            <div className="mt-5 flex gap-4">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth={1.5}
                stroke="currentColor"
                className="mt-0.5 h-5 w-5 shrink-0 text-brand-gold-ink"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                />
              </svg>
              <div>
                <p className="text-xs font-semibold uppercase tracking-luxury text-brand-blue">
                  Office
                </p>
                <p className="mt-1 text-brand-dark/80">{siteConfig.contact.address}</p>
              </div>
            </div>
          </div>
        </div>

        <div id="contact-form" className="scroll-mt-28 lg:col-span-3">
          <p className="text-xs font-semibold uppercase tracking-luxury text-brand-gold-ink">
            Inquiry Form
          </p>
          <h2 className="mt-3 font-serif text-2xl font-medium tracking-tight text-brand-blue-dark">
            {propertyTitle ? 'Ask About This Property' : 'Send an Inquiry'}
          </h2>
          {propertyTitle && (
            <p className="mt-3 text-sm text-brand-dark/70">
              Complete the form below and our team will follow up regarding{' '}
              <span className="font-medium text-brand-blue">{propertyTitle}</span>.
            </p>
          )}
          <div className="mt-8">
            <InquiryForm
              propertyId={propertyId}
              propertyTitle={propertyTitle}
              initialStatus={searchParams?.status}
              initialType={searchParams?.type}
            />
          </div>
        </div>
      </div>
      </section>

      <MobileCtaBar href={phoneHref} label={`Call ${siteConfig.contact.phone}`} />
    </InteriorPageShell>
  );
}
