import Link from 'next/link';

type CtaBannerProps = {
  overline: string;
  heading: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
};

export function CtaBanner({ overline, heading, body, ctaLabel, ctaHref }: CtaBannerProps) {
  return (
    <section className="hidden bg-brand-blue-dark py-20 md:block lg:py-24">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-end lg:px-8">
        <div className="max-w-2xl">
          <div className="divider-gold" />
          <p className="mt-6 text-xs font-semibold uppercase tracking-luxury text-brand-gold">
            {overline}
          </p>
          <h2 className="mt-3 font-sans text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            {heading}
          </h2>
          <p className="mt-4 text-white/75">{body}</p>
        </div>
        <Link href={ctaHref} className="btn-gold shrink-0">
          {ctaLabel}
        </Link>
      </div>
    </section>
  );
}
