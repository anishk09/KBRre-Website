import type { ReactNode } from 'react';

type PageHeaderProps = {
  overline: string;
  title: string;
  lead?: string;
  children?: ReactNode;
};

/** Editorial page opener shared by interior pages. */
export function PageHeader({ overline, title, lead, children }: PageHeaderProps) {
  return (
    <section className="border-b border-brand-dark/10 bg-brand-alabaster">
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 md:pb-24 md:pt-24 lg:px-8">
        <div className="divider-gold" />
        <p className="heading-overline mt-6">{overline}</p>
        <h1 className="heading-display mt-3 max-w-4xl">{title}</h1>
        {lead && (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-brand-dark/75 md:text-xl">{lead}</p>
        )}
        {children && <div className="mt-10 flex flex-wrap gap-4">{children}</div>}
      </div>
    </section>
  );
}
