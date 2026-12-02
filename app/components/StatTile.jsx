import React from 'react';

const ACCENTS = {
  brand: 'border-l-brand',
  blue: 'border-l-blue-500',
  slate: 'border-l-slate-400',
  emerald: 'border-l-emerald-500',
};

/**
 * Small KPI tile with an accent bar on the left.
 *
 *   <StatTile label="Active leagues" value={3} />
 */
const StatTile = ({ accent = 'brand', label, loading, value }) => (
  <div className={`rounded-2xl border border-line border-l-4 ${ACCENTS[accent] ?? ACCENTS.brand} bg-surface-muted px-5 py-4`}>
    <div className="eyebrow">{label}</div>
    {loading ? (
      <div className="mt-2 h-7 w-10 animate-pulse rounded-md bg-slate-200" />
    ) : (
      <div className="mt-1 font-display text-3xl font-extrabold tracking-tight text-ink">{value}</div>
    )}
  </div>
);

export default StatTile;
