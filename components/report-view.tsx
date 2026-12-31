'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { TiltCard } from '@/components/tilt-card';
import { motion } from 'framer-motion';
import { ArrowRight, RotateCcw } from 'lucide-react';
import type { Inputs, Result } from '@/lib/score';

type Stored = {
  brand: string;
  website: string;
  inputs: Inputs;
  result: Result;
  d2cSplit: { awareness: number | null; sales: number | null; retargeting: number | null } | null;
};

const BAND_TONE: Record<Result['band'], string> = {
  Excellent: 'text-good',
  Good: 'text-good',
  Fair: 'text-warn',
  Poor: 'text-bad',
  Critical: 'text-bad',
};

export function ReportView() {
  const [data, setData] = useState<Stored | null | 'missing'>(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem('ahc-report');
      setData(raw ? (JSON.parse(raw) as Stored) : 'missing');
    } catch {
      setData('missing');
    }
  }, []);

  if (data === null) return <div className="min-h-[60vh]" aria-busy="true" />;

  if (data === 'missing') {
    return (
      <section className="mx-auto max-w-[760px] px-5 py-24 text-center md:px-10">
        <h1 className="text-[40px] font-semibold tracking-[-0.03em]">No report yet</h1>
        <p className="mt-4 text-ink-3">Run the free check first. It takes about two minutes.</p>
        <Link href="/check/" className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-navy px-6 text-[15px] font-medium text-white ring-1 ring-white/10">
          Start the free check <ArrowRight className="size-4" aria-hidden />
        </Link>
      </section>
    );
  }

  const { brand, inputs, result: r, d2cSplit } = data;
  const d2cRows = d2cSplit
    ? [
        { label: 'Brand awareness', value: d2cSplit.awareness },
        { label: 'Sales', value: d2cSplit.sales },
        { label: 'Retargeting', value: d2cSplit.retargeting },
      ]
    : null;
  const d2cTotal = d2cRows ? d2cRows.reduce((a, b) => a + (b.value ?? 0), 0) : 0;
  const radius = 88;
  const circ = 2 * Math.PI * radius;
  const progress = (r.score - 300) / 600;

  return (
    <div className="mx-auto max-w-[1200px] px-5 pb-24 pt-12 md:px-10 md:pt-16">
      {/* Header */}
      <TiltCard max={3}>
      <header className="grid gap-8 rounded-3xl border border-line bg-surface p-8 md:grid-cols-[auto_1fr] md:items-center md:p-10">
        <div className="relative mx-auto grid size-[220px] place-items-center">
          <svg viewBox="0 0 220 220" className="absolute inset-0 size-full -rotate-90" aria-hidden>
            <circle cx="110" cy="110" r={radius} fill="none" stroke="var(--color-surface-2)" strokeWidth="14" />
            <motion.circle
              cx="110" cy="110" r={radius} fill="none" strokeWidth="14" strokeLinecap="round"
              stroke={r.band === 'Fair' ? 'var(--color-ink-3)' : r.score >= 600 ? 'var(--color-good)' : 'var(--color-bad)'}
              strokeDasharray={circ}
              initial={{ strokeDashoffset: circ }}
              animate={{ strokeDashoffset: circ - progress * circ }}
              transition={{ duration: 1.1, ease: 'easeOut' }}
            />
          </svg>
          <div className="text-center">
            <p className="text-5xl font-semibold tracking-tight tabular-nums">{r.score}</p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-3">out of 900</p>
          </div>
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Health report</p>
          <h1 className="mt-3 text-[36px] font-semibold leading-tight tracking-[-0.03em] md:text-[44px]">{brand || 'Your account'}</h1>
          <p className="mt-3 text-base text-ink-3">
            Band: <span className={`font-semibold ${BAND_TONE[r.band]}`}>{r.band}</span>
            {r.capped && <span className="ml-2 text-warn">· capped at 500, tracking is not set up</span>}
          </p>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ink-3">
            This score is a rule-based estimate built from the numbers you entered. It is not a forecast. Check any spending decision with your own team before you act on it.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/check/" className="inline-flex h-11 items-center gap-2 rounded-full border border-line bg-canvas px-5 text-sm font-medium text-ink">
              <RotateCcw className="size-4" aria-hidden /> Run another check
            </Link>
          </div>
        </div>
      </header>
      </TiltCard>

      {/* Pillars */}
      <section className="mt-6 grid gap-6 lg:grid-cols-[1fr_1fr]">
        <div className="rounded-2xl border border-line bg-surface p-7">
          <h2 className="text-lg font-semibold tracking-tight">Six areas behind the score</h2>
          <p className="mt-1 text-sm text-ink-3">Each area is scored 0 to 100 and weighted into the total.</p>
          <ul className="mt-6 space-y-5">
            {r.pillars.map((p) => (
              <li key={p.key}>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-ink-2">{p.label} <span className="text-ink-3">· {p.weight}%</span></span>
                  <span className="font-semibold tabular-nums">{p.score}</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-surface-2">
                  <motion.div className="h-2 rounded-full" style={{ backgroundColor: p.score >= 80 ? 'var(--color-good)' : p.score >= 60 ? 'var(--color-ink-3)' : 'var(--color-bad)' }}
                    initial={{ width: 0 }} animate={{ width: `${p.score}%` }} transition={{ duration: 0.8, ease: 'easeOut' }} />
                </div>
                <ul className="mt-2 space-y-1 text-xs leading-relaxed text-ink-3">
                  {p.reasons.map((x) => <li key={x}>{x}</li>)}
                </ul>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-line bg-surface p-7">
            <h2 className="text-lg font-semibold tracking-tight">Three fixes, ranked</h2>
            <p className="mt-1 text-sm text-ink-3">Starts with the weakest area. Re-check after your next budget cycle.</p>
            <ol className="mt-6 space-y-4">
              {r.fixes.map((f, i) => (
                <li key={f.title} className="flex gap-4 rounded-xl border border-line p-4">
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-navy font-mono text-xs text-white">0{i + 1}</span>
                  <div>
                    <p className="text-sm font-semibold">{f.title}</p>
                    <p className="mt-1 text-xs text-ink-3">{f.pillar}{f.score !== null ? ` · scored ${f.score}` : ''}</p>
                    <p className="mt-2 text-sm leading-relaxed text-ink-2">{f.action}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-7">
            <h2 className="text-lg font-semibold tracking-tight">Next channel</h2>
            <p className="mt-2 text-base font-medium">{r.channel.headline}</p>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink-3">
              {r.channel.reasons.map((x) => <li key={x}>{x}</li>)}
            </ul>
            <p className="mt-4 text-xs text-ink-3">{r.channel.recheck}</p>
          </div>
        </div>
      </section>

      {/* Budget split */}
      {r.budget && (
        <section className="mt-6 rounded-2xl border border-line bg-surface p-7">
          <h2 className="text-lg font-semibold tracking-tight">Budget split against target</h2>
          <p className="mt-1 text-sm text-ink-3">Target is 50% always-on, 30% testing and 20% lead magnet.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {r.budget.map((b) => (
              <div key={b.label} className="rounded-xl bg-surface-2 p-5">
                <p className="text-sm text-ink-2">{b.label}</p>
                <p className="mt-2 text-3xl font-semibold tabular-nums">{b.current}%</p>
                <p className="mt-1 text-xs text-ink-3">Target {b.target}% · {b.diff > 0 ? '+' : ''}{b.diff} pts</p>
                <p className={`mt-3 inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${b.status === 'On target' ? 'bg-good/10 text-good' : b.status === 'Watch' ? 'bg-warn/10 text-warn' : 'bg-bad/10 text-bad'}`}>{b.status}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* D2C split: shown for information, scored on campaign count until targets are set */}
      {d2cRows && d2cRows.some((x) => x.value !== null) && (
        <section className="mt-6 rounded-2xl border border-line bg-surface p-7">
          <h2 className="text-lg font-semibold tracking-tight">D2C budget split</h2>
          <p className="mt-1 text-sm text-ink-3">Brand awareness, sales and retargeting. Shown for information. Targets for D2C are not set yet, so this split is not scored.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {d2cRows.map((x) => (
              <div key={x.label} className="rounded-xl bg-surface-2 p-5">
                <p className="text-sm text-ink-2">{x.label}</p>
                <p className="mt-2 text-3xl font-semibold tabular-nums">{x.value ?? 0}%</p>
                <div className="mt-4 h-2 rounded-full bg-canvas"><div className="h-2 rounded-full bg-navy" style={{ width: `${Math.min(100, x.value ?? 0)}%` }} /></div>
              </div>
            ))}
          </div>
          {Math.abs(d2cTotal - 100) > 2 && <p className="mt-4 text-sm text-warn">The split adds to {d2cTotal}%, not 100%.</p>}
        </section>
      )}

      {/* Inputs used */}
      <section className="mt-6 rounded-2xl border border-line bg-surface p-7">
        <h2 className="text-lg font-semibold tracking-tight">Numbers used</h2>
        <dl className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
          <Metric k="ROAS" v={`${inputs.roas.toFixed(2)}x`} />
          <Metric k="Cost per lead" v={inputs.cpl === null ? 'Not entered' : `₹${Math.round(inputs.cpl).toLocaleString('en-IN')}`} />
          <Metric k="Link CTR" v={inputs.ctr === null ? 'Not entered' : `${inputs.ctr}%`} />
          <Metric k="Frequency" v={inputs.frequency === null ? 'Not entered' : String(inputs.frequency)} />
          <Metric k="Campaigns" v={String(inputs.campaigns)} />
          <Metric k="Tracking" v={inputs.tracking ? 'Set up' : 'Not set up'} />
          <Metric k="Category" v={inputs.category === 'd2c' ? 'D2C / E-commerce' : inputs.category === 'b2b' ? 'B2B' : 'Other'} />
          <Metric k="Goal" v={inputs.objective.charAt(0).toUpperCase() + inputs.objective.slice(1)} />
        </dl>
      </section>
    </div>
  );
}

function Metric({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-3">{k}</dt>
      <dd className="mt-1.5 text-lg font-semibold tabular-nums">{v}</dd>
    </div>
  );
}
