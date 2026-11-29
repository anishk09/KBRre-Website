import Link from 'next/link';

import { siteConfig } from '@/data/site-config';
import { toTelHref } from '@/lib/format-phone';

import { Logo } from './logo';

function ColumnHeader({ children }: { children: string }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-wider text-brand-gold">
      {children}
    </p>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full max-w-full shrink-0 overflow-x-hidden border-t border-brand-gold/20 bg-brand-blue-dark text-white">
      <div className="mx-auto max-w-7xl px-6 pb-12 pt-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-5 lg:gap-16">
          {/* Column 1: brand mark + overview */}
          <div className="lg:col-span-2">
            <Link href="/" className="relative block">
              <Logo variant="light" />
            </Link>
            <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-gold">
              {siteConfig.descriptor.map((item, index) => (
                <span key={item} className="whitespace-nowrap">
                  {index > 0 && <span aria-hidden="true"> · </span>}
                  {item}
                </span>
              ))}
            </p>
            <p className="mt-4 max-w-xs text-base leading-relaxed text-white/75">
              A privately held real estate firm that acquires, develops, and directly manages
              commercial and residential property.
            </p>
          </div>

          {/* Column 2: direct contact */}
          <div>
            <ColumnHeader>{siteConfig.contact.phoneLabel}</ColumnHeader>
            <div className="mt-4 space-y-3 text-[15px] leading-relaxed">
              <p className="text-white/75">
                <a
                  href={toTelHref(siteConfig.contact.phone)}
                  className="tabular-nums text-white/75 transition-colors duration-300 hover:text-brand-gold focus-visible:ring-offset-brand-blue-dark"
                >
                  {siteConfig.contact.phone}
                </a>
              </p>
              <p className="text-white/75">{siteConfig.contact.address}</p>
            </div>
          </div>

          {/* Columns 3 and 4: navigation sections */}
          {siteConfig.footerSections.map((section) => (
            <div key={section.title}>
              <ColumnHeader>{section.title}</ColumnHeader>
              <ul className="mt-4 space-y-3">
                {section.links.map((link) => (
                  <li key={`${section.title}-${link.label}`}>
                    <Link
                      href={link.href}
                      className="text-[15px] text-white/75 transition-colors duration-300 hover:text-brand-gold focus-visible:ring-offset-brand-blue-dark"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Sub-footer: full-width hairline boundary + legal row */}
        <div className="mt-16 border-t border-white/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-3 font-sans text-[13px] text-white/50 md:flex-row">
            <p className="text-white/50">
              &copy; {year} {siteConfig.brand.fullName}. All rights reserved.
            </p>

            <nav aria-label="Legal navigation">
              <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
                {siteConfig.legalLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[13px] text-white/50 transition-colors duration-300 hover:text-brand-gold focus-visible:ring-offset-brand-blue-dark"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
