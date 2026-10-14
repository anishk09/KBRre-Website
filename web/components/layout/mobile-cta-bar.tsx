type MobileCtaBarProps = {
  href: string;
  label: string;
};

/**
 * Mobile-only sticky conversion bar. Immersive snap panels anchor copy at
 * bottom-24 so it clears this bar above the native home-indicator zone.
 */
export function MobileCtaBar({ href, label }: MobileCtaBarProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 w-full max-w-full overflow-x-hidden border-t border-brand-dark/10 bg-brand-alabaster/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden">
      <div className="p-3">
        <a
          href={href}
          className="block w-full rounded-none bg-brand-blue-dark py-4 text-center font-sans text-sm font-semibold uppercase tracking-wide text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-brand-gold hover:text-brand-blue-dark active:scale-[0.97]"
        >
          {label}
        </a>
      </div>
    </div>
  );
}
