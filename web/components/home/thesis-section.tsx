import { siteConfig } from '@/data/site-config';

const THESIS_STATEMENT =
  'KBR Real Estate Group is a privately held real estate company that acquires, repositions, ' +
  'develops, and directly manages a diversified portfolio of commercial and residential property.';

const THESIS_DETAIL =
  'Our holdings span regional shopping centers, office, hospitality, industrial, land, and ' +
  'residential assets across Northwest Arkansas, Oklahoma, New Jersey, and select markets beyond. ' +
  'Every property is operated by our own team, financed by reinvested profit, and held for the long term.';

export function ThesisSection() {
  return (
    <section className="hidden bg-white py-24 md:block lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="heading-overline">01 / Who We Are</p>
            <p className="mt-6 text-[11px] font-semibold uppercase leading-loose tracking-[0.22em] text-brand-dark/50">
              {siteConfig.descriptor.map((item) => (
                <span key={item} className="block">
                  {item}
                </span>
              ))}
            </p>
          </div>
          <div className="lg:col-span-8">
            <p className="font-serif text-2xl font-medium leading-snug tracking-tight text-brand-blue-dark sm:text-3xl lg:text-4xl">
              {THESIS_STATEMENT}
            </p>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-brand-dark/70">{THESIS_DETAIL}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
