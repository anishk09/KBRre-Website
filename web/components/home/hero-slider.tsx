'use client';

import Image from '@/components/ui/safe-image';
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';

import { HERO_HEADLINE, HERO_SUBHEADLINE } from '@/data/hero-copy';
import { siteConfig } from '@/data/site-config';
import type { Property } from '@/types/property';

import { HeroIndexBar } from './hero-index-bar';

const PLACEHOLDER_IMAGE = '/images/hero-fallback.svg';
const ROTATION_MS = 5000;
const DESKTOP_HERO_MIN_HEIGHT = 'min-h-[calc(100dvh-6rem)]';

function sortSlideDeck(slides: Property[]): Property[] {
  const rawFilteredSlides = Array.isArray(slides)
    ? slides.filter((slide) => slide?.imageUrl && slide.imageUrl.trim() !== '')
    : [];

  return [...rawFilteredSlides].sort((a, b) => {
    const stateA = (a?.state || '').toUpperCase().trim();
    const stateB = (b?.state || '').toUpperCase().trim();

    const isOK_A = stateA === 'OK' || stateA === 'OKLAHOMA';
    const isOK_B = stateB === 'OK' || stateB === 'OKLAHOMA';
    const isAR_A = stateA === 'AR' || stateA === 'ARKANSAS';
    const isAR_B = stateB === 'AR' || stateB === 'ARKANSAS';

    if (isOK_A && !isOK_B) return -1;
    if (isOK_B && !isOK_A) return 1;
    if (isAR_A && !isAR_B) return -1;
    if (isAR_B && !isAR_A) return 1;
    return 0;
  });
}

type MobileHeroSectionProps = {
  slides: Property[];
};

export function MobileHeroSection({ slides }: MobileHeroSectionProps) {
  const slideDeck = useMemo(() => sortSlideDeck(slides), [slides]);
  const flagshipSlide = slideDeck[0] ?? null;
  const flagshipImage =
    flagshipSlide?.imageUrl && flagshipSlide.imageUrl.trim() !== ''
      ? flagshipSlide.imageUrl
      : PLACEHOLDER_IMAGE;

  return (
    <section className="relative h-full w-full max-w-full shrink-0 snap-start snap-always overflow-hidden md:hidden">
      <div className="absolute inset-0 bg-brand-dark-light" aria-hidden="true" />
      <Image
        src={flagshipImage}
        alt={flagshipSlide?.title || 'Flagship commercial property'}
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 z-0 h-full w-full object-cover object-center"
        unoptimized
        fallbackSrc={PLACEHOLDER_IMAGE}
      />

      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-brand-blue-dark/95 via-brand-blue-dark/65 to-black/85" />
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-black/50 via-transparent to-transparent"
        aria-hidden="true"
      />

      <div className="absolute bottom-24 left-6 right-6 z-10 min-w-0 max-w-full">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-brand-gold [text-shadow:0_1px_10px_rgba(0,0,0,0.45)]">
          {siteConfig.brand.tagline}
        </p>
        <p role="heading" aria-level={1} className="mt-4 max-w-full break-words font-serif text-2xl font-bold leading-tight tracking-tight text-white [text-shadow:0_2px_16px_rgba(0,0,0,0.5)]">
          {HERO_HEADLINE}
        </p>
        <p className="mt-5 max-w-full text-sm leading-relaxed text-white/80 line-clamp-4 sm:line-clamp-none">
          {HERO_SUBHEADLINE}
        </p>

        <div className="mt-6 flex flex-col gap-2">
          <Link href="/properties" className="btn-gold w-full">
            View Properties
          </Link>
          <Link href="/contact#contact-form" className="btn-ghost-light w-full">
            Get in Touch
          </Link>
        </div>
      </div>
    </section>
  );
}

function DesktopHeroBrandContent() {
  return (
    <div className="relative z-20 mx-auto flex min-h-full w-full flex-1 max-w-7xl flex-col justify-center px-4 pb-24 pt-16 sm:px-6 sm:pb-32 sm:pt-20 lg:px-8">
      <div className="divider-gold" />
      <p className="mt-6 text-xs font-semibold uppercase tracking-luxury text-brand-gold [text-shadow:0_1px_10px_rgba(0,0,0,0.45)]">
        {siteConfig.brand.tagline}
      </p>
      <h1 className="mt-4 max-w-3xl font-serif text-3xl font-bold leading-[1.05] tracking-tight text-white [text-shadow:0_2px_20px_rgba(0,0,0,0.5)] sm:text-5xl lg:text-6xl">
        {HERO_HEADLINE}
      </h1>
      <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90 [text-shadow:0_1px_12px_rgba(0,0,0,0.5)] sm:text-xl">
        {HERO_SUBHEADLINE}
      </p>
      <div className="mt-8 flex flex-wrap gap-4 sm:mt-10">
        <Link href="/properties" className="btn-gold">
          View Properties
        </Link>
        <Link href="/contact#contact-form" className="btn-ghost-light">
          Get in Touch
        </Link>
      </div>
    </div>
  );
}

type DesktopHeroCarouselProps = {
  slideDeck: Property[];
};

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  return reduced;
}

