import Image from '@/components/ui/safe-image';
import Link from 'next/link';

import { PropertyImageFallback } from '@/components/properties/property-image-fallback';
import { buildPropertyInquiryUrl } from '@/lib/contact-url';
import type { Property } from '@/types/property';

type PropertyCardProps = {
  property: Property;
  locationFields?: 'city-state' | 'full-address';
  index?: number;
  onQuickView?: (property: Property) => void;
};

function MetadataChip({ label, value }: { label: string; value: string }) {
  return (
    <span className="inline-flex items-center rounded-none border border-brand-blue/10 bg-brand-dark/[0.03] px-2.5 py-1 text-xs text-brand-dark/75">
      <span className="font-semibold uppercase tracking-wider text-brand-blue/70">{label}</span>
      <span className="ml-1.5 tabular-nums">{value}</span>
    </span>
  );
}

export function PropertyCard({
  property,
  locationFields = 'city-state',
  index,
  onQuickView,
}: PropertyCardProps) {
  if (!property?.id) {
    return null;
  }

  const title = property.title?.trim() || 'Untitled Property';
  const location =
    locationFields === 'full-address'
      ? [property.street, property.city, property.state].filter(Boolean).join(', ')
      : [property.city, property.state].filter(Boolean).join(', ');
  const inquiryUrl = buildPropertyInquiryUrl(property);
  const imageUrl = property.imageUrl?.trim() ?? '';
  const status = property.status?.trim() ?? '';

  const metadataChips = [
    (property.sqFt ?? 0) > 0
      ? { label: 'Sq Ft', value: (property.sqFt ?? 0).toLocaleString() }
      : null,
    (property.beds ?? 0) > 0 ? { label: 'Beds', value: String(property.beds) } : null,
    (property.baths ?? 0) > 0 ? { label: 'Baths', value: String(property.baths) } : null,
  ].filter((chip): chip is { label: string; value: string } => chip !== null);

  return (
    <article className="card-premium flex h-full flex-col overflow-hidden">
      <Link
        href={`/properties/${property.id}`}
        className="group block"
        aria-label={`View listing for ${title}`}
      >
        {imageUrl ? (
          <div className="relative aspect-[4/3] w-full overflow-hidden">
            <div className="absolute inset-0 animate-pulse bg-brand-dark-light" aria-hidden="true" />
            <Image
              src={imageUrl}
              alt={title}
              fill
              className="object-cover transition-transform duration-300 ease-out-strong group-hover:scale-[1.03]"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              unoptimized
            />
            <div
              className="image-scrim"
              aria-hidden="true"
            />
            {status && (
              <span className="absolute left-4 top-4 rounded-none bg-white/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-luxury text-brand-blue-dark backdrop-blur-sm">
                {status}
              </span>
            )}
          </div>
        ) : (
          <PropertyImageFallback type={property.type} className="aspect-[4/3]" />
        )}
      </Link>

      <div className="flex flex-1 flex-col p-6">
        {property.type && (
          <p className="text-[11px] font-semibold uppercase tracking-widest text-brand-gold-ink sm:text-xs sm:tracking-luxury">
            {typeof index === 'number' ? `${String(index + 1).padStart(2, '0')} / ` : ''}
            {property.type}
          </p>
        )}

        <h2 className="mt-2 font-serif text-xl font-medium leading-snug tracking-tight text-brand-blue-dark">
          <Link
            href={`/properties/${property.id}`}
            className="transition-colors duration-300 hover:text-brand-gold"
          >
            {title}
          </Link>
        </h2>

        {metadataChips.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {metadataChips.map((chip) => (
              <MetadataChip key={chip.label} label={chip.label} value={chip.value} />
            ))}
          </div>
        )}

        {location && (
          <p className="mt-3 text-sm leading-relaxed text-brand-dark/60">{location}</p>
        )}

        <div className="mt-auto flex flex-col gap-3 pt-6">
          <Link href={inquiryUrl} className="btn-primary w-full text-center">
            Request Details
          </Link>
          {onQuickView && (
            <button
              type="button"
              onClick={() => onQuickView(property)}
              className="text-center text-sm font-medium uppercase tracking-luxury text-brand-blue transition-colors duration-300 hover:text-brand-gold"
            >
              Quick View
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
