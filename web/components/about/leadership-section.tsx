import Image from 'next/image';

import { LEADERSHIP } from '@/data/leadership';

export function LeadershipSection() {
  if (LEADERSHIP.length === 0) return null;

  return (
    <section className="border-t border-brand-dark/10 bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="divider-gold" />
        <p className="heading-overline mt-6">Leadership</p>
        <h2 className="heading-display mt-3 text-3xl md:text-4xl">The people behind the portfolio</h2>

        <ul className="mt-14 grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {LEADERSHIP.map((leader) => (
            <li key={leader.name}>
              {leader.photo && (
                <div className="relative aspect-[4/5] overflow-hidden bg-brand-dark">
                  <Image
                    src={leader.photo}
                    alt={`Portrait of ${leader.name}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover grayscale"
                  />
                </div>
              )}
              <p className="mt-6 font-serif text-2xl text-brand-blue-dark">{leader.name}</p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-gold-ink">
                {leader.title}
              </p>
              <p className="mt-4 leading-relaxed text-brand-dark/70">{leader.bio}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
