import Image from '@/components/ui/safe-image';
import Link from 'next/link';

import type { Property } from '@/types/property';

function formatSpecLine(property: Property): string {
  return [property.type, property.sqFt > 0 ? `${property.sqFt.toLocaleString()} SF` : null]
    .filter(Boolean)
    .join(' · ');
}

export function CollectionSection({ properties }: { properties: Property[] }) {
  const flagships = properties.filter((property) => property.imageUrl?.trim()).slice(0, 6);

  if (flagships.length === 0) {
    return null;
  }

  return (
    <section className="hidden bg-white py-24 md:block lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="divider-gold" />
          <p className="heading-overline mt-6">03 / The Collection</p>
          <h2 className="heading-display mt-3">Flagship Holdings</h2>
        </div>

        <div className="mt-14 grid gap-x-8 gap-y-16 lg:grid-cols-2">
          {flagships.map((property, index) => (
            <Link
              key={property.id}
              href={`/properties/${property.id}`}
              className={`group block ${index % 2 === 1 ? 'lg:mt-24' : ''}`}
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-brand-dark">
                <Image
                  src={property.imageUrl}
                  alt={property.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover saturate-[0.75] transition-[transform,filter] duration-300 ease-out-strong group-hover:scale-[1.03] group-hover:saturate-100 group-focus-visible:saturate-100"
                  unoptimized
                />
                <div className="image-scrim" />

                <p className="absolute left-6 top-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/80">
                  {String(index + 1).padStart(2, '0')}
                </p>

                <div className="absolute inset-x-0 bottom-0 p-6 transition-[transform,opacity] duration-300 ease-out-strong group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 [@media(hover:hover)_and_(pointer:fine)]:translate-y-2 [@media(hover:hover)_and_(pointer:fine)]:opacity-0">
                  {formatSpecLine(property) && (
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-gold">
                      {formatSpecLine(property)}
                    </p>
                  )}
                  <p className="mt-2 text-xs font-semibold uppercase tracking-[0.22em] text-white">
                    Explore Asset →
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <h3 className="font-serif text-xl font-medium tracking-tight text-brand-blue-dark">
                  {property.title}
                </h3>
                <p className="mt-1 text-xs uppercase tracking-wider text-brand-dark/50">
                  {[property.city, property.state].filter(Boolean).join(', ')}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-16">
          <Link href="/properties" className="btn-outline-dark">
            View Full Portfolio
          </Link>
        </div>
      </div>
    </section>
  );
}
