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
          className="btn-primary w-full py-4 text-center tracking-wide"
        >
          {label}
        </a>
      </div>
    </div>
  );
}
