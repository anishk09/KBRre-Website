type Value = {
  title: string;
  description: string;
};

const VALUES: Value[] = [
  {
    title: 'Integrity',
    description: 'Founded on absolute integrity: the same standard that guided our first deal still guides every one since.',
  },
  {
    title: 'Sweat Equity',
    description: 'A hands-on approach, not a corporate high-rise. We know our properties because we work on them directly.',
  },
  {
    title: 'Community-Minded',
    description: 'Real estate is about the tangible quality of a space and the community it serves, not just the asset on paper.',
  },
  {
    title: 'Steady Growth',
    description: 'We reinvest operating profit rather than raise outside capital, expanding the portfolio on our own schedule.',
  },
];

export function ValuesGrid() {
  return (
    <section className="mt-20 md:mt-28">
      <p className="heading-overline">What We Value</p>
      <h2 className="mt-3 font-sans text-2xl font-semibold tracking-tight text-brand-blue-dark md:text-3xl">
        Principles Behind the Portfolio
      </h2>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {VALUES.map((value) => (
          <div key={value.title} className="card-premium p-6">
            <h3 className="font-sans text-base font-semibold tracking-tight text-brand-blue-dark">
              {value.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-brand-dark/70">
              {value.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
