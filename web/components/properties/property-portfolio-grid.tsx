'use client';

import Image from '@/components/ui/safe-image';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';

import {
  buildPropertyMetrics,
  formatPropertyLocation,
  MobileImmersivePanel,
  MobileSectionIntroPanel,
} from '@/components/mobile/mobile-immersive-panel';
import {
  CatalogFilters,
  CATALOG_FILTER_ALL,
} from '@/components/properties/catalog-filters';
import { DealRoomDrawer } from '@/components/properties/deal-room-drawer';
import { PropertyCard } from '@/components/properties/property-card';
import { PropertyImageFallback } from '@/components/properties/property-image-fallback';
import { PROPERTIES_PAGE_INTRO } from '@/data/hero-copy';
import { SECTORS, sectorFor, type SectorSlug } from '@/lib/sectors';
import type { Property, PropertyPortfolios } from '@/types/property';

/** Full market name for a state actually present in the data; falls back to the raw code. */
const MARKET_LABELS: Record<string, string> = {
  AR: 'Northwest Arkansas',
  ARKANSAS: 'Northwest Arkansas',
  OK: 'Oklahoma',
  OKLAHOMA: 'Oklahoma',
  NJ: 'New Jersey',
  'NEW JERSEY': 'New Jersey',
};

function marketLabel(property: Property): string | null {
  const state = property.state?.trim().toUpperCase();
  if (!state) return null;
  return MARKET_LABELS[state] ?? state;
}

