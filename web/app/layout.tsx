import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';

import { Footer } from '@/components/layout/footer';
import { Navbar } from '@/components/layout/navbar';
import { siteConfig } from '@/data/site-config';

import './globals.css';

const sans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: {
    default: siteConfig.brand.fullName,
    template: `%s | ${siteConfig.brand.fullName}`,
  },
  description: siteConfig.brand.tagline,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="min-h-screen w-full max-w-full overflow-x-hidden">
      <body
        className={`${sans.variable} flex min-h-screen w-full max-w-full flex-col overflow-x-hidden bg-brand-alabaster`}
      >
        <Navbar />
        <main className="flex w-full max-w-full flex-1 flex-grow flex-col overflow-x-hidden bg-transparent">
          {children}
        </main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
