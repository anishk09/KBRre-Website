import Link from 'next/link';

import { LIFECYCLE } from '@/data/strategy';

export function ApproachSection() {
  return (
    <section className="hidden border-t border-brand-dark/10 bg-white py-24 md:block lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="divider-gold" />
            <p className="heading-overline mt-6">04 / Our Approach</p>
            <h2 className="heading-display mt-3 text-4xl lg:text-5xl">
              Owner-operators, from acquisition to stewardship.
            </h2>
          </div>
          <Link href="/strategy" className="btn-outline-dark shrink-0">
            Investment Strategy
          </Link>
        </div>

        <ol className="mt-16 grid gap-10 border-t border-brand-dark/15 pt-10 md:grid-cols-5 md:gap-6">
          {LIFECYCLE.map((stage) => (
            <li key={stage.number}>
              <p className="font-serif text-3xl text-brand-gold-ink">{stage.number}</p>
              <h3 className="mt-4 text-sm font-semibold uppercase tracking-luxury text-brand-blue-dark">
                {stage.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-dark/65">{stage.summary}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
