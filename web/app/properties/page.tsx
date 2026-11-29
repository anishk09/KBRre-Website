import type { Metadata } from 'next';

import { InteriorPageShell } from '@/components/layout/interior-page-shell';
import { MobileCtaBar } from '@/components/layout/mobile-cta-bar';
import { MobileAppRail } from '@/components/mobile/mobile-app-rail';
import {
  MobilePortfolioSnapRail,
  PropertyPortfolioGrid,
} from '@/components/properties/property-portfolio-grid';
import { PROPERTIES_PAGE_INTRO } from '@/data/hero-copy';
import { fetchPortfolios } from '@/lib/fetch-listings';
import type { PropertyPortfolios } from '@/types/property';

export const metadata: Metadata = {
  title: 'Properties',
  description:
    'The KBR Real Estate Group portfolio: retail centers, office, hospitality, land, self-storage, and residential holdings in Northwest Arkansas, Oklahoma, New Jersey, and beyond.',
  alternates: { canonical: '/properties' },
};

export const dynamic = 'force-dynamic';

const EMPTY_PORTFOLIOS: PropertyPortfolios = {
  commercial: [],
  residential: [],
  pipeline: [],
};

type PropertiesPageContentProps = {
  listings: PropertyPortfolios;
};

function PropertiesPageContent({ listings }: PropertiesPageContentProps) {
  return (
    <InteriorPageShell>
      {/* Mobile: full-viewport snap rail */}
      <MobileAppRail>
        <MobilePortfolioSnapRail listings={listings} />
      </MobileAppRail>

      {/* Desktop: unchanged layout */}
      <section className="mx-auto hidden max-w-7xl px-4 py-24 sm:px-6 lg:px-8 md:block">
        <div className="divider-gold" />
        <p className="heading-overline mt-6">Portfolio</p>
        <h1 className="heading-display mt-3">Properties</h1>
      <p className="mt-4 max-w-2xl text-brand-dark/70">{PROPERTIES_PAGE_INTRO}</p>
      <p className="mt-4 text-xs font-semibold uppercase tracking-luxury tabular-nums text-brand-gold-ink">
        {listings.commercial.length + listings.residential.length} Active Holdings
        {listings.pipeline.length > 0 && ` · ${listings.pipeline.length} In Pipeline`}
      </p>

        <PropertyPortfolioGrid listings={listings} />
      </section>

      <MobileCtaBar href="/contact#contact-form" label="Request Details" />
    </InteriorPageShell>
  );
}

export default async function PropertiesPage() {
  try {
    const portfolios = await fetchPortfolios();

    return <PropertiesPageContent listings={portfolios} />;
  } catch (error) {
    console.error('Server-side portfolio fetch failed:', error);

    return <PropertiesPageContent listings={EMPTY_PORTFOLIOS} />;
  }
}
