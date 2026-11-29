import type { Metadata } from 'next';
import Link from 'next/link';

import { CtaBanner } from '@/components/home/cta-banner';
import { PageHeader } from '@/components/layout/page-header';
import {
  ACQUISITION_CRITERIA,
  LIFECYCLE,
  OWNER_OPERATOR_PRINCIPLES,
  STRATEGY_INTRO,
} from '@/data/strategy';
import { buildInquiryUrl } from '@/lib/contact-url';

export const metadata: Metadata = {
  title: 'Investment Strategy',
  description:
    'How KBR Real Estate Group identifies, acquires, and operates real estate: an owner-operator approach funded by reinvested capital and built for the long term.',
  alternates: { canonical: '/strategy' },
};

const SUBMIT_OPPORTUNITY_URL = buildInquiryUrl({ type: 'Acquisition opportunity' });

export default function StrategyPage() {
  return (
    <div className="w-full">
      <PageHeader
        overline={STRATEGY_INTRO.overline}
        title={STRATEGY_INTRO.title}
        lead={STRATEGY_INTRO.lead}
      >
        <Link href={SUBMIT_OPPORTUNITY_URL} className="btn-primary">
          Submit an Opportunity
        </Link>
        <Link href="/properties" className="btn-outline-dark">
          View the Portfolio
        </Link>
      </PageHeader>

      {/* Principles */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-px bg-brand-dark/10 sm:grid-cols-3">
          {OWNER_OPERATOR_PRINCIPLES.map((principle, index) => (
            <div key={principle.title} className="bg-white px-4 py-12 sm:px-8 lg:px-10 lg:py-16">
              <p className="font-serif text-sm text-brand-gold-ink">{String(index + 1).padStart(2, '0')}</p>
              <h2 className="mt-4 font-serif text-2xl font-medium text-brand-blue-dark">{principle.title}</h2>
              <p className="mt-4 leading-relaxed text-brand-dark/70">{principle.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Investment lifecycle */}
      <section className="section-dark py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="divider-gold" />
            <p className="heading-overline mt-6">Investment Lifecycle</p>
            <h2 className="mt-3 font-serif text-3xl font-medium md:text-4xl">From sourcing to stewardship</h2>
          </div>

          <ol className="mt-14 grid gap-px bg-white/10 md:grid-cols-5">
            {LIFECYCLE.map((stage) => (
              <li key={stage.number} className="flex flex-col bg-brand-dark p-6 lg:p-8">
                <span className="font-serif text-4xl text-brand-gold">{stage.number}</span>
                <h3 className="mt-6 text-lg font-semibold uppercase tracking-luxury text-white">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-white/80">{stage.summary}</p>
                <p className="mt-4 text-sm leading-relaxed text-white/60">{stage.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Acquisition criteria */}
      <section className="bg-brand-alabaster py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-4">
            <div className="divider-gold" />
            <p className="heading-overline mt-6">Acquisition Criteria</p>
            <h2 className="heading-display mt-3 text-3xl md:text-4xl">What we look for</h2>
            <p className="mt-6 leading-relaxed text-brand-dark/70">
              We review opportunities across asset classes, with a preference for markets where we
              already operate: Northwest Arkansas, Oklahoma, and New Jersey. Brokers and owners are
              welcome to submit properties for consideration.
            </p>
            <Link href={SUBMIT_OPPORTUNITY_URL} className="btn-primary mt-8">
              Submit an Opportunity
            </Link>
          </div>

          <dl className="border-t border-brand-dark/15 lg:col-span-8">
            {ACQUISITION_CRITERIA.map((row) => (
              <div
                key={row.assetClass}
                className="grid gap-2 border-b border-brand-dark/15 py-6 sm:grid-cols-3 sm:gap-8"
              >
                <dt className="text-sm font-semibold uppercase tracking-luxury text-brand-blue-dark">
                  {row.assetClass}
                </dt>
                <dd className="text-brand-dark/75 sm:col-span-2">{row.focus}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaBanner
        overline="Work With Us"
        heading="Have a property or partnership in mind?"
        body="We respond to every serious inquiry from owners, brokers, and development partners."
        ctaLabel="Contact Our Team"
        ctaHref="/contact#contact-form"
      />
    </div>
  );
}
