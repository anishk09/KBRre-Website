function BuildingIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.25} stroke="currentColor" className="h-10 w-10 sm:h-12 sm:w-12" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 21V5.75A1.75 1.75 0 0 1 5.75 4h6.5A1.75 1.75 0 0 1 14 5.75V21M4 21h16M14 21V11.75A1.75 1.75 0 0 1 15.75 10h2.5A1.75 1.75 0 0 1 20 11.75V21" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M7.25 7.5h2M7.25 11h2M7.25 14.5h2" />
    </svg>
  );
}

function HouseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.25} stroke="currentColor" className="h-10 w-10 sm:h-12 sm:w-12" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 11.5 12 4l8 7.5M6 10v10h12V10" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M10 20v-6h4v6" />
    </svg>
  );
}

function StorageIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.25} stroke="currentColor" className="h-10 w-10 sm:h-12 sm:w-12" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.5 8.5 12 4l8.5 4.5V18L12 22l-8.5-4.5Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.5 8.5 12 13l8.5-4.5M12 13v9" />
    </svg>
  );
}

function pickIcon(type?: string) {
  const normalized = (type || '').toLowerCase();
  if (normalized.includes('storage')) return StorageIcon;
  if (normalized.includes('resid') || normalized.includes('home') || normalized.includes('house')) {
    return HouseIcon;
  }
  return BuildingIcon;
}

type PropertyImageFallbackProps = {
  type?: string;
  className?: string;
};

/**
 * Shared "no photo yet" treatment — an architectural blueprint-grid texture with a
 * context-aware line icon, standing in for a missing property photo without reading
 * as a broken/error state.
 */
export function PropertyImageFallback({ type, className = '' }: PropertyImageFallbackProps) {
  const Icon = pickIcon(type);

  return (
    <div className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-brand-dark ${className}`}>
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent, transparent 23px, rgba(197,168,128,0.9) 23px, rgba(197,168,128,0.9) 24px), repeating-linear-gradient(90deg, transparent, transparent 23px, rgba(197,168,128,0.9) 23px, rgba(197,168,128,0.9) 24px)',
        }}
        aria-hidden="true"
      />
      <div className="relative text-brand-gold/70">
        <Icon />
      </div>
      <p aria-hidden="true" className="relative mt-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-white/50">
        {type?.trim() || 'KBR Real Estate Group'}
      </p>
    </div>
  );
}
