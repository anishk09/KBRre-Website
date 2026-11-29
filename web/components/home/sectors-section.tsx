import Link from 'next/link';

import type { SectorSummary } from '@/lib/sectors';

function countLine(sector: SectorSummary): string {
  const parts = [];
  if (sector.holdings > 0) parts.push(`${sector.holdings} ${sector.holdings === 1 ? 'Holding' : 'Holdings'}`);
  if (sector.pipeline > 0) parts.push(`${sector.pipeline} In Development`);
  return parts.join(' · ');
}

export function SectorsSection({ sectors }: { sectors: SectorSummary[] }) {
  const visible = sectors.filter((sector) => sector.holdings + sector.pipeline > 0);
  if (visible.length === 0) return null;

  return (
    <section className="hidden bg-brand-alabaster py-24 md:block lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="divider-gold" />
            <p className="heading-overline mt-6">02 / Our Platform</p>
            <h2 className="heading-display mt-3 text-4xl lg:text-5xl">
              Diversified by sector. Unified by discipline.
            </h2>
          </div>
          <p className="self-end text-lg leading-relaxed text-brand-dark/70 lg:col-span-6 lg:col-start-7">
            From regional retail to ground-up residential, every holding is acquired with the same
            underwriting discipline and managed by the same hands-on team.
          </p>
        </div>

        <ul className="mt-16 grid gap-px border border-brand-dark/10 bg-brand-dark/10 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((sector, index) => (
            <li key={sector.slug} className="bg-brand-alabaster">
              <Link
                href={`/properties?sector=${sector.slug}`}
                className="group flex h-full min-h-[260px] flex-col justify-between p-8 transition-colors duration-500 hover:bg-brand-dark lg:p-10"
              >
                <div>
                  <p className="font-serif text-sm text-brand-gold-ink transition-colors duration-500 group-hover:text-brand-gold">
                    {String(index + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-6 font-serif text-2xl font-medium text-brand-blue-dark transition-colors duration-500 group-hover:text-white">
                    {sector.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-brand-dark/65 transition-colors duration-500 group-hover:text-white/70">
                    {sector.description}
                  </p>
                </div>
                <p className="mt-8 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-dark/50 transition-colors duration-500 group-hover:text-brand-gold">
                  {countLine(sector)}
                  <span aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1">
                    →
                  </span>
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Full-viewport snap panel version for the mobile home rail. */
export function MobileSectorsPanel({ sectors }: { sectors: SectorSummary[] }) {
  const visible = sectors.filter((sector) => sector.holdings + sector.pipeline > 0);
  if (visible.length === 0) return null;

  return (
    <section className="relative flex h-[100dvh] w-full max-w-full shrink-0 snap-start snap-always flex-col justify-center overflow-hidden bg-brand-alabaster px-6 pb-24 pt-20">
      <div className="divider-gold" />
      <p className="heading-overline mt-5">Our Platform</p>
      <h2 className="mt-2 font-serif text-3xl font-medium leading-tight text-brand-blue-dark">
        Diversified by sector.
      </h2>
      <ul className="mt-6 divide-y divide-brand-dark/10 border-y border-brand-dark/10">
        {visible.map((sector) => (
          <li key={sector.slug}>
            <Link
              href={`/properties?sector=${sector.slug}`}
              className="flex items-center justify-between gap-4 py-3.5"
            >
              <span className="font-serif text-lg text-brand-blue-dark">{sector.name}</span>
              <span className="shrink-0 text-xs font-semibold tabular-nums text-brand-gold-ink">
                {sector.holdings + sector.pipeline}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <Link href="/strategy" className="btn-primary mt-8 w-full">
        Our Strategy
      </Link>
    </section>
  );
}
