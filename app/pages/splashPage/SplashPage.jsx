import React from 'react';
import { Link } from 'react-router-dom';

const FEATURES = [
  { label: 'Custom scoring', body: 'Define your own stats, metrics and standings rules for any sport.' },
  { label: 'Member approvals', body: 'Invite players, assign captains and approve who joins each season.' },
  { label: 'Live scoring', body: 'Keep score in real time and watch leaderboards update as you play.' },
];

/**
 * Landing page for the app
 */
export default function SplashPage() {
  return (
    <div className="min-h-full w-full bg-canvas">
      <main className="mx-auto flex w-full max-w-full flex-col gap-6 px-4 py-6 sm:py-10">
        <section className="relative overflow-hidden rounded-hero border border-line bg-white p-6 shadow-card sm:p-12">
          <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-brand/10 blur-3xl" />
          <div className="relative flex flex-col items-start gap-8 md:flex-row md:items-center">
            <div className="flex-1">
              <span className="chip bg-brand-soft text-brand">Rec League Nation · RLN</span>
              <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl">
                Play, organize, and follow community leagues
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
                Built for any sport, with fully customizable scoring rules, player stats, season standings,
                member approvals and live game scorekeeping.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  className="rounded-xl bg-brand px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-brand transition-colors hover:bg-brand-hover"
                  to="/register">
                  Get started
                </Link>
                <Link
                  className="rounded-xl border border-line bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-ink shadow-sm transition-colors hover:bg-slate-50"
                  to="/login">
                  Log in
                </Link>
              </div>
            </div>
            <img alt="Rec League Nation" className="w-full max-w-xs self-center rounded-card md:w-72" src="./logo-soft-level.png" />
          </div>
        </section>
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {FEATURES.map(feature => (
            <div className="rounded-card border border-line border-l-4 border-l-brand bg-white p-5 shadow-card" key={feature.label}>
              <div className="eyebrow">{feature.label}</div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{feature.body}</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  )
}
