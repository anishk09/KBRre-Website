'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

import { siteConfig } from '@/data/site-config';
import type { SiteLink } from '@/data/site-config';
import { useScrollLock } from '@/lib/use-scroll-lock';
import { cn } from '@/lib/utils';

import { Logo } from './logo';

function hasSubMenu(link: SiteLink): link is SiteLink & { subMenu: SiteLink[] } {
  return Array.isArray(link.subMenu) && link.subMenu.length > 0;
}

function getNavItemKey(link: SiteLink): string {
  return link.label;
}

function getSubLinkKey(subLink: SiteLink): string {
  return `${subLink.label}-${subLink.href}`;
}

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [subMenuOpen, setSubMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHome = pathname === '/';

  const isActive = (href: string) => {
    const basePath = href.split('#')[0] || href;
    if (basePath === '/') return pathname === '/';
    return pathname.startsWith(basePath);
  };

  const isPropertiesNavActive =
    pathname === '/properties' ||
    pathname.startsWith('/properties/') ||
    pathname === '/pipeline' ||
    pathname.startsWith('/pipeline/');

  const closeMobileMenu = () => setMobileOpen(false);

  useScrollLock(mobileOpen);

  // The hero haze below the bar belongs to the top of the page; past it, it would cover text.
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 120);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  // Force-close the overlay if the viewport grows past the desktop breakpoint,
  // so a stale open state can never leak over desktop content.
  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)');
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMobileOpen(false);
      }
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full max-w-full bg-brand-dark">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-3 overflow-x-clip px-4 sm:gap-6 sm:px-6 md:h-24 md:py-6 lg:px-8 xl:gap-8">
        <Link
          href="/"
          className="group relative block shrink-0 transition-opacity hover:opacity-80"
          onClick={closeMobileMenu}
        >
          <Logo variant="light" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {siteConfig.navLinks.map((link) =>
            hasSubMenu(link) ? (
              <div
                key={getNavItemKey(link)}
                className="group relative py-2"
                onMouseEnter={() => setSubMenuOpen(true)}
                onMouseLeave={() => setSubMenuOpen(false)}
                onFocus={() => setSubMenuOpen(true)}
                onBlur={() => setSubMenuOpen(false)}
              >
                <button
                  type="button"
                  className={cn(
                    'rounded-none px-3 py-2 text-sm font-medium uppercase tracking-luxury transition-colors duration-200 xl:px-4',
                    isPropertiesNavActive ? 'text-brand-gold' : 'text-white/80 hover:text-brand-gold'
                  )}
                  aria-haspopup="true"
                  aria-expanded={subMenuOpen}
                >
                  {link.label}
                </button>
                {/* Hover is deliberately not pointer-gated: touch tablets open this menu via emulated hover. */}
                <div className="invisible absolute left-0 top-full z-50 mt-2 flex w-56 -translate-y-1 flex-col space-y-3 rounded-none border border-white/10 bg-brand-dark/95 p-4 opacity-0 backdrop-blur-md transition-[opacity,transform,visibility] duration-200 ease-out-strong before:absolute before:inset-x-0 before:-top-3 before:h-3 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 [.group:hover_&]:visible [.group:hover_&]:translate-y-0 [.group:hover_&]:opacity-100">
                  {link.subMenu.map((subLink) => (
                    <Link
                      key={getSubLinkKey(subLink)}
                      href={subLink.href}
                      className="font-sans text-xs font-semibold uppercase tracking-widest text-white/80 transition-colors duration-200 hover:text-brand-gold"
                    >
                      {subLink.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={getNavItemKey(link)}
                href={link.href}
                className={cn(
                  'rounded-none px-3 py-2 text-sm font-medium uppercase tracking-luxury transition-colors duration-200 xl:px-4',
                  isActive(link.href) ? 'text-brand-gold' : 'text-white/80 hover:text-brand-gold'
                )}
              >
                {link.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden shrink-0 lg:block">
          <Link href="/contact#contact-form" className="btn-gold">
            Get in Touch
          </Link>
        </div>

        <button
          type="button"
          className="relative z-50 inline-flex items-center justify-center rounded-none p-2 text-white/80 transition-colors duration-200 hover:bg-white/10 hover:text-brand-gold lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label="Open menu"
          onClick={() => setMobileOpen(true)}
        >
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
            />
          </svg>
        </button>
      </div>

      {/* Gradient tail hanging below the solid bar, fading it into the hero photo on the
          home page only, until the page scrolls. Extends past the header's own box without affecting its layout
          height. Multiple stops (rather than a plain two-stop linear fade) decelerate the
          opacity curve so the falloff reads as a long, soft haze with no perceptible edge.
          Scales from its top edge, so navigating away retracts it back into the solid bar
          instead of just popping out of existence. */}
      <div
        className={cn(
          'pointer-events-none absolute inset-x-0 top-full h-48 origin-top bg-[linear-gradient(to_bottom,rgba(10,10,12,1)_0%,rgba(10,10,12,0.55)_25%,rgba(10,10,12,0.22)_50%,rgba(10,10,12,0.07)_75%,rgba(10,10,12,0)_100%)] transition-transform duration-300 ease-out-strong sm:h-56',
          isHome && !scrolled ? 'scale-y-100' : 'scale-y-0'
        )}
        aria-hidden="true"
      />

      {/* Full-screen premium mobile overlay */}
      <div
        id="mobile-nav"
        aria-label="Mobile navigation"
        className={cn(
          'fixed inset-0 z-50 flex w-full max-w-full flex-col justify-between overflow-y-auto overflow-x-hidden overscroll-contain bg-brand-dark p-6 transition-[opacity,visibility] duration-200 lg:hidden',
          mobileOpen
            ? 'visible pointer-events-auto opacity-100'
            : 'invisible pointer-events-none opacity-0'
        )}
        aria-hidden={!mobileOpen}
      >
        <div className="relative z-50 flex h-16 items-center justify-between">
          <Link href="/" className="relative block" onClick={closeMobileMenu}>
            <Logo variant="light" />
          </Link>
          <button
            type="button"
            className="relative z-50 inline-flex items-center justify-center rounded-none p-3 text-white/80 transition-colors duration-200 hover:text-brand-gold"
            aria-label="Close menu"
            onClick={closeMobileMenu}
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav className="flex flex-1 flex-col justify-center" aria-label="Mobile navigation links">
          <ul className="space-y-2">
            {siteConfig.navLinks.map((link, index) => (
              <li
                key={getNavItemKey(link)}
                className={cn(
                  'transition-[opacity,transform] duration-300 ease-out-strong',
                  mobileOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                )}
                style={{ transitionDelay: mobileOpen ? `${40 + index * 40}ms` : '0ms' }}
              >
                {hasSubMenu(link) ? (
                  <>
                    <div
                      className={cn(
                        'block border-b border-white/10 py-4 font-sans text-lg font-semibold uppercase tracking-luxury',
                        isPropertiesNavActive ? 'text-brand-gold' : 'text-white'
                      )}
                    >
                      <span className="mr-4 align-middle text-xs font-sans font-semibold uppercase tracking-luxury text-brand-gold/70">
                        0{index + 1}
                      </span>
                      {link.label}
                    </div>
                    <ul className="mt-2 flex flex-col gap-3 pl-6">
                      {link.subMenu.map((subLink) => (
                        <li key={getSubLinkKey(subLink)}>
                          <Link
                            href={subLink.href}
                            className="font-sans text-base uppercase tracking-wider text-white/60 transition-colors duration-200 hover:text-brand-gold"
                            onClick={closeMobileMenu}
                          >
                            {subLink.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <Link
                    href={link.href}
                    className={cn(
                      'block border-b border-white/10 py-4 font-sans text-lg font-semibold uppercase tracking-luxury transition-colors duration-200',
                      isActive(link.href) ? 'text-brand-gold' : 'text-white hover:text-brand-gold'
                    )}
                    onClick={closeMobileMenu}
                  >
                    <span className="mr-4 align-middle text-xs font-sans font-semibold uppercase tracking-luxury text-brand-gold/70">
                      0{index + 1}
                    </span>
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div
          className={cn(
            'pb-[env(safe-area-inset-bottom)] transition-[opacity,transform] duration-300 ease-out-strong',
            mobileOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          )}
          style={{ transitionDelay: mobileOpen ? '200ms' : '0ms' }}
        >
          <Link href="/contact#contact-form" className="btn-gold w-full" onClick={closeMobileMenu}>
            Get in Touch
          </Link>
          <p className="mt-4 text-center text-xs font-semibold uppercase tracking-luxury tabular-nums text-white/50">
            {siteConfig.contact.phoneLabel} · {siteConfig.contact.phone}
          </p>
        </div>
      </div>
    </header>
  );
}
