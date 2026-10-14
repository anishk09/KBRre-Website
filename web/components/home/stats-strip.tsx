export type Stat = {
  value: string;
  label: string;
};

export function StatsStrip({ stats }: { stats: Stat[] }) {
  const visible = stats.filter((stat) => stat.value && stat.value !== '0');

  if (visible.length === 0) {
    return null;
  }

  return (
    <section className="hidden border-y border-brand-blue/10 bg-white md:block">
      <div className="mx-auto grid max-w-7xl grid-cols-4 gap-x-6 px-4 py-14 sm:px-6 lg:px-8">
        {visible.map((stat) => (
          <div key={stat.label} className="border-l border-brand-blue/10 pl-6 first:border-l-0">
            <p className="font-serif text-3xl font-semibold tabular-nums text-brand-blue-dark lg:text-4xl">
              {stat.value}
            </p>
            <p className="mt-2 text-xs font-semibold uppercase tracking-luxury text-brand-dark/60">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
