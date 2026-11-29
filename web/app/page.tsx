import { ApproachSection } from '@/components/home/approach-section';
import { CollectionSection } from '@/components/home/collection-section';
import { CtaBanner } from '@/components/home/cta-banner';
import HeroSlider, { MobileHeroSection } from '@/components/home/hero-slider';
import { MetricsStrip } from '@/components/home/metrics-strip';
import { MobileSectorsPanel, SectorsSection } from '@/components/home/sectors-section';
import { ThesisSection } from '@/components/home/thesis-section';
import { MobileAppRail } from '@/components/mobile/mobile-app-rail';
import {
  buildPropertyMetrics,
  formatPropertyLocation,
  MobileImmersivePanel,
  MobileSectionIntroPanel,
} from '@/components/mobile/mobile-immersive-panel';
import { fetchFeaturedListings, fetchListings, fetchPortfolios } from '@/lib/fetch-listings';
import { buildInquiryUrl } from '@/lib/contact-url';
import { buildPortfolioMetrics } from '@/lib/portfolio-stats';
import { summarizeSectors } from '@/lib/sectors';
import type { Property, PropertyPortfolios } from '@/types/property';

export const dynamic = 'force-dynamic';

/** The full, uncapped list lives on /properties — the home page only teases a subset. */
const HOME_PAGE_LISTING_CAP = 10;

const EMPTY_PORTFOLIOS: PropertyPortfolios = {
  commercial: [],
  residential: [],
  pipeline: [],
};

export default async function HomePage() {
  let commercialSlides: Property[] = [];
  let featuredListings: Property[] = [];
  let portfolios: PropertyPortfolios = EMPTY_PORTFOLIOS;

  try {
    portfolios = await fetchPortfolios();

    commercialSlides = portfolios?.commercial || [];
    if (commercialSlides.length === 0) {
      // Reuse the portfolios already fetched above instead of hitting Google Sheets again.
      const allListings = await fetchListings(portfolios);
      commercialSlides = allListings.filter(
        (p) => p.portfolio === 'commercial' || p.type.toLowerCase() !== 'residential',
      );
    }

    featuredListings = await fetchFeaturedListings(portfolios);
    if (featuredListings.length === 0) {
      // The sheet has no "featured" column yet: fall back to the highest-value
      // commercial holdings that have photography.
      featuredListings = portfolios.commercial.filter((property) => property.imageUrl?.trim()).slice(0, 4);
    }
  } catch (error) {
    console.error('Homepage portfolio fetch failed:', error);
    commercialSlides = [];
    featuredListings = [];
    portfolios = EMPTY_PORTFOLIOS;
  }

  // Home page teases a capped subset; the full, uncapped portfolio lives on /properties.
  commercialSlides = commercialSlides.slice(0, HOME_PAGE_LISTING_CAP);
  featuredListings = featuredListings.slice(0, HOME_PAGE_LISTING_CAP);

  const metrics = buildPortfolioMetrics(portfolios);
  const sectors = summarizeSectors(portfolios);

  return (
    <div className="relative flex w-full max-w-full flex-1 flex-col overflow-x-hidden">
      {/* Mobile: viewport-locking native app rail */}
      <MobileAppRail>
        <MobileHeroSection slides={commercialSlides} />
        <MobileSectorsPanel sectors={sectors} />
        {featuredListings.length > 0 && (
          <>
            <MobileSectionIntroPanel
              overline="The Collection"
              title="Flagship Holdings"
              count={featuredListings.length}
            />
            {featuredListings.map((property, index) => (
              <MobileImmersivePanel
                key={property.id}
                imageUrl={property.imageUrl ?? ''}
                imageAlt={property.title}
                overline={property.type || 'Asset'}
                title={property.title}
                description={formatPropertyLocation(property, 'city-state') || undefined}
                metrics={buildPropertyMetrics(property)}
                href={`/properties/${property.id}`}
                inquiryProperty={property}
                priority={index === 0}
              />
            ))}
          </>
        )}
      </MobileAppRail>

      {/* Desktop: unchanged editorial layout */}
      <div className="hidden md:flex md:flex-1 md:flex-col">
        <HeroSlider slides={commercialSlides} />

        <ThesisSection />
        <MetricsStrip metrics={metrics} />
        <SectorsSection sectors={sectors} />
        <CollectionSection properties={featuredListings} />
        <ApproachSection />
        <CtaBanner
          overline="Opportunities"
          heading="Bring us your next opportunity."
          body="We work with owners, brokers, and development partners on acquisitions, leasing, and ground-up projects."
          ctaLabel="Submit an Opportunity"
          ctaHref={buildInquiryUrl({ type: 'Acquisition opportunity' })}
        />
      </div>
    </div>
  );
}
