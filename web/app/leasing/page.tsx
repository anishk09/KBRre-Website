import type { Metadata } from 'next';
import Link from 'next/link';

import { CtaBanner } from '@/components/home/cta-banner';
import { PageHeader } from '@/components/layout/page-header';
import Image from '@/components/ui/safe-image';
import { buildInquiryUrl } from '@/lib/contact-url';
import { fetchPortfolios } from '@/lib/fetch-listings';
import { sectorFor } from '@/lib/sectors';
import type { Property } from '@/types/property';

export const metadata: Metadata = {
  title: 'Leasing',
  description:
    'Retail, office, and pad-site leasing opportunities across the KBR Real Estate Group portfolio, including Shawnee Mall on I-40 in Shawnee, Oklahoma.',
  alternates: { canonical: '/leasing' },
};

export const dynamic = 'force-dynamic';

const LEASING_INQUIRY_URL = buildInquiryUrl({ type: 'Leasing space' });

/**
 * Shawnee Mall leasing is marketed by Price Edwards & Company. Facts below are from
 * the broker's public listing (priceedwards.com, Nov 2026). Suite availability and
 * rates change often, so we link to the live listing rather than repeating them.
 */
const SHAWNEE = {
  id: 'kbr-001',
  facts: [
    { label: 'Retail Area', value: '219,307 SF' },
    { label: 'Built', value: '1989' },
    { label: 'Location', value: 'I-40 & N Kickapoo Ave' },
    { label: 'Anchors', value: "Kohl's · Ross · Ashley" },
  ],
  opportunities: [
    'Inline retail suites in the main corridor',
    'Large-format experiential retail space (entertainment, fitness, recreation)',
    'Pad sites for ground lease or build-to-suit along I-40',
  ],
  broker: {
    name: 'George Williams, CCIM',
    firm: 'Price Edwards & Company',
    phone: '405.239.1270',
    listingUrl: 'https://priceedwards.com/shawnee-property/retail/lease/shawnee-mall',
  },
};

function isLeasableCommercial(property: Property): boolean {
  const sector = sectorFor(property)?.slug;
  return property.id !== SHAWNEE.id && sector !== 'land' && sector !== 'residential';
}

export default async function LeasingPage() {
  let shawnee: Property | undefined;
  let others: Property[] = [];
  try {
    const portfolios = await fetchPortfolios();
    shawnee = portfolios.commercial.find((property) => property.id === SHAWNEE.id);
    others = portfolios.commercial.filter(isLeasableCommercial);
  } catch (error) {
    console.error('Leasing page: unable to load portfolio', error);
  }

  return (
    <div className="w-full">
      <PageHeader
        overline="Leasing"
        title="Find the right space for your business."
        lead="We welcome national, regional, and local businesses looking for locations that support long-term growth. Because we own and manage our properties directly, you deal with decision-makers from the first conversation."
      >
        <Link href={LEASING_INQUIRY_URL} className="btn-primary">
          Leasing Inquiry
        </Link>
      </PageHeader>

      {/* Featured: Shawnee Mall */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="relative aspect-[4/3] overflow-hidden bg-brand-dark lg:col-span-7 lg:aspect-auto lg:min-h-[520px]">
            <Image
              src={shawnee?.imageUrl || '/images/brand-placeholder.svg'}
              alt="Shawnee Mall, Shawnee, Oklahoma"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
              unoptimized
            />
          </div>

          <div className="flex flex-col lg:col-span-5">
            <p className="heading-overline">Featured Leasing Opportunity</p>
            <h2 className="heading-display mt-3 text-3xl md:text-4xl">Shawnee Mall</h2>
            <p className="mt-2 text-brand-dark/60">4901 N Kickapoo Ave, Shawnee, OK 74804</p>

            <dl className="mt-8 grid grid-cols-2 gap-px border border-brand-dark/10 bg-brand-dark/10">
              {SHAWNEE.facts.map((fact) => (
                <div key={fact.label} className="bg-white p-4">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-gold-ink">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 font-medium text-brand-blue-dark">{fact.value}</dd>
                </div>
              ))}
            </dl>

            <h3 className="mt-8 text-sm font-semibold uppercase tracking-luxury text-brand-blue-dark">
              Available Opportunities
            </h3>
            <ul className="mt-3 space-y-2 text-brand-dark/75">
              {SHAWNEE.opportunities.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 h-px w-4 shrink-0 bg-brand-gold" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t border-brand-dark/10 pt-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-gold-ink">
                Leasing Agent
              </p>
              <p className="mt-2 font-medium text-brand-blue-dark">{SHAWNEE.broker.name}</p>
              <p className="text-brand-dark/70">
                {SHAWNEE.broker.firm} ·{' '}
                <a href={`tel:+1${SHAWNEE.broker.phone.replace(/\D/g, '')}`} className="tabular-nums">
                  {SHAWNEE.broker.phone}
                </a>
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={SHAWNEE.broker.listingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Current Availability ↗
              </a>
              <Link href={`/properties/${SHAWNEE.id}`} className="btn-outline-dark">
                Property Details
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Across the portfolio */}
      {others.length > 0 && (
        <section className="bg-brand-alabaster py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <div className="divider-gold" />
                <p className="heading-overline mt-6">Across the Portfolio</p>
                <h2 className="heading-display mt-3 text-3xl md:text-4xl">Commercial properties</h2>
                <p className="mt-4 text-brand-dark/70">
                  Availability across our retail, office, hospitality, and industrial holdings
                  changes throughout the year. Tell us what you need and we will match you to
                  the right space.
                </p>
              </div>
              <Link href={LEASING_INQUIRY_URL} className="btn-outline-dark shrink-0">
                Ask About Availability
              </Link>
            </div>

            <ul className="mt-12 grid gap-px border border-brand-dark/10 bg-brand-dark/10 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((property) => (
                <li key={property.id} className="bg-white">
                  <Link
                    href={`/properties/${property.id}`}
                    className="group flex h-full flex-col justify-between gap-6 p-6 transition-colors duration-300 hover:bg-brand-alabaster"
                  >
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-gold-ink">
                        {property.type}
                      </p>
                      <p className="mt-2 font-serif text-xl text-brand-blue-dark">{property.title}</p>
                    </div>
                    <p className="flex items-center justify-between text-sm text-brand-dark/60">
                      {[property.city, property.state].filter(Boolean).join(', ')}
                      <span
                        aria-hidden="true"
                        className="text-brand-dark/40 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-brand-gold-ink"
                      >
                        →
                      </span>
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBanner
        overline="Leasing Inquiries"
        heading="Looking for space in our markets?"
        body="Share your requirements and our team will follow up directly."
        ctaLabel="Start a Leasing Inquiry"
        ctaHref={LEASING_INQUIRY_URL}
      />
    </div>
  );
}
