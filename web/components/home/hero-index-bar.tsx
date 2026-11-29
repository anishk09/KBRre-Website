import Link from 'next/link';
import { useEffect, useRef } from 'react';

import type { Property } from '@/types/property';

type HeroIndexBarProps = {
  slideDeck: Property[];
  activeIndex: number;
  rotationMs: number;
  onSelect: (index: number) => void;
  isPlaying: boolean;
  /** False when the visitor prefers reduced motion: no autoplay, no toggle. */
  canPlay: boolean;
  userPaused: boolean;
  onTogglePlay: () => void;
};

function formatGlaStatus(slide: Property): string {
  const parts = [
    slide.sqFt > 0 ? `${slide.sqFt.toLocaleString()} SF` : null,
    slide.status || null,
  ].filter(Boolean);

  return parts.join(' · ');
}

function ChevronIcon({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth={1.5}
      stroke="currentColor"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d={direction === 'left' ? 'M15 19l-7-7 7-7' : 'M9 5l7 7-7 7'}
      />
    </svg>
  );
}

export function HeroIndexBar({
  slideDeck,
  activeIndex,
  rotationMs,
  onSelect,
  isPlaying,
  canPlay,
  userPaused,
  onTogglePlay,
}: HeroIndexBarProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const columnRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeSlide = slideDeck[activeIndex];

  // Keep the active column scrolled into view as the hero auto-rotates, so the
  // progress hairline is never advancing on a column scrolled out of sight.
  // Scrolls only this strip's own container (never `scrollIntoView`, which would
  // also scroll the page vertically if the hero happens to be off-screen).
  useEffect(() => {
    const container = scrollRef.current;
    const target = columnRefs.current[activeIndex];
    if (!container || !target) return;

    const containerRect = container.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const isVisible = targetRect.left >= containerRect.left && targetRect.right <= containerRect.right;

    if (!isVisible) {
      const offset =
        targetRect.left -
        containerRect.left +
        container.scrollLeft -
        (container.clientWidth - target.clientWidth) / 2;
      container.scrollTo({ left: Math.max(0, offset), behavior: 'smooth' });
    }
  }, [activeIndex]);

  if (!activeSlide) {
    return null;
  }

  const glaStatus = formatGlaStatus(activeSlide);

  const scrollByColumns = (direction: 1 | -1) => {
    const container = scrollRef.current;
    if (!container) return;
    container.scrollBy({ left: direction * container.clientWidth * 0.8, behavior: 'smooth' });
  };

  return (
    <div className="absolute inset-x-0 bottom-0 z-20 border-t border-white/15 bg-brand-dark/40 backdrop-blur-sm">
      {/* Telemetry plaque */}
      <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-4 px-4 pb-5 pt-5 sm:px-6 lg:px-8">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-gold">
            {String(activeIndex + 1).padStart(2, '0')} / {activeSlide.type || 'Asset'}
          </p>
          <p
            aria-live="polite"
            className="mt-1.5 truncate font-sans text-lg font-semibold tracking-tight text-white sm:text-xl"
          >
            {activeSlide.title || 'KBR Holding'}
          </p>
          <p className="mt-1 text-xs uppercase tracking-wider text-white/60">
            {[activeSlide.city, activeSlide.state].filter(Boolean).join(', ')}
            {glaStatus ? ` · ${glaStatus}` : ''}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-6">
        {canPlay && slideDeck.length > 1 && (
          <button
            type="button"
            onClick={onTogglePlay}
            aria-pressed={userPaused}
            aria-label={userPaused ? 'Resume slideshow' : 'Pause slideshow'}
            className="flex h-11 w-11 items-center justify-center border border-white/25 text-white/80 transition-colors duration-300 hover:border-brand-gold hover:text-brand-gold"
          >
            {userPaused ? (
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14Z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
              </svg>
            )}
          </button>
        )}
        <Link
          href={`/properties/${activeSlide.id}`}
          className="shrink-0 text-xs font-semibold uppercase tracking-[0.22em] text-white transition-colors duration-300 hover:text-brand-gold"
        >
          View Property →
        </Link>
        </div>
      </div>

      {/* Editorial index columns — horizontally scrollable so any number of
          properties stays reachable instead of silently overflowing the viewport. */}
      <div className="flex w-full items-stretch border-t border-white/10">
        {slideDeck.length > 1 && (
          <button
            type="button"
            onClick={() => scrollByColumns(-1)}
            aria-label="Previous properties"
            className="hidden shrink-0 items-center border-r border-white/10 px-3 text-white/50 transition-colors duration-300 hover:text-brand-gold sm:flex"
          >
            <ChevronIcon direction="left" />
          </button>
        )}

        <div
          ref={scrollRef}
          className="snap-carousel flex flex-1 overflow-x-auto scroll-smooth"
        >
          {slideDeck.map((slide, index) => {
            const isActive = index === activeIndex;

            return (
              <button
                key={slide.id || index}
                ref={(el) => {
                  columnRefs.current[index] = el;
                }}
                type="button"
                onMouseEnter={() => onSelect(index)}
                onFocus={() => onSelect(index)}
                onClick={() => onSelect(index)}
                className="relative w-[180px] shrink-0 border-l border-white/10 px-3 py-3 text-left first:border-l-0 sm:w-[220px] sm:px-5 sm:py-4"
              >
                {isActive && (
                  <span
                    key={`${activeIndex}-${isPlaying}`}
                    aria-hidden="true"
                    className="absolute left-0 top-0 h-[2px] bg-brand-gold [animation:hero-index-progress_linear_forwards]"
                    style={{
                      animationDuration: `${rotationMs}ms`,
                      animationPlayState: isPlaying ? 'running' : 'paused',
                    }}
                  />
                )}
                <p
                  className={`truncate text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors duration-300 sm:text-xs ${
                    isActive ? 'text-brand-gold' : 'text-white/50'
                  }`}
                >
                  {String(index + 1).padStart(2, '0')} / {slide.title}
                  {slide.state ? ` · ${slide.state}` : ''}
                </p>
              </button>
            );
          })}
        </div>

        {slideDeck.length > 1 && (
          <button
            type="button"
            onClick={() => scrollByColumns(1)}
            aria-label="Next properties"
            className="hidden shrink-0 items-center border-l border-white/10 px-3 text-white/50 transition-colors duration-300 hover:text-brand-gold sm:flex"
          >
            <ChevronIcon direction="right" />
          </button>
        )}
      </div>
    </div>
  );
}