function DesktopHeroCarousel({ slideDeck }: DesktopHeroCarouselProps) {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  // Auto-rotation stops when the visitor pauses it, while they hover or focus the
  // hero, and entirely for visitors who prefer reduced motion (WCAG 2.2.2).
  const [userPaused, setUserPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();
  const isPlaying = !userPaused && !interacting && !prefersReducedMotion;

  // Reset to the first slide whenever the deck itself changes (new data load).
  useEffect(() => {
    setCurrentSlideIndex(0);
  }, [slideDeck]);

  // Every index change, automatic or manual, starts a full rotation, so a deliberate
  // selection is never immediately overridden. Pausing keeps the time left, which keeps
  // the timer in step with the progress bar when it resumes.
  const remainingMs = useRef(ROTATION_MS);
  useEffect(() => {
    remainingMs.current = ROTATION_MS;
  }, [currentSlideIndex]);

  useEffect(() => {
    if (slideDeck.length <= 1 || !isPlaying) {
      return;
    }

    const startedAt = performance.now();
    const timer = setTimeout(() => {
      setCurrentSlideIndex((prevIndex) => (prevIndex + 1) % slideDeck.length);
    }, remainingMs.current);

    return () => {
      clearTimeout(timer);
      remainingMs.current = Math.max(0, remainingMs.current - (performance.now() - startedAt));
    };
  }, [currentSlideIndex, slideDeck.length, isPlaying]);

  const activeIndex = currentSlideIndex % slideDeck.length;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured properties"
      onMouseEnter={() => setInteracting(true)}
      onMouseLeave={() => setInteracting(false)}
      onFocus={() => setInteracting(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setInteracting(false);
        }
      }}
      className={`relative hidden w-full flex-1 flex-col overflow-hidden md:flex ${DESKTOP_HERO_MIN_HEIGHT}`}
    >
      <div className="absolute inset-0 bg-brand-dark-light" aria-hidden="true" />
      {slideDeck.map((slide, index) => {
        const isActive = index === activeIndex;
        const backgroundSrc =
          slide?.imageUrl && slide.imageUrl.trim() !== '' ? slide.imageUrl : PLACEHOLDER_IMAGE;

        return (
          <div
            key={slide.id || `slide-${index}`}
            aria-hidden={!isActive}
            className={`absolute inset-0 overflow-hidden transition-opacity duration-[600ms] ease-in-out ${
              isActive ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Image
              src={backgroundSrc}
              alt={slide.title || 'Commercial property'}
              fill
              priority={index === 0}
              sizes="100vw"
              className={`absolute inset-0 h-full w-full object-cover transition-transform ease-linear ${
                isActive
                  ? 'scale-105 duration-[12000ms]'
                  : 'scale-100 delay-[600ms] duration-0'
              }`}
              unoptimized
              fallbackSrc={PLACEHOLDER_IMAGE}
            />
          </div>
        );
      })}

      <div className="absolute inset-0 z-10 bg-[linear-gradient(90deg,rgba(10,10,12,0.9)_0%,rgba(10,10,12,0.55)_28%,rgba(10,10,12,0.3)_60%,rgba(10,10,12,0.4)_100%)]" />
      <div
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/55 via-black/5 to-transparent"
        aria-hidden="true"
      />
      {/* Soft top vignette so the navbar always has legible contrast, without a visible
          seam — fades gradually over a tall distance rather than a hard-edged band. */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-80 bg-gradient-to-b from-black/60 via-black/15 to-transparent"
        aria-hidden="true"
      />

      <DesktopHeroBrandContent />
      <HeroIndexBar
        slideDeck={slideDeck}
        activeIndex={activeIndex}
        rotationMs={ROTATION_MS}
        onSelect={setCurrentSlideIndex}
        isPlaying={isPlaying}
        canPlay={!prefersReducedMotion}
        userPaused={userPaused}
        onTogglePlay={() => setUserPaused((paused) => !paused)}
      />
    </section>
  );
}

function DesktopDefaultHero() {
  return (
    <section
      className={`relative hidden w-full flex-1 flex-col overflow-hidden md:flex ${DESKTOP_HERO_MIN_HEIGHT}`}
    >
      <div className="absolute inset-0 bg-brand-dark-light" aria-hidden="true" />
      <Image
        src={PLACEHOLDER_IMAGE}
        alt="Commercial property entrance"
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 z-0 h-full w-full object-cover"
        unoptimized
        fallbackSrc={PLACEHOLDER_IMAGE}
      />
      <div className="absolute inset-0 z-10 bg-[linear-gradient(90deg,rgba(10,10,12,0.9)_0%,rgba(10,10,12,0.55)_28%,rgba(10,10,12,0.3)_60%)]" />
      <div
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/40 via-transparent to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-80 bg-gradient-to-b from-black/60 via-black/15 to-transparent"
        aria-hidden="true"
      />
      <DesktopHeroBrandContent />
    </section>
  );
}

type HeroSliderProps = {
  slides: Property[];
};

/** Desktop-only hero carousel. Mobile hero is composed separately via MobileHeroSection. */
export default function HeroSlider({ slides }: HeroSliderProps) {
  const slideDeck = useMemo(() => sortSlideDeck(slides), [slides]);

  if (slideDeck.length === 0) {
    return <DesktopDefaultHero />;
  }

  return <DesktopHeroCarousel slideDeck={slideDeck} />;
}
