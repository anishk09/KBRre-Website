import Papa from 'papaparse';

import type {
  PortfolioType,
  Property,
  PropertyPortfolios,
  PropertyRow,
} from '@/types/property';

const SHEET_PUBLISH_BASE =
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vR-gGZRjzsX3iPt1r5wHYR1ypnDtNtSw0VhYK8WLS7QMaShaz0zLq6vLPBKc_fKrdwqRP5KnNbqccTA';

/** Google Sheet tab: Commercial Holdings */
export const COMMERCIAL_HOLDINGS_GID = 1;
/** Google Sheet tab: Residential Holdings */
export const RESIDENTIAL_HOLDINGS_GID = 2;
/** Google Sheet tab: Future Projects */
export const FUTURE_PROJECTS_GID = 451720455;

/** Legacy export kept for reference; prefer tab-specific gids above. */
export const LISTINGS_CSV_URL = `${SHEET_PUBLISH_BASE}/pub?gid=${COMMERCIAL_HOLDINGS_GID}&single=true&output=csv`;

const FETCH_TIMEOUT_MS = 15_000;

/** Local public assets for pipeline rows (sheet may reference outdated paths). */
const PIPELINE_IMAGE_OVERRIDES: Record<string, string> = {
  'kbr-pipeline-01': '/images/shawnee-site-plan.jpg',
};

function resolveImageUrl(id: string, imageUrl: string, portfolio: PortfolioType): string {
  const pipelineOverride = PIPELINE_IMAGE_OVERRIDES[id?.trim() ?? ''];
  if (portfolio === 'pipeline' && pipelineOverride) {
    return pipelineOverride;
  }

  const normalized = imageUrl.trim();
  if (normalized === '/images/shawnee-pad-site-plan.jpg') {
    return '/images/shawnee-site-plan.jpg';
  }

  return normalized;
}

const EMPTY_PORTFOLIOS: PropertyPortfolios = {
  commercial: [],
  residential: [],
  pipeline: [],
};

function buildSheetCsvUrl(gid: number): string {
  return `${SHEET_PUBLISH_BASE}/pub?gid=${gid}&single=true&output=csv`;
}

function parseNumber(value: string | undefined): number {
  if (!value?.trim()) {
    return 0;
  }

  const parsed = Number(String(value).replace(/[,$]/g, '').trim());
  return Number.isFinite(parsed) ? parsed : 0;
}

function parseBoolean(value: string | undefined): boolean {
  const normalized = String(value ?? '').trim().toLowerCase();
  return normalized === 'true' || normalized === '1' || normalized === 'yes';
}

/** Normalize CSV header keys (BOM, casing, stray spaces) before parsing. */
function normalizePropertyRow(raw: Record<string, string | undefined>): PropertyRow {
  const normalized: Record<string, string> = {};

  for (const [key, value] of Object.entries(raw)) {
    const cleanKey = key.trim().replace(/^\ufeff/, '').toLowerCase();
    normalized[cleanKey] = String(value ?? '').trim();
  }

  return {
    id: normalized.id ?? '',
    title: normalized.title ?? '',
    estimatedValue: normalized.estimatedvalue ?? normalized.estimated_value ?? '',
    price: normalized.price ?? '',
    type: normalized.type ?? '',
    street: normalized.street ?? '',
    city: normalized.city ?? '',
    state: normalized.state ?? '',
    zip: normalized.zip ?? '',
    sqFt: normalized.sqft ?? normalized['sq ft'] ?? '',
    beds: normalized.beds ?? '',
    baths: normalized.baths ?? '',
    status: normalized.status ?? '',
    imageUrl: normalized.imageurl ?? normalized.image_url ?? '',
    featured: normalized.featured ?? '',
    description: normalized.description ?? '',
    acres: normalized.acres ?? normalized.acreage ?? '',
    yearBuilt: normalized.yearbuilt ?? normalized['year built'] ?? '',
  };
}

function formatEstimatedValueDisplay(
  row: PropertyRow,
  parsedPrice: number,
): string {
  const raw = row.estimatedValue?.trim();
  if (raw) {
    return raw;
  }

  if (parsedPrice > 0) {
    return `$${parsedPrice.toLocaleString()}`;
  }

  return '';
}

/**
 * Normalizes inconsistent asset-type labels from the sheet ("WareHouse",
 * "residential (multi-family)") into title case, keeping all-caps tokens such as
 * "NNN" or "R-1" intact.
 */
const MINOR_WORDS = new Set(['and', 'or', 'of', 'with', 'for', 'the', 'a', 'an', 'in', 'on']);

export function formatTypeLabel(value: string): string {
  return value
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/[A-Za-z][A-Za-z']*/g, (word, offset: number) => {
      if (word.length > 1 && word === word.toUpperCase()) return word;
      const lower = word.toLowerCase();
      if (offset > 0 && MINOR_WORDS.has(lower)) return lower;
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    });
}

