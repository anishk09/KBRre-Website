const THESIS_STATEMENT =
  'KBR Real Estate Group acquires, operates, and develops commercial and residential real ' +
  'estate across Northwest Arkansas, Oklahoma, and New Jersey. Every property is managed ' +
  'directly rather than handed off to a third party, and the portfolio spans retail ' +
  'centers, self-storage, residential holdings, and ground-up development.';

export function ThesisSection() {
  return (
    <section className="hidden bg-brand-alabaster py-24 md:block lg:py-32">
      <div className="mx-auto max-w-7xl border-t border-brand-dark/10 px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-l border-brand-dark/10 pl-8 pt-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-gold-ink">
              01 / Stewardship &amp; Thesis
            </p>
          </div>
          <div className="lg:col-span-8">
            <p className="font-serif text-2xl font-medium leading-snug tracking-tight text-brand-blue-dark sm:text-3xl lg:text-4xl">
              {THESIS_STATEMENT}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
