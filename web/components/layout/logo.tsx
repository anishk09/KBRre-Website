type LogoProps = {
  /** 'light' for use over a dark/transparent surface (e.g. the home hero). */
  variant?: 'dark' | 'light';
  className?: string;
};

export function Logo({ variant = 'dark', className = '' }: LogoProps) {
  const wordmarkInk = variant === 'light' ? 'text-white' : 'text-brand-dark';
  const subInk = variant === 'light' ? 'text-white/65' : 'text-brand-dark/50';

  return (
    <div className={`flex items-center gap-3 min-[375px]:gap-3.5 ${className}`}>
      {/* Fixed-contrast monogram seal — owns its own obsidian background and a bronze
          hairline ring, so it reads as a deliberate mark and never washes out regardless
          of what surface the navbar is sitting on. */}
      <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center gap-1.5 border border-brand-gold/50 bg-brand-dark sm:h-14 sm:w-14 md:h-16 md:w-16">
        <span className="font-serif text-base font-bold tracking-tighter text-white sm:text-lg md:text-xl">
          KBR
        </span>
        <span className="h-[2px] w-6 bg-brand-gold sm:w-7" />
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={`whitespace-nowrap text-sm font-bold uppercase tracking-[0.06em] min-[375px]:text-base min-[375px]:tracking-[0.16em] sm:text-lg sm:tracking-[0.16em] md:text-xl ${wordmarkInk}`}
        >
          Real Estate Group
        </span>
        <span className={`mt-2 text-[11px] font-semibold uppercase tracking-[0.34em] sm:text-[11px] ${subInk}`}>
          Est. 2018
        </span>
      </div>
    </div>
  );
}
