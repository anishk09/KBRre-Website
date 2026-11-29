import type { Metadata } from 'next';
import Image from '@/components/ui/safe-image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { MobileCtaBar } from '@/components/layout/mobile-cta-bar';
import { buildPropertyInquiryUrl } from '@/lib/contact-url';
import { fetchListingById, fetchListings } from '@/lib/fetch-listings';
import { sectorFor } from '@/lib/sectors';
import type { Property } from '@/types/property';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const property = await fetchListingById(id);
  if (!property) return { title: 'Property Not Found' };

  const place = [property.city, property.state].filter(Boolean).join(', ');
  const description =
    property.description ||
    `${property.type ? `${property.type} ` : ''}${place ? `in ${place} ` : ''}owned and managed by KBR Real Estate Group.`.trim();

  return {
    title: place ? `${property.title}, ${place}` : property.title,
    description,
    alternates: { canonical: `/properties/${property.id}` },
    openGraph: {
      title: property.title,
      description,
      ...(property.imageUrl ? { images: [{ url: property.imageUrl }] } : {}),
    },
  };
}

const MARKET_NAMES: Record<string, string> = {
  AR: 'Northwest Arkansas',
  OK: 'Oklahoma',
  NJ: 'New Jersey',
  TX: 'Texas',
  AZ: 'Arizona',
  FL: 'Florida',
  INDIA: 'India',
};

function marketName(property: Property): string {
  const state = property.state?.trim().toUpperCase() ?? '';
  return MARKET_NAMES[state] ?? property.state ?? '';
}

type Fact = { label: string; value: string };

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const listings = await fetchListings();
  const property = listings.find((listing) => listing.id === id);

  if (!property) notFound();

  const address = [property.street, property.city, property.state, property.zip]
    .filter(Boolean)
    .join(', ');
  const sector = sectorFor(property);
  const inquiryUrl = buildPropertyInquiryUrl(property);

  const facts: Fact[] = [
    property.type ? { label: 'Asset Class', value: property.type } : null,
    sector ? { label: 'Sector', value: sector.name } : null,
    marketName(property) ? { label: 'Market', value: marketName(property) } : null,
    property.sqFt > 0 ? { label: 'Building Size', value: `${property.sqFt.toLocaleString()} SF` } : null,
    property.acres ? { label: 'Land Area', value: `${property.acres} AC` } : null,
    property.yearBuilt ? { label: 'Year Built', value: property.yearBuilt } : null,
    property.beds > 0 ? { label: 'Bedrooms', value: String(property.beds) } : null,
    property.baths > 0 ? { label: 'Bathrooms', value: String(property.baths) } : null,
    property.status ? { label: 'Status', value: property.status } : null,
    { label: 'Ownership', value: 'Owned & Managed by KBR' },
  ].filter((fact): fact is Fact => fact !== null);

  const related = sector
    ? listings
        .filter((listing) => listing.id !== property.id && sectorFor(listing)?.slug === sector.slug)
        .slice(0, 3)
    : [];

  const mapQuery = encodeURIComponent(address || property.title);

  return (
    <div className="relative w-full max-w-full overflow-x-hidden pb-20 md:pb-0">
      {/* Hero image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-dark sm:aspect-[16/9] lg:aspect-[21/9]">
        <div className="absolute inset-0 animate-pulse bg-brand-dark-light" aria-hidden="true" />
        <Image
          src={property.imageUrl || '/images/brand-placeholder.svg'}
          alt={property.title}
          fill
          className="object-cover"
          sizes="100vw"
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 md:pb-12 lg:px-8">
            <Link
              href="/properties"
              className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70 hover:text-brand-gold"
            >
              ← Portfolio
            </Link>
            <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-gold">
              {property.type}
            </p>
            <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight text-white md:text-6xl">
              {property.title}
            </h1>
            {address && <p className="mt-3 text-white/80">{address}</p>}
          </div>
        </div>
      </div>

      {/* Overview + facts */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="lg:col-span-7">
            <p className="heading-overline">Overview</p>
            <p className="mt-4 font-serif text-2xl leading-snug text-brand-blue-dark md:text-3xl">
              {property.description ||
                `${property.type || 'A property'} in ${marketName(property) || 'our portfolio'}, owned and directly managed by KBR Real Estate Group.`}
            </p>
            {sector && !property.description && (
              <p className="mt-6 max-w-xl leading-relaxed text-brand-dark/70">{sector.description}</p>
            )}
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href={inquiryUrl} className="btn-primary">
                Ask About This Property
              </Link>
              {sector && (
                <Link href={`/properties?sector=${sector.slug}`} className="btn-outline-dark">
                  More {sector.name}
                </Link>
              )}
            </div>
          </div>

          <aside className="lg:col-span-5">
            <dl className="border-t border-brand-dark/15">
              {facts.map((fact) => (
                <div key={fact.label} className="flex items-baseline justify-between gap-6 border-b border-brand-dark/15 py-4">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-gold-ink">
                    {fact.label}
                  </dt>
                  <dd className="text-right font-medium text-brand-blue-dark">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      {/* Location */}
      {address && (
        <section className="border-t border-brand-dark/10 bg-brand-alabaster py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="heading-overline">Location</p>
                <h2 className="heading-display mt-3 text-3xl">{address}</h2>
              </div>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold uppercase tracking-luxury text-brand-blue-dark hover:text-brand-gold-ink"
              >
                Open in Google Maps ↗
              </a>
            </div>
            <div className="mt-10 aspect-[16/9] w-full overflow-hidden border border-brand-dark/10 bg-brand-dark/5 md:aspect-[21/8]">
              <iframe
                title={`Map of ${property.title}`}
                src={`https://maps.google.com/maps?q=${mapQuery}&z=14&output=embed`}
                className="h-full w-full grayscale transition-[filter] duration-700 hover:grayscale-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      )}

      {/* Related */}
      {related.length > 0 && sector && (
        <section className="bg-white py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="heading-overline">{sector.name}</p>
            <h2 className="heading-display mt-3 text-3xl">Related holdings</h2>
            <ul className="mt-10 grid gap-px border border-brand-dark/10 bg-brand-dark/10 md:grid-cols-3">
              {related.map((listing) => (
                <li key={listing.id} className="bg-white">
                  <Link href={`/properties/${listing.id}`} className="group block">
                    <div className="relative aspect-[4/3] overflow-hidden bg-brand-dark">
                      <Image
                        src={listing.imageUrl || '/images/brand-placeholder.svg'}
                        alt={listing.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        unoptimized
                      />
                    </div>
                    <div className="p-6">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-gold-ink">
                        {listing.type}
                      </p>
                      <p className="mt-2 font-serif text-xl text-brand-blue-dark">{listing.title}</p>
                      <p className="mt-1 text-sm text-brand-dark/60">
                        {[listing.city, listing.state].filter(Boolean).join(', ')}
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <MobileCtaBar href={inquiryUrl} label="Ask About This Property" />
    </div>
  );
}
