/**
 * Investment Strategy content. Adapted from the Nov 2026 redesign brief, rewritten
 * in KBR's own voice (owner-operator, reinvested capital, long hold).
 *
 * Deliberately omitted until management confirms them: target deal sizes,
 * return thresholds, and named target markets beyond where KBR already owns.
 */

export const STRATEGY_INTRO = {
  overline: 'Investment Strategy',
  title: 'A Disciplined Approach',
  lead:
    'We pursue assets where hands-on ownership, operational improvement, and patient capital can create value that lasts. Every acquisition is underwritten to be held, operated, and improved by our own team.',
};

export type LifecycleStage = {
  number: string;
  title: string;
  summary: string;
  detail: string;
};

export const LIFECYCLE: LifecycleStage[] = [
  {
    number: '01',
    title: 'Identify',
    summary: 'Market research and opportunity sourcing',
    detail:
      'We source opportunities in markets we know first-hand, through brokers, owners, and our own relationships, focusing on locations with durable fundamentals.',
  },
  {
    number: '02',
    title: 'Evaluate',
    summary: 'Underwriting and due diligence',
    detail:
      'Each deal is underwritten on in-place cash flow and a realistic operating plan, with property-level diligence on condition, tenancy, and entitlements.',
  },
  {
    number: '03',
    title: 'Acquire',
    summary: 'Strategic acquisition and capital deployment',
    detail:
      'We fund growth from reinvested operating profit rather than outside investors, which lets us move decisively and stay selective.',
  },
  {
    number: '04',
    title: 'Enhance',
    summary: 'Leasing, repositioning, and redevelopment',
    detail:
      'Our team manages directly: re-tenanting, capital improvements, and unlocking pad sites and surplus land for development.',
  },
  {
    number: '05',
    title: 'Optimize',
    summary: 'Cash flow, performance, and long-term value',
    detail:
      'We hold for the long term, continuously improving operations so each asset contributes steady income and appreciation.',
  },
];

export type CriteriaRow = {
  assetClass: string;
  focus: string;
};

export const ACQUISITION_CRITERIA: CriteriaRow[] = [
  { assetClass: 'Retail', focus: 'Regional malls, shopping centers, and single-tenant net-lease (NNN) properties' },
  { assetClass: 'Office', focus: 'Single- and multi-tenant commercial buildings and office condominiums' },
  { assetClass: 'Hospitality', focus: 'Hotels, restaurants, and hospitality-oriented real estate' },
  { assetClass: 'Industrial', focus: 'Warehouse and self-storage facilities' },
  { assetClass: 'Land', focus: 'Commercial pad sites and residential development land' },
  { assetClass: 'Special Situations', focus: 'Value-add, repositioning, and under-managed assets' },
];

export type Principle = {
  title: string;
  body: string;
};

export const OWNER_OPERATOR_PRINCIPLES: Principle[] = [
  {
    title: 'Owner-Operated',
    body: 'We manage our properties directly rather than through third parties, so decisions are made by the people closest to the asset.',
  },
  {
    title: 'Self-Funded Growth',
    body: 'Expansion is financed from reinvested operating profit, keeping us selective and free of outside capital timelines.',
  },
  {
    title: 'Long-Term Hold',
    body: 'We buy to own. Our horizon is measured in decades, not exit windows.',
  },
];
