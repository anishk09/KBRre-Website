import type { PortfolioMetric } from '@/lib/portfolio-stats';

export function MetricsStrip({ metrics }: { metrics: PortfolioMetric[] }) {
  if (metrics.length === 0) {
    return null;
  }

  return (
    <section className="hidden bg-brand-dark py-20 md:block lg:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-2 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="border-l border-white/10 px-6 py-6 first:border-l-0 lg:py-0"
          >
            <p
              className={`break-words font-serif font-semibold tabular-nums leading-tight tracking-tight text-white ${
                metric.value.length > 64 ? 'text-xl' : 'text-2xl lg:text-3xl'
              }`}
            >
              {metric.value}
            </p>
            <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/50">
              {metric.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
