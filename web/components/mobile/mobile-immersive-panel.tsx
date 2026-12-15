import Image from '@/components/ui/safe-image';
import Link from 'next/link';

import { buildPropertyInquiryUrl } from '@/lib/contact-url';
import { PropertyImageFallback } from '@/components/properties/property-image-fallback';
import type { Property } from '@/types/property';

export type ImmersiveMetric = {
  label: string;
  value: string;
};

type MobileImmersivePanelProps = {
  imageUrl: string;
  imageAlt: string;
  overline?: string;
  title: string;
  description?: string;
  metrics?: ImmersiveMetric[];
  href?: string;
  inquiryProperty?: Property | null;
  priority?: boolean;
};

export function formatPropertyLocation(
  property: Property,
  locationFields: 'city-state' | 'full-address' = 'city-state',
): string {
  if (locationFields === 'full-address') {
    return [property.street, property.city, property.state].filter(Boolean).join(', ');
  }
  return [property.city, property.state].filter(Boolean).join(', ');
}

export function buildPropertyMetrics(property: Property): ImmersiveMetric[] {
  const metrics: ImmersiveMetric[] = [];

  if ((property.sqFt ?? 0) > 0) {
    metrics.push({ label: 'Sq Ft', value: property.sqFt.toLocaleString() });
  }
  if (property.type?.trim()) {
    metrics.push({ label: 'Class', value: property.type.trim() });
  }

  return metrics;
}

export function MobileImmersivePanel({
  imageUrl,
  imageAlt,
  overline,
  title,
  description,
  metrics = [],
  href,
  inquiryProperty,
  priority = false,
}: MobileImmersivePanelProps) {
  const inquiryHref = inquiryProperty ? buildPropertyInquiryUrl(inquiryProperty) : undefined;

  return (
    <section className="relative h-[100dvh] w-full max-w-full shrink-0 snap-start snap-always overflow-hidden">
      {imageUrl?.trim() ? (
        <>
          <div className="absolute inset-0 animate-pulse bg-brand-dark-light" aria-hidden="true" />
          <Image
            src={imageUrl.trim()}
            alt={imageAlt}
            fill
            priority={priority}
            sizes="100vw"
            className="absolute inset-0 z-0 h-full w-full object-cover object-center"
            unoptimized
          />
        </>
      ) : (
        <PropertyImageFallback type={overline} className="absolute inset-0 z-0" />
      )}

      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-brand-blue-dark/85 via-brand-blue-dark/45 to-black/80" />
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-black/55 via-transparent to-transparent"
        aria-hidden="true"
      />

      <div className="absolute bottom-24 left-6 right-6 z-10 min-w-0 max-w-full">
        {overline && (
          <p className="text-[11px] font-semibold uppercase tracking-widest text-brand-gold [text-shadow:0_1px_10px_rgba(0,0,0,0.45)]">
            {overline}
          </p>
        )}
        <h2 className="mt-2 max-w-full break-words font-serif text-3xl font-bold leading-[1.1] tracking-tight text-white [text-shadow:0_2px_16px_rgba(0,0,0,0.5)]">
          {title}
        </h2>

        {description && (
          <p className="mt-3 max-w-full text-sm leading-relaxed text-white/80 line-clamp-3 md:line-clamp-none">
            {description}
          </p>
        )}

        {metrics.length > 0 && (
          <dl className="mt-5 flex min-w-0 max-w-full flex-wrap gap-2">
            {metrics.map(({ label, value }) => (
              <div
                key={label}
                className="min-w-0 max-w-full border border-white/20 bg-white/10 px-3 py-1.5 backdrop-blur-sm"
              >
                <dt className="text-[11px] font-semibold uppercase tracking-widest text-brand-gold">
                  {label}
                </dt>
                <dd className="mt-0.5 max-w-full truncate font-sans text-sm font-semibold tabular-nums text-white">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-6 flex flex-col gap-2">
          {href && (
            <Link href={href} className="btn-ghost-light w-full">
              View Asset
            </Link>
          )}
          {inquiryHref && (
            <Link href={inquiryHref} className="btn-gold w-full">
              Request Details
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

type MobileSectionIntroPanelProps = {
  overline: string;
  title: string;
  count?: number;
  description?: string;
  /** A representative portfolio photo (e.g. the section's first/featured
   * listing) to use as a backdrop instead of the plain texture. Optional:
   * omit for a sub-divider where no single photo represents the group. */
  imageUrl?: string;
};

export function MobileSectionIntroPanel({
  overline,
  title,
  count,
  description,
  imageUrl,
}: MobileSectionIntroPanelProps) {
  return (
    <section className="relative flex h-[100dvh] w-full max-w-full shrink-0 snap-start snap-always flex-col justify-end overflow-hidden bg-brand-blue-dark">
      {imageUrl?.trim() && (
        <Image
          src={imageUrl.trim()}
          alt=""
          fill
          sizes="100vw"
          className="absolute inset-0 z-0 h-full w-full object-cover object-center"
          unoptimized
        />
      )}
      <div className="blueprint-grid absolute inset-0 opacity-[0.14]" aria-hidden="true" />
      <div
        className={`absolute inset-0 bg-gradient-to-b from-brand-blue-dark ${imageUrl?.trim() ? 'via-brand-blue-dark/80' : 'via-brand-blue-dark/95'} to-black/90`}
      />
      <div className="relative z-10 w-full max-w-full px-6 pb-44">
        <div className="divider-gold" />
        <p className="mt-6 text-[11px] font-semibold uppercase tracking-widest text-brand-gold">
          {overline}
        </p>
        <h2 className="mt-3 max-w-full break-words font-serif text-4xl font-bold leading-tight tracking-tight text-white [text-shadow:0_2px_16px_rgba(0,0,0,0.5)]">
          {title}
        </h2>
        {description && (
          <p className="mt-4 max-w-full text-sm leading-relaxed text-white/80 line-clamp-3 md:line-clamp-none">
            {description}
          </p>
        )}
        {typeof count === 'number' && count > 0 && (
          <p className="mt-4 font-sans text-sm font-semibold uppercase tabular-nums tracking-widest text-white/60">
            {count} {count === 1 ? 'Asset' : 'Assets'}
          </p>
        )}
      </div>
    </section>
  );
}
