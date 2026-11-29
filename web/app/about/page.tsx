import type { Metadata } from 'next';

import { LeadershipSection } from '@/components/about/leadership-section';
import { ValuesGrid } from '@/components/about/values-grid';
import { CtaBanner } from '@/components/home/cta-banner';
import { StatsStrip } from '@/components/home/stats-strip';
import { InteriorPageShell } from '@/components/layout/interior-page-shell';
import { MobileCtaBar } from '@/components/layout/mobile-cta-bar';
import { fetchPortfolios } from '@/lib/fetch-listings';
import { buildPortfolioStats } from '@/lib/portfolio-stats';

export const metadata: Metadata = {
  title: 'About',
  description:
    'KBR Real Estate Group is a family-run, privately held real estate firm founded in 2018 in Metuchen, NJ, that owns and directly manages commercial and residential property.',
  alternates: { canonical: '/about' },
};

export const dynamic = 'force-dynamic';

const OUR_STORY =
  'KBR Real Estate Group was founded in 2018 in Metuchen, New Jersey, starting with a small residential portfolio managed directly by hand, not through a property management company. That early work, renovating and operating properties ourselves, is still how we invest today: we hold for cash flow and appreciation, not a quick exit. Growth has come from reinvesting operating profit back into the portfolio rather than raising outside capital, which has kept the firm selective about what it acquires. We have since expanded into commercial retail and pad-site development across Northwest Arkansas, Oklahoma, and New Jersey, but the underlying approach is unchanged: we operate what we own.';

export default async function AboutPage() {
  let stats: ReturnType<typeof buildPortfolioStats> = [];

  try {
    const portfolios = await fetchPortfolios();
    stats = buildPortfolioStats(portfolios);
  } catch (error) {
    console.error('About page portfolio fetch failed:', error);
  }

  return (
    <InteriorPageShell>
      <section className="mx-auto max-w-7xl px-4 pt-16 pb-24 sm:px-6 md:pt-24 lg:px-8">
        <div className="divider-gold" />
        <p className="heading-overline mt-6">About</p>
        <h1 className="heading-display mt-3">KBR Real Estate Group</h1>

        <article className="mt-16 md:mt-20 lg:max-w-4xl">
          <p className="heading-overline">Our Story</p>
          <h2 className="mt-3 font-serif text-2xl font-medium tracking-tight text-brand-blue-dark md:text-3xl">
            Built on Integrity
          </h2>
          <p className="mt-6 text-base leading-relaxed text-brand-dark/80 md:text-lg md:leading-8">
            {OUR_STORY}
          </p>
        </article>

        <ValuesGrid />
      </section>

      <LeadershipSection />

      <StatsStrip stats={stats} />

      <CtaBanner
        overline="Investment Strategy"
        heading="How we acquire, operate, and hold"
        body="Our owner-operator approach, investment lifecycle, and acquisition criteria."
        ctaLabel="Our Strategy"
        ctaHref="/strategy"
      />

      <MobileCtaBar href="/contact#contact-form" label="Get in Touch" />
    </InteriorPageShell>
  );
}
