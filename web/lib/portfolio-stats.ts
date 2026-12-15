import type { PropertyPortfolios } from '@/types/property';

const FOUNDED_YEAR = 2018;

/** Short corridor label for a state actually present in the data; falls back to the raw code. */
const CORRIDOR_LABELS: Record<string, string> = {
  AR: 'NWA',
  ARKANSAS: 'NWA',
  OK: 'OK',
  OKLAHOMA: 'OK',
  NJ: 'NJ',
  'NEW JERSEY': 'NJ',
};

function allProperties(portfolios: PropertyPortfolios) {
  return [...portfolios.commercial, ...portfolios.residential, ...portfolios.pipeline];
}

export function buildPortfolioStats(portfolios: PropertyPortfolios) {
  const { commercial, residential, pipeline } = portfolios;
  const holdings = commercial.length + residential.length;
  const states = new Set(
    allProperties(portfolios)
      .map((property) => property.state?.trim().toUpperCase())
      .filter(Boolean),
  );
  return [
    { value: `${FOUNDED_YEAR}`, label: 'Founded' },
    { value: `${holdings}`, label: 'Active Holdings' },
    { value: `${states.size}`, label: 'States' },
    { value: `${pipeline.length}`, label: 'Pipeline Projects' },
  ].filter((stat) => stat.label === 'Founded' || stat.value !== '0');
}

export type PortfolioMetric = {
  value: string;
  label: string;
};

/** Four-column "monumental metrics" set for the home page's obsidian metrics strip. */
export function buildPortfolioMetrics(portfolios: PropertyPortfolios): PortfolioMetric[] {
  const { commercial, residential } = portfolios;
  const properties = allProperties(portfolios);

  const corridors = Array.from(
    new Set(
      properties
        .map((property) => {
          const state = property.state?.trim().toUpperCase();
          if (!state) return null;
          return CORRIDOR_LABELS[state] ?? state;
        })
        .filter((label): label is string => Boolean(label)),
    ),
  );

  const assetClasses = Array.from(
    new Set(properties.map((property) => property.type?.trim()).filter(Boolean)),
  ).slice(0, 4);

  // No listings means the Sheet is empty or unreachable; show nothing rather than "0 holdings".
  if (properties.length === 0) return [];

  const metrics: PortfolioMetric[] = [
    { value: `${commercial.length + residential.length}`, label: 'Portfolio Holdings' },
  ];

  if (corridors.length > 0) {
    metrics.push({ value: corridors.join(' · '), label: 'Core Growth Corridors' });
  }
  if (assetClasses.length > 0) {
    metrics.push({ value: assetClasses.join(' · '), label: 'Asset Diversification' });
  }
  metrics.push({ value: 'Long-Term Hold', label: 'Capital Horizon' });

  return metrics;
}
