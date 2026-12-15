'use client';

import Image from '@/components/ui/safe-image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

import { PropertyImageFallback } from '@/components/properties/property-image-fallback';
import { buildPropertyInquiryUrl } from '@/lib/contact-url';
import { useScrollLock } from '@/lib/use-scroll-lock';
import type { Property } from '@/types/property';

type DealRoomDrawerProps = {
  property: Property | null;
  onClose: () => void;
};

export function DealRoomDrawer({ property, onClose }: DealRoomDrawerProps) {
  const isOpen = Boolean(property);
  const [mounted, setMounted] = useState(false);

  // The last property stays rendered while the drawer slides out, so it never closes empty.
  const [shown, setShown] = useState(property);
  if (property && property !== shown) setShown(property);

  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setMounted(true), []);
  useScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key !== 'Tab') return;

      const focusable = panelRef.current?.querySelectorAll<HTMLElement>('a[href], button');
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (event.shiftKey ? active === first : active === last) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (!panelRef.current?.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    const trigger = document.activeElement as HTMLElement | null;
    closeRef.current?.focus({ preventScroll: true });

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      trigger?.focus({ preventScroll: true });
    };
  }, [isOpen, onClose]);

  const metrics = shown
    ? [
        shown.sqFt > 0
          ? { label: 'Building Size', value: `${shown.sqFt.toLocaleString()} sq ft` }
          : null,
        shown.status ? { label: 'Status', value: shown.status } : null,
      ].filter((metric): metric is { label: string; value: string } => metric !== null)
    : [];

  if (!mounted) return null;

  // Portaled so the drawer sits above the sticky header instead of beneath it.
  return createPortal(
    <div
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-50 transition-[visibility] ${
        isOpen ? 'visible duration-0' : 'pointer-events-none invisible duration-200'
      }`}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-brand-dark/60 backdrop-blur-sm transition-opacity ease-out-strong ${
          isOpen ? 'opacity-100 duration-300' : 'opacity-0 duration-200'
        }`}
      />

      {/* Panel */}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={shown ? `Quick view of ${shown.title}` : 'Quick view'}
        className={`absolute inset-y-0 right-0 flex w-full max-w-md flex-col overflow-y-auto overscroll-contain border-l border-brand-dark/10 bg-white shadow-2xl transition-transform ease-drawer ${
          isOpen ? 'translate-x-0 duration-300' : 'translate-x-full duration-200'
        }`}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-none border border-brand-dark/10 bg-white text-brand-blue-dark transition-colors duration-200 hover:border-brand-gold hover:text-brand-gold"
        >
          <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.5} stroke="currentColor" className="h-5 w-5" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
          </svg>
        </button>

        {shown && (
          <>
            <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-brand-dark">
              {shown.imageUrl ? (
                <>
                  <Image
                    key={shown.id}
                    src={shown.imageUrl}
                    alt={shown.title}
                    fill
                    className="object-cover"
                    sizes="448px"
                    unoptimized
                  />
                  <div className="image-scrim" aria-hidden="true" />
                </>
              ) : (
                <PropertyImageFallback type={shown.type} />
              )}
            </div>

            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-gold-ink">
                {shown.type || 'Asset'}
              </p>
              <h3 className="mt-2 font-serif text-2xl font-medium tracking-tight text-brand-blue-dark">
                {shown.title}
              </h3>
              <p className="mt-2 text-sm text-brand-dark/60">
                {[shown.street, shown.city, shown.state].filter(Boolean).join(', ')}
              </p>

              {metrics.length > 0 && (
                <div className="mt-6 grid grid-cols-2 gap-4 border-t border-brand-dark/10 pt-6">
                  {metrics.map((metric) => (
                    <div key={metric.label}>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-gold-ink">
                        {metric.label}
                      </p>
                      <p className="mt-1 text-sm font-medium tabular-nums text-brand-dark">
                        {metric.value}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-auto flex flex-col gap-3 pt-8">
                <Link href={buildPropertyInquiryUrl(shown)} className="btn-primary w-full text-center">
                  Inquire About This Asset
                </Link>
                <Link
                  href={`/properties/${shown.id}`}
                  className="text-center text-sm font-medium uppercase tracking-luxury text-brand-blue transition-colors duration-200 hover:text-brand-gold"
                >
                  See Full Details
                </Link>
              </div>
            </div>
          </>
        )}
      </div>
    </div>,
    document.body,
  );
}