function scrollToPipelineAnchor() {
  if (typeof window === 'undefined' || window.location.hash !== '#pipeline') {
    return;
  }

  const isDesktop = window.matchMedia('(min-width: 768px)').matches;
  const target = isDesktop
    ? document.getElementById('pipeline')
    : document.querySelector('[data-pipeline-anchor]');

  target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function usePipelineHashScroll() {
  useEffect(() => {
    scrollToPipelineAnchor();
    window.addEventListener('hashchange', scrollToPipelineAnchor);
    return () => window.removeEventListener('hashchange', scrollToPipelineAnchor);
  }, []);
}

type PortfolioData = PropertyPortfolios | Property[] | null | undefined;

type PropertyPortfolioGridProps = {
  listings?: PortfolioData;
  properties?: PortfolioData;
};

function sortByPropertyValue(properties: Property[]): Property[] {
  return [...properties].sort((a, b) => {
    const priceA = a.price || 0;
    const priceB = b.price || 0;

    if (priceA === 0) return 1;
    if (priceB === 0) return -1;

    return priceB - priceA;
  });
}

function resolvePortfolioLists(data: PortfolioData): PropertyPortfolios {
  if (Array.isArray(data)) {
    const flatList = data.filter((item): item is Property => Boolean(item?.id));

    return {
      commercial: flatList.filter((item) => item.portfolio === 'commercial'),
      residential: flatList.filter((item) => item.portfolio === 'residential'),
      pipeline: flatList.filter((item) => item.portfolio === 'pipeline'),
    };
  }

  if (data && typeof data === 'object') {
    return {
      commercial: Array.isArray(data.commercial) ? data.commercial : [],
      residential: Array.isArray(data.residential) ? data.residential : [],
      pipeline: Array.isArray(data.pipeline) ? data.pipeline : [],
    };
  }

  return { commercial: [], residential: [], pipeline: [] };
}

function MobilePropertySnapPanels({
  title,
  overline,
  properties,
}: {
  title: string;
  overline: string;
  properties: Property[];
}) {
  const sorted = sortByPropertyValue(properties);

  if (sorted.length === 0) {
    return null;
  }

  return (
    <>
      <MobileSectionIntroPanel overline={overline} title={title} count={sorted.length} />
      {sorted.map((property, index) => (
        <MobileImmersivePanel
          key={property.id}
          imageUrl={property.imageUrl ?? ''}
          imageAlt={property.title}
          overline={property.type || 'Asset'}
          title={property.title}
          description={formatPropertyLocation(property, 'full-address') || undefined}
          metrics={buildPropertyMetrics(property)}
          href={`/properties/${property.id}`}
          inquiryProperty={property}
          priority={index === 0}
        />
      ))}
    </>
  );
}

export function MobilePortfolioSnapRail({ listings, properties }: PropertyPortfolioGridProps) {
  usePipelineHashScroll();
  const data = listings ?? properties;
  const { commercial, residential, pipeline } = resolvePortfolioLists(data);
  const pipelineList = Array.isArray(pipeline) ? pipeline : [];
  const hasAnyListings =
    commercial.length > 0 || residential.length > 0 || pipelineList.length > 0;

  if (!hasAnyListings) {
    return (
      <section className="flex h-[100dvh] w-full max-w-full shrink-0 snap-start snap-always items-center justify-center overflow-x-hidden bg-brand-blue-dark px-6 md:hidden">
        <p className="text-center font-sans text-sm text-white/70">
          No properties available in the current portfolio.
        </p>
      </section>
    );
  }

  return (
    <>
      <MobileSectionIntroPanel
        overline="Portfolio"
        title="Properties"
        description={PROPERTIES_PAGE_INTRO}
      />
      <MobilePropertySnapPanels
        overline="Portfolio"
        title="Commercial Properties"
        properties={commercial}
      />
      <MobileResidentialLedgerPanel properties={residential} />
      <MobileDevelopmentPipelinePanel projects={pipelineList} />
    </>
  );
}

function PropertyGrid({
  properties,
  onQuickView,
}: {
  properties?: Property[];
  onQuickView?: (property: Property) => void;
}) {
  const safeProperties = sortByPropertyValue(
    Array.isArray(properties) ? properties : [],
  );

  if (safeProperties.length === 0) {
    return null;
  }

  return (
    <div className="hidden grid-cols-1 gap-6 md:grid md:grid-cols-2 lg:grid-cols-3">
      {safeProperties.map((property, index) =>
        property?.id ? (
          <PropertyCard
            key={property.id}
            property={property}
            locationFields="full-address"
            index={index}
            onQuickView={onQuickView}
          />
        ) : null,
      )}
    </div>
  );
}

type ResidentialMetric = {
  label: string;
  value: string;
};

function buildResidentialLedgerMetrics(property: Property): ResidentialMetric[] {
  return [
    (property.sqFt ?? 0) > 0
      ? { label: 'Sq Ft', value: property.sqFt.toLocaleString() }
      : null,
    (property.beds ?? 0) > 0 ? { label: 'Beds', value: String(property.beds) } : null,
    (property.baths ?? 0) > 0 ? { label: 'Baths', value: String(property.baths) } : null,
  ].filter((metric): metric is ResidentialMetric => metric !== null);
}

function ResidentialLedgerItem({ property, index }: { property: Property; index: number }) {
  const title = property.title?.trim() || 'Untitled Property';
  const imageUrl = property.imageUrl?.trim() ?? '';
  const overline = [
    `${String(index + 1).padStart(2, '0')}`,
    property.type,
    formatPropertyLocation(property, 'full-address'),
  ]
    .filter(Boolean)
    .join(' · ');
  const metrics = buildResidentialLedgerMetrics(property);

  return (
    <Link
      href={`/properties/${property.id}`}
      className="group flex flex-col items-start gap-6 py-8 transition-colors duration-300 hover:bg-brand-alabaster md:flex-row md:items-center md:gap-8"
      aria-label={`View listing for ${title}`}
    >
      <div className="relative h-48 w-full shrink-0 overflow-hidden rounded-none bg-neutral-100 md:h-36 md:w-56">
        {imageUrl ? (
          <>
            <div className="absolute inset-0 animate-pulse bg-brand-dark-light" aria-hidden="true" />
            <Image
              src={imageUrl}
              alt={title}
              fill
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              sizes="(max-width: 768px) 100vw, 224px"
              unoptimized
            />
          </>
        ) : (
          <PropertyImageFallback type={property.type} />
        )}
        <div className="image-scrim" aria-hidden="true" />
      </div>

      <div className="min-w-0 flex-grow">
        <h3 className="font-serif text-xl font-bold tracking-tight text-brand-blue-dark md:text-2xl">
          {title}
        </h3>
        {overline && (
          <p className="mt-2 font-sans text-xs uppercase tracking-widest text-brand-dark/50">
            {overline}
          </p>
        )}
      </div>

      <div className="flex w-full shrink-0 flex-col md:w-auto md:items-end">
        {metrics.length > 0 && (
          <div className="grid w-full grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4 md:text-right">
            {metrics.map(({ label, value }) => (
              <div key={label}>
                <p className="text-[11px] font-semibold uppercase text-brand-gold">{label}</p>
                <p className="mt-0.5 font-sans text-sm font-medium tabular-nums text-brand-dark">
                  {value}
                </p>
              </div>
            ))}
          </div>
        )}
        <span className="mt-4 text-sm font-semibold text-brand-blue-dark transition-colors group-hover:text-brand-gold md:mt-3">
          View Property &rarr;
        </span>
      </div>
    </Link>
  );
}

function ResidentialLedgerList({ properties }: { properties: Property[] }) {
  const sorted = sortByPropertyValue(properties);

  if (sorted.length === 0) {
    return null;
  }

  return (
    <div className="mb-12 mt-8 flex w-full flex-col divide-y divide-brand-dark/10 border-t border-brand-dark/10">
      {sorted.map((property, index) =>
        property?.id ? (
          <ResidentialLedgerItem key={property.id} property={property} index={index} />
        ) : null,
      )}
    </div>
  );
}

function MobileResidentialLedgerPanel({ properties }: { properties: Property[] }) {
  const sorted = sortByPropertyValue(properties);

  if (sorted.length === 0) {
    return null;
  }

  return (
    <section className="flex h-[100dvh] w-full max-w-full shrink-0 snap-start snap-always flex-col overflow-hidden md:hidden">
      <div className="shrink-0 border-b border-brand-dark/10 px-6 pb-6 pt-8">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-brand-gold">
          Portfolio
        </p>
        <h2 className="mt-2 font-serif text-2xl font-medium tracking-tight text-brand-blue-dark">
          Residential Properties
        </h2>
        <p className="mt-2 font-serif text-xs font-semibold uppercase tracking-luxury tabular-nums text-brand-dark/50">
          {sorted.length} {sorted.length === 1 ? 'Asset' : 'Assets'}
        </p>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-6">
        <ResidentialLedgerList properties={sorted} />
      </div>
    </section>
  );
}

function ResidentialPortfolioSection({
  title,
  properties,
  emptyLabel,
}: {
  title: string;
  properties?: Property[];
  emptyLabel: string;
}) {
  const safeProperties = Array.isArray(properties) ? properties : [];

  return (
    <section className="relative isolate hidden w-full py-12 md:block md:py-16">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-brand-blue/10 pb-5 sm:mb-8">
        <h2 className="font-serif text-2xl font-medium tracking-tight text-brand-blue-dark sm:text-3xl">
          {title}
        </h2>
        {safeProperties.length > 0 && (
          <p className="font-serif text-xs font-semibold uppercase tracking-luxury tabular-nums text-brand-dark/50">
            {safeProperties.length} {safeProperties.length === 1 ? 'Asset' : 'Assets'}
          </p>
        )}
      </div>

      {safeProperties.length === 0 ? (
        <p className="text-brand-dark/70">
          No {emptyLabel.toLowerCase()} listings available yet.
        </p>
      ) : (
        <ResidentialLedgerList properties={safeProperties} />
      )}
    </section>
  );
}

function DevelopmentPipelineProjectCard({ project }: { project: Property }) {
  const imageSrc = project.imageUrl?.trim();
  const location = [project.city, project.state].filter(Boolean).join(', ');

  return (
    <div className="group grid w-full grid-cols-1 gap-8 rounded-none border border-white/10 bg-brand-dark p-6 text-white transition-colors duration-300 hover:border-brand-gold/30 md:p-8 lg:grid-cols-12">
      <div className="relative h-64 w-full overflow-hidden rounded-none border border-white/5 bg-brand-dark sm:h-96 lg:col-span-7">
        {imageSrc ? (
          <>
            <Image
              src={imageSrc}
              alt={project.title}
              fill
              className="object-contain transition-transform duration-700 group-hover:scale-[1.02]"
              sizes="(max-width: 1024px) 100vw, 58vw"
              unoptimized
            />
            <div className="image-scrim" aria-hidden="true" />
          </>
        ) : (
          <PropertyImageFallback type={project.type} />
        )}
      </div>

      <div className="flex flex-col justify-between lg:col-span-5">
        <div>
          <span className="font-sans text-[11px] font-semibold uppercase tracking-widest text-brand-gold">
            {project.type || 'Proposed Development'}
          </span>
          <h3 className="mb-4 mt-2 font-serif text-2xl font-bold tracking-tight text-white md:text-3xl">
            {project.title}
          </h3>
          {project.description && (
            <p className="mb-6 font-sans text-sm leading-relaxed text-white/70">
              {project.description}
            </p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
          <div>
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-brand-gold">
              Status
            </span>
            <span className="text-sm font-medium tabular-nums text-white">
              {project.status || 'In Planning'}
            </span>
          </div>
          <div>
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-brand-gold">
              Location
            </span>
            <span className="text-sm font-medium text-white">
              {location || 'TBD'}
            </span>
          </div>
          <div>
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-brand-gold">
              Asset Class
            </span>
            <span className="text-sm font-medium text-white">
              {project.type || 'TBD'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function DevelopmentPipelineSection({ projects }: { projects: Property[] }) {
  if (projects.length === 0) {
    return null;
  }

  return (
    <section id="pipeline" className="mt-16 w-full scroll-mt-24 md:mt-24">
      <div className="mb-8 flex items-baseline justify-between border-b border-brand-dark/10 pb-4">
        <h2 className="font-serif text-3xl font-bold text-brand-blue-dark">Development Pipeline</h2>
        <span className="font-sans text-sm uppercase tracking-wider text-brand-dark/50 tabular-nums">
          {projects.length} {projects.length === 1 ? 'Project' : 'Projects'}
        </span>
      </div>

      <div className="flex w-full flex-col gap-8">
        {projects.map((project) => (
          <DevelopmentPipelineProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}

function MobileDevelopmentPipelinePanel({ projects }: { projects: Property[] }) {
  if (projects.length === 0) {
    return null;
  }

  return (
    <section
      data-pipeline-anchor
      className="flex h-[100dvh] w-full max-w-full shrink-0 snap-start snap-always scroll-mt-24 flex-col overflow-hidden bg-brand-blue-dark md:hidden"
    >
      <div className="shrink-0 border-b border-white/10 px-6 pb-6 pt-8">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-brand-gold">
          Portfolio
        </p>
        <h2 className="mt-2 font-serif text-2xl font-medium tracking-tight text-white">
          Development Pipeline
        </h2>
        <p className="mt-2 font-serif text-xs font-semibold uppercase tracking-luxury tabular-nums text-white/50">
          {projects.length} {projects.length === 1 ? 'Project' : 'Projects'}
        </p>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-4 pb-8 pt-6">
        <div className="flex w-full flex-col gap-6">
          {projects.map((project) => (
            <DevelopmentPipelineProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

function normalizePropertyList(properties?: Property[]): Property[] {
  if (!Array.isArray(properties)) {
    return [];
  }

  return properties.filter((property): property is Property => Boolean(property?.id?.trim()));
}

export function PipelinePortfolioGrid({ projects }: { projects?: Property[] }) {
  const safeProjects = sortByPropertyValue(normalizePropertyList(projects));

  if (safeProjects.length === 0) {
    return (
      <p className="py-12 text-center text-brand-dark/60">
        No development pipeline projects available yet.
      </p>
    );
  }

  return (
    <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {safeProjects.map((property, index) => (
        <PropertyCard
          key={property.id}
          property={property}
          locationFields="full-address"
          index={index}
        />
      ))}
    </div>
  );
}

export function MobilePipelineSnapRail({ projects }: { projects?: Property[] }) {
  const safeProjects = sortByPropertyValue(normalizePropertyList(projects));

  if (safeProjects.length === 0) {
    return (
      <section className="flex h-[100dvh] w-full max-w-full shrink-0 snap-start snap-always items-center justify-center overflow-x-hidden bg-brand-blue-dark px-6 md:hidden">
        <p className="text-center font-sans text-sm text-white/70">
          No development pipeline projects available yet.
        </p>
      </section>
    );
  }

  return (
    <>
      <MobileSectionIntroPanel
        overline="Future Developments"
        title="Development Pipeline"
        count={safeProjects.length}
      />
      {safeProjects.map((property, index) => (
        <section
          key={property.id}
          className="flex h-[100dvh] w-full max-w-full shrink-0 snap-start snap-always items-center overflow-x-hidden px-6 py-10 md:hidden"
        >
          <div className="w-full">
            <PropertyCard property={property} locationFields="full-address" index={index} />
          </div>
        </section>
      ))}
    </>
  );
}

function PortfolioSection({
  title,
  properties,
  emptyLabel,
  onQuickView,
}: {
  title: string;
  properties?: Property[];
  emptyLabel: string;
  onQuickView?: (property: Property) => void;
}) {
  const safeProperties = Array.isArray(properties) ? properties : [];

  return (
    <section className="relative isolate hidden w-full py-12 md:block md:py-16">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-brand-blue/10 pb-5 sm:mb-8">
        <h2 className="font-serif text-2xl font-medium tracking-tight text-brand-blue-dark sm:text-3xl">
          {title}
        </h2>
        {safeProperties.length > 0 && (
          <p className="font-serif text-xs font-semibold uppercase tracking-luxury tabular-nums text-brand-dark/50">
            {safeProperties.length} {safeProperties.length === 1 ? 'Asset' : 'Assets'}
          </p>
        )}
      </div>

      {safeProperties.length === 0 ? (
        <p className="text-brand-dark/70">
          No {emptyLabel.toLowerCase()} listings available yet.
        </p>
      ) : (
        <PropertyGrid properties={safeProperties} onQuickView={onQuickView} />
      )}
    </section>
  );
}

export function PropertyPortfolioGrid({ listings, properties }: PropertyPortfolioGridProps) {
  usePipelineHashScroll();
  const data = listings ?? properties;

  const { commercial: commercialList, residential: residentialList, pipeline } =
    resolvePortfolioLists(data);
  const pipelineList = Array.isArray(pipeline) ? pipeline : [];
  const hasAnyListings =
    commercialList.length > 0 ||
    residentialList.length > 0 ||
    pipelineList.length > 0;

  const [selectedMarket, setSelectedMarket] = useState(CATALOG_FILTER_ALL);
  const [selectedAssetClass, setSelectedAssetClass] = useState(CATALOG_FILTER_ALL);
  const [quickViewProperty, setQuickViewProperty] = useState<Property | null>(null);
  // Sector arrives from home-page links such as /properties?sector=retail.
  const [selectedSector, setSelectedSector] = useState<SectorSlug | null>(null);

  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get('sector');
    if (slug && SECTORS.some((sector) => sector.slug === slug)) {
      setSelectedSector(slug as SectorSlug);
    }
  }, []);

  const clearSector = () => {
    setSelectedSector(null);
    const url = new URL(window.location.href);
    url.searchParams.delete('sector');
    window.history.replaceState(null, '', url.toString());
  };
  const activeSector = SECTORS.find((sector) => sector.slug === selectedSector) ?? null;

  const filterableProperties = useMemo(
    () => [...commercialList, ...residentialList],
    [commercialList, residentialList],
  );

  const markets = useMemo(
    () =>
      Array.from(new Set(filterableProperties.map(marketLabel).filter((label): label is string => Boolean(label)))).sort(),
    [filterableProperties],
  );

  const assetClasses = useMemo(
    () =>
      Array.from(
        new Set(filterableProperties.map((property) => property.type?.trim()).filter((type): type is string => Boolean(type))),
      ).sort(),
    [filterableProperties],
  );

  const matchesFilters = (property: Property) => {
    const matchesMarket = selectedMarket === CATALOG_FILTER_ALL || marketLabel(property) === selectedMarket;
    const matchesAssetClass =
      selectedAssetClass === CATALOG_FILTER_ALL || property.type?.trim() === selectedAssetClass;
    const matchesSector = !selectedSector || sectorFor(property)?.slug === selectedSector;
    return matchesMarket && matchesAssetClass && matchesSector;
  };

  const filteredCommercial = commercialList.filter(matchesFilters);
  const filteredResidential = residentialList.filter(matchesFilters);

  if (!hasAnyListings) {
    return (
      <div className="hidden py-12 text-center text-brand-dark/60 md:block">
        No properties available in the current portfolio.
      </div>
    );
  }

  return (
    <div className="relative isolate hidden w-full md:block">
      <div className="pb-4 pt-4">
        <CatalogFilters
          markets={markets}
          assetClasses={assetClasses}
          selectedMarket={selectedMarket}
          selectedAssetClass={selectedAssetClass}
          onSelectMarket={setSelectedMarket}
          onSelectAssetClass={setSelectedAssetClass}
        />
        {activeSector && (
          <div className="mt-4 flex items-center gap-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-dark/50">
              Sector
            </span>
            <button
              type="button"
              onClick={clearSector}
              className="inline-flex items-center gap-2 border border-brand-dark/20 bg-white px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-blue-dark transition-colors duration-300 hover:border-brand-gold-ink"
              aria-label={`Remove sector filter: ${activeSector.name}`}
            >
              {activeSector.name}
              <span aria-hidden="true">×</span>
            </button>
          </div>
        )}
      </div>

      <PortfolioSection
        title="Commercial Properties"
        properties={filteredCommercial}
        emptyLabel="commercial"
        onQuickView={setQuickViewProperty}
      />
      <ResidentialPortfolioSection
        title="Residential Properties"
        properties={filteredResidential}
        emptyLabel="residential"
      />
      <DevelopmentPipelineSection projects={pipelineList} />

      <DealRoomDrawer property={quickViewProperty} onClose={() => setQuickViewProperty(null)} />
    </div>
  );
}
