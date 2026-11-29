import type { Property, PropertyPortfolios } from '@/types/property';

export type SectorSlug = 'retail' | 'office' | 'hospitality' | 'land' | 'residential' | 'industrial';

export type Sector = {
  slug: SectorSlug;
  name: string;
  description: string;
  /** Returns true when a holding's asset type belongs to this sector. */
  matches: (type: string) => boolean;
};

const has = (type: string, ...needles: string[]) =>
  needles.some((needle) => type.toLowerCase().includes(needle));

/**
 * The six business lines from the redesign brief. Order matters: a type is assigned
 * to the first sector that matches it.
 */
export const SECTORS: Sector[] = [
  {
    slug: 'retail',
    name: 'Retail & Shopping Centers',
    description: 'Regional malls, neighborhood centers, and mixed-use retail destinations.',
    matches: (type) => has(type, 'mall', 'retail center', 'shopping', 'mixed use') && !has(type, 'office'),
  },
  {
    slug: 'office',
    name: 'Commercial & Office',
    description: 'Office buildings, office condominiums, and retail-office properties.',
    matches: (type) => has(type, 'office'),
  },
  {
    slug: 'hospitality',
    name: 'Hospitality',
    description: 'Hotels, restaurants, and lifestyle-oriented real estate.',
    matches: (type) => has(type, 'hotel', 'restaurant', 'lounge', 'hospitality'),
  },
  {
    slug: 'industrial',
    name: 'Industrial & Self-Storage',
    description: 'Warehouse and self-storage facilities.',
    matches: (type) => has(type, 'warehouse', 'storage', 'industrial'),
  },
  {
    slug: 'land',
    name: 'Land & Development',
    description: 'Entitled land, pad sites, and ground-up development.',
    matches: (type) => has(type, 'land', 'lot', 'pad') && !has(type, 'house', 'single family'),
  },
  {
    slug: 'residential',
    name: 'Residential',
    description: 'Single-family homes and multifamily residences.',
    matches: (type) => has(type, 'resid', 'single family', 'house', 'multi-family', 'multifamily'),
  },
];

export function sectorFor(property: Pick<Property, 'type'>): Sector | null {
  const type = property.type ?? '';
  return SECTORS.find((sector) => sector.matches(type)) ?? null;
}

export type SectorSummary = Sector & { holdings: number; pipeline: number };

/** Holdings and pipeline counts per sector, in display order. */
export function summarizeSectors(portfolios: PropertyPortfolios): SectorSummary[] {
  const holdings = [...portfolios.commercial, ...portfolios.residential];
  return SECTORS.map((sector) => ({
    ...sector,
    holdings: holdings.filter((property) => sectorFor(property)?.slug === sector.slug).length,
    pipeline: portfolios.pipeline.filter((project) => sectorFor(project)?.slug === sector.slug).length,
  }));
}
