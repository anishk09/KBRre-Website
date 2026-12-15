'use client';

import { useState } from 'react';

const ALL = 'All';

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth={1.5}
      stroke="currentColor"
      className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ease-out-strong ${open ? 'rotate-90' : ''}`}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="m9 5 7 7-7 7" />
    </svg>
  );
}

function FilterGroup({
  label,
  options,
  selected,
  onSelect,
}: {
  label: string;
  options: string[];
  selected: string;
  onSelect: (value: string) => void;
}) {
  if (options.length === 0) {
    return null;
  }

  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-gold-ink">
        {label}
      </p>
      <div className="mt-2 flex flex-wrap gap-x-1 gap-y-2">
        {[ALL, ...options].map((option) => {
          const isActive = option === selected;
          return (
            <button
              key={option}
              type="button"
              onClick={() => onSelect(option)}
              aria-pressed={isActive}
              className={`border-b-2 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors duration-200 ${
                isActive
                  ? 'border-brand-gold text-brand-blue-dark'
                  : 'border-transparent text-brand-dark/70 hover:text-brand-blue-dark'
              }`}
            >
              {option === ALL ? `All ${label}` : option}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export type CatalogFiltersProps = {
  markets: string[];
  assetClasses: string[];
  selectedMarket: string;
  selectedAssetClass: string;
  onSelectMarket: (value: string) => void;
  onSelectAssetClass: (value: string) => void;
};

export { ALL as CATALOG_FILTER_ALL };

export function CatalogFilters({
  markets,
  assetClasses,
  selectedMarket,
  selectedAssetClass,
  onSelectMarket,
  onSelectAssetClass,
}: CatalogFiltersProps) {
  const [open, setOpen] = useState(false);

  if (markets.length === 0 && assetClasses.length === 0) {
    return null;
  }

  return (
    <div className="border-b border-brand-dark/10 pb-6">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-brand-blue-dark transition-colors duration-200 hover:text-brand-gold-ink"
      >
        <ChevronIcon open={open} />
        Markets &amp; Assets
      </button>

      <div
        className={`grid transition-[grid-template-rows] duration-200 ease-out-strong ${
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div
          className={`overflow-hidden transition-[visibility] duration-200 ${open ? 'visible' : 'invisible'}`}
        >
          <div className="flex flex-col gap-6 pt-5 sm:flex-row sm:flex-wrap sm:gap-10">
            <FilterGroup
              label="Markets"
              options={markets}
              selected={selectedMarket}
              onSelect={onSelectMarket}
            />
            <FilterGroup
              label="Assets"
              options={assetClasses}
              selected={selectedAssetClass}
              onSelect={onSelectAssetClass}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
