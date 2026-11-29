import type { MetadataRoute } from 'next';

import { fetchListings } from '@/lib/fetch-listings';

const SITE_URL = 'https://kbrre.com';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = ['', '/properties', '/pipeline', '/strategy', '/leasing', '/about', '/contact', '/privacy', '/terms'].map(
    (path) => ({ url: `${SITE_URL}${path}`, changeFrequency: 'monthly' as const }),
  );

  let propertyRoutes: MetadataRoute.Sitemap = [];
  try {
    const listings = await fetchListings();
    propertyRoutes = listings.map((listing) => ({
      url: `${SITE_URL}/properties/${encodeURIComponent(listing.id)}`,
      changeFrequency: 'monthly' as const,
    }));
  } catch (error) {
    console.error('Sitemap: unable to load listings', error);
  }

  return [...staticRoutes, ...propertyRoutes];
}