function parsePropertyRow(row: PropertyRow, portfolio: PortfolioType): Property | null {
  const id = row.id?.trim();
  const title = row.title?.trim();

  if (!id || !title) {
    return null;
  }

  const priceRaw = row.estimatedValue ?? row.price ?? '';
  const parsedPrice = parseNumber(priceRaw);

  return {
    id,
    title,
    status: row.status?.trim() ?? '',
    type: formatTypeLabel(row.type ?? ''),
    price: parsedPrice,
    street: row.street?.trim() ?? '',
    city: row.city?.trim() ?? '',
    state: row.state?.trim() ?? '',
    zip: row.zip?.trim() ?? '',
    sqFt: parseNumber(row.sqFt),
    beds: parseNumber(row.beds),
    baths: parseNumber(row.baths),
    imageUrl: resolveImageUrl(id, row.imageUrl?.trim() ?? '', portfolio),
    featured: parseBoolean(row.featured),
    description: row.description?.trim() ?? '',
    acres: row.acres?.trim() ?? '',
    yearBuilt: row.yearBuilt?.trim() ?? '',
    estimatedValue: formatEstimatedValueDisplay(row, parsedPrice),
    portfolio,
  };
}

function sortPropertiesByPrice(properties: Property[]): Property[] {
  return [...properties].sort((a, b) => {
    const priceA = a.price || 0;
    const priceB = b.price || 0;

    if (priceA === 0) return 1;
    if (priceB === 0) return -1;

    return priceB - priceA;
  });
}

/**
 * Fetches every data row from a published sheet tab (no artificial row cap — a tab
 * can grow indefinitely and new rows show up automatically; `parsePropertyRow` is
 * what filters out incomplete/blank rows downstream, not a row-count window).
 */
async function fetchSheetRows(gid: number): Promise<Record<string, string>[]> {
  try {
    const response = await fetch(buildSheetCsvUrl(gid), {
      cache: 'no-store',
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });

    if (!response.ok) {
      console.error(`Failed to fetch sheet gid=${gid}: ${response.status} ${response.statusText}`);
      return [];
    }

    const csv = await response.text();
    const { data, errors } = Papa.parse<Record<string, string>>(csv, {
      header: true,
      skipEmptyLines: true,
    });

    if (errors.length > 0) {
      console.error(`CSV parse errors for gid=${gid}:`, errors);
    }

    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error(`Unable to load sheet gid=${gid}:`, error);
    return [];
  }
}

function parsePortfolioRows(
  rows: Record<string, string | undefined>[],
  portfolio: PortfolioType,
): Property[] {
  const properties = rows
    .map((row) => parsePropertyRow(normalizePropertyRow(row), portfolio))
    .filter((listing): listing is Property => listing !== null);

  return sortPropertiesByPrice(properties);
}

async function fetchPipelineRows(): Promise<Record<string, string>[]> {
  return fetchSheetRows(FUTURE_PROJECTS_GID);
}

export async function fetchPipeline(): Promise<Property[]> {
  try {
    const pipelineRows = await fetchPipelineRows();
    return parsePortfolioRows(
      Array.isArray(pipelineRows) ? pipelineRows : [],
      'pipeline',
    );
  } catch (error) {
    console.error('Unable to load development pipeline from Google Sheets:', error);
    return [];
  }
}

export async function fetchPortfolios(): Promise<PropertyPortfolios> {
  try {
    const [commercialRows, residentialRows, pipelineRows] = await Promise.all([
      fetchSheetRows(COMMERCIAL_HOLDINGS_GID),
      fetchSheetRows(RESIDENTIAL_HOLDINGS_GID),
      fetchPipelineRows().catch(() => []),
    ]);

    const commercialArray = parsePortfolioRows(commercialRows, 'commercial');
    const residentialArray = parsePortfolioRows(residentialRows, 'residential');
    const pipelineArray = parsePortfolioRows(
      Array.isArray(pipelineRows) ? pipelineRows : [],
      'pipeline',
    );

    return {
      commercial: commercialArray,
      residential: residentialArray,
      pipeline: pipelineArray,
    };
  } catch (error) {
    console.error('Unable to load property portfolios from Google Sheets:', error);
    return EMPTY_PORTFOLIOS;
  }
}

function combineListings(portfolios: PropertyPortfolios): Property[] {
  return sortPropertiesByPrice([...portfolios.commercial, ...portfolios.residential]);
}

export async function fetchListings(portfolios?: PropertyPortfolios): Promise<Property[]> {
  return combineListings(portfolios ?? (await fetchPortfolios()));
}

/**
 * Accepts already-fetched portfolios when the caller has them (e.g. the home page,
 * which already calls `fetchPortfolios()` once) to avoid a redundant round trip to
 * Google Sheets for the same data.
 */
export async function fetchFeaturedListings(portfolios?: PropertyPortfolios): Promise<Property[]> {
  const listings = await fetchListings(portfolios);
  return listings.filter((listing) => listing.featured);
}

export async function fetchListingById(id: string): Promise<Property | null> {
  if (!id?.trim()) {
    return null;
  }

  const listings = await fetchListings();
  return listings.find((listing) => listing.id === id) ?? null;
}
