import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';

import { Footer } from '@/components/layout/footer';
import { Navbar } from '@/components/layout/navbar';
import { siteConfig } from '@/data/site-config';

import './globals.css';

const sans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const serif = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-serif',
  display: 'swap',
});

const SITE_URL = 'https://kbrre.com';
const SITE_DESCRIPTION =
  'KBR Real Estate Group is a privately held real estate investment firm that acquires, develops, and directly manages commercial and residential property in Northwest Arkansas, Oklahoma, and New Jersey.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${siteConfig.brand.fullName} | ${siteConfig.brand.tagline}`,
    template: `%s | ${siteConfig.brand.fullName}`,
  },
  description: SITE_DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: siteConfig.brand.fullName,
    title: siteConfig.brand.fullName,
    description: SITE_DESCRIPTION,
  },
  twitter: { card: 'summary_large_image' },
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  name: siteConfig.brand.fullName,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  foundingDate: '2018',
  telephone: '+1-732-924-1308',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '6 Bridge St, Building C',
    addressLocality: 'Metuchen',
    addressRegion: 'NJ',
    postalCode: '08840',
    addressCountry: 'US',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="min-h-screen w-full max-w-full overflow-x-hidden">
      <body
        className={`${sans.variable} ${serif.variable} flex min-h-screen w-full max-w-full flex-col overflow-x-hidden bg-brand-alabaster`}
      >
        <a
          href="#main-content"
          className="sr-only z-[100] bg-brand-gold px-4 py-3 text-sm font-semibold text-brand-dark focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:px-4 focus:py-3"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" tabIndex={-1} className="flex w-full max-w-full flex-1 flex-grow flex-col overflow-x-hidden bg-transparent">
          {children}
        </main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Analytics />
      </body>
    </html>
  );
}
