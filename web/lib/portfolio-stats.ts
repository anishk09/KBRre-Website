import type { PropertyPortfolios } from '@/types/property';

const FOUNDED_YEAR = 2018;

export function buildPortfolioStats(portfolios: PropertyPortfolios) {
  const { commercial, residential, pipeline } = portfolios;
  const holdings = commercial.length + residential.length;
  // Markets where KBR owns property today (pipeline-only locations are excluded).
  const states = new Set(
    [...commercial, ...residential]
      .map((property) => property.state?.trim().toUpperCase())
      .filter(Boolean),
  );
  return [
    { value: `${FOUNDED_YEAR}`, label: 'Founded' },
    { value: `${holdings}`, label: 'Active Holdings' },
    { value: `${states.size}`, label: 'Markets' },
    { value: `${pipeline.length}`, label: 'Pipeline Projects' },
  ].filter((stat) => stat.label === 'Founded' || stat.value !== '0');
}

export type PortfolioMetric = {
  value: string;
  label: string;
};

/** Four headline figures for the home page metrics strip, all derived from the live sheet. */
export function buildPortfolioMetrics(portfolios: PropertyPortfolios): PortfolioMetric[] {
  const { commercial, residential, pipeline } = portfolios;
  const holdings = [...commercial, ...residential];
  const markets = new Set(
    holdings.map((property) => property.state?.trim().toUpperCase()).filter(Boolean),
  );

  return [
    { value: `${holdings.length}`, label: 'Holdings' },
    { value: `${commercial.length}`, label: 'Commercial Properties' },
    { value: `${markets.size}`, label: 'Markets' },
    { value: `${pipeline.length}`, label: 'Development Projects' },
  ].filter((metric) => metric.value !== '0');
}
