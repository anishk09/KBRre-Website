import type { Metadata } from 'next';

import { InteriorPageShell } from '@/components/layout/interior-page-shell';
import { MobileCtaBar } from '@/components/layout/mobile-cta-bar';
import { MobileAppRail } from '@/components/mobile/mobile-app-rail';
import {
  MobilePipelineSnapRail,
  PipelinePortfolioGrid,
} from '@/components/properties/property-portfolio-grid';
import { fetchPipeline } from '@/lib/fetch-listings';
import type { Property } from '@/types/property';

export const metadata: Metadata = {
  title: 'Development Pipeline',
  description:
    'Proposed developments from KBR Real Estate Group, including the Shawnee Mall pad sites and residential subdivisions in Texas and Arkansas.',
  alternates: { canonical: '/pipeline' },
};

export const dynamic = 'force-dynamic';

const PIPELINE_INTRO =
  'Proposed projects in planning, entitlement, or pre-development. Renderings, site plans, and tenant concepts are preliminary and subject to change.';

type PipelinePageContentProps = {
  projects: Property[];
};

function PipelinePageContent({ projects }: PipelinePageContentProps) {
  return (
    <InteriorPageShell>
      <MobileAppRail>
        <MobilePipelineSnapRail projects={projects} />
      </MobileAppRail>

      <section className="mx-auto hidden max-w-7xl px-4 py-24 sm:px-6 lg:px-8 md:block">
        <div className="divider-gold" />
        <p className="mt-6 font-sans text-xs font-semibold uppercase tracking-widest text-brand-gold-ink">
          Future Developments
        </p>
        <h1 className="mt-3 font-serif text-4xl font-bold tracking-tight text-brand-dark md:text-5xl">
          Development Pipeline
        </h1>
        <p className="mt-4 max-w-2xl text-brand-dark/70">{PIPELINE_INTRO}</p>
        {projects.length > 0 && (
          <p className="mt-4 text-xs font-semibold uppercase tracking-luxury tabular-nums text-brand-gold-ink">
            {projects.length} Proposed {projects.length === 1 ? 'Project' : 'Projects'}
          </p>
        )}

        <PipelinePortfolioGrid projects={projects} />
      </section>

      <MobileCtaBar href="/contact#contact-form" label="Request Details" />
    </InteriorPageShell>
  );
}

export default async function PipelinePage() {
  try {
    const projects = await fetchPipeline();
    return <PipelinePageContent projects={projects} />;
  } catch (error) {
    console.error('Server-side pipeline fetch failed:', error);
    return <PipelinePageContent projects={[]} />;
  }
}
