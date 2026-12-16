import type { Metadata, Viewport } from 'next';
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

export const metadata: Metadata = {
  title: {
    default: siteConfig.brand.fullName,
    template: `%s | ${siteConfig.brand.fullName}`,
  },
  description: siteConfig.brand.tagline,
};

export const viewport: Viewport = {
  themeColor: '#0A0A0C',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="min-h-screen w-full max-w-full overflow-x-hidden">
      <body
        className={`${sans.variable} ${serif.variable} flex min-h-screen w-full max-w-full flex-col overflow-x-clip bg-brand-alabaster`}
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
        <Analytics />
      </body>
    </html>
  );
}
