'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { TiltCard } from '@/components/tilt-card';
import { ContactSpecialists } from '@/components/contact-specialists';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowRight, ArrowUpRight, Info, Minus, RotateCcw } from 'lucide-react';
import type { Inputs, Pillar, Result } from '@/lib/score';

type Stored = {
  brand: string;
  website: string;
  inputs: Inputs;
  result: Result;
  d2cSplit: { awareness: number | null; sales: number | null; retargeting: number | null } | null;
};

type Tone = 'good' | 'warn' | 'bad' | 'neutral';

const TONE_TEXT: Record<Tone, string> = {
  good: 'text-good',
  warn: 'text-warn',
  bad: 'text-bad',
  neutral: 'text-ink-2',
};

const BAND_TONE: Record<Result['band'], string> = {
  Excellent: 'text-good',
  Good: 'text-good',
  Fair: 'text-warn',
  Poor: 'text-bad',
  Critical: 'text-bad',
};

// Score scale segments, in points on the 300 to 900 range.
const BANDS = [
  { name: 'Critical', from: 300, to: 450 },
  { name: 'Poor', from: 450, to: 600 },
  { name: 'Fair', from: 600, to: 700 },
  { name: 'Good', from: 700, to: 800 },
  { name: 'Excellent', from: 800, to: 900 },
] as const;

export function ReportView() {
  const [data, setData] = useState<Stored | null | 'missing'>(null);

  useEffect(() => {
    let parsed: Stored | null = null;
    try {
      const raw = sessionStorage.getItem('ahc-report');
      if (raw) parsed = JSON.parse(raw) as Stored;
    } catch {
      parsed = null;
    }
    if (!parsed) {
      try {
        const m = window.location.hash.match(/^#d=([A-Za-z0-9_-]+)$/);
        if (m) {
          const b64 = m[1].replace(/-/g, '+').replace(/_/g, '/');
          const pad = b64.length % 4 === 0 ? '' : '='.repeat(4 - (b64.length % 4));
          parsed = JSON.parse(decodeURIComponent(escape(atob(b64 + pad)))) as Stored;
        }
      } catch {
        parsed = null;
      }
    }
    setData(parsed ?? 'missing');
  }, []);

  if (data === null) return <div className="min-h-[60vh]" aria-busy="true" />;

  if (data === 'missing') {
    return (
      <section className="mx-auto max-w-[760px] px-5 py-24 text-center md:px-10">
        <h1 className="text-[40px] font-semibold tracking-[-0.03em]">No report yet</h1>
        <p className="mt-4 text-ink-3">Run the free check first. It takes about two minutes.</p>
        <Link href="/check/" className="btn-3d mt-8 inline-flex h-12 items-center gap-2 rounded-full px-6 text-[15px] font-medium">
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

  const strongest = [...r.pillars].sort((a, b) => b.score - a.score)[0];
  const weakest = [...r.pillars].sort((a, b) => a.score - b.score)[0];
  const weakCount = r.pillars.filter((p) => p.score < 60).length;
  const offTarget = r.budget ? r.budget.filter((b) => b.status !== 'On target').length : 0;

  const kpis = buildKpis(inputs);

  return (
    <div className="mx-auto max-w-[1200px] px-5 pb-24 pt-12 md:px-10 md:pt-16">
      {/* Header: score ring with a gradient stroke */}
      <TiltCard max={3}>
        <header className="grid gap-8 rounded-3xl border border-line surface-3d p-8 md:grid-cols-[auto_1fr] md:items-center md:p-10">
          <div className="relative mx-auto grid size-[220px] place-items-center">
            <svg viewBox="0 0 220 220" className="ring-glow absolute inset-0 size-full -rotate-90" aria-hidden>
              <defs>
                <linearGradient id="ring-grad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#f5b58a" />
                  <stop offset="0.5" stopColor="#c4a8ff" />
                  <stop offset="1" stopColor="#8fb7ff" />
                </linearGradient>
              </defs>
              <circle cx="110" cy="110" r={radius} fill="none" stroke="var(--color-surface-2)" strokeWidth="14" />
              <motion.circle
                cx="110" cy="110" r={radius} fill="none" strokeWidth="14" strokeLinecap="round"
                stroke="url(#ring-grad)"
                strokeDasharray={circ}
                initial={{ strokeDashoffset: circ }}
                animate={{ strokeDashoffset: circ - progress * circ }}
                transition={{ duration: 1.1, ease: 'easeOut' }}
              />
            </svg>
            <div className="text-center">
              <p className="text-grad text-5xl font-semibold tracking-tight tabular-nums">{r.score}</p>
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

      {/* KPI cards */}
      <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {kpis.map((k) => (
          <div key={k.label} className="relative overflow-hidden rounded-2xl border border-line surface-3d p-6">
            <div className="flex items-start justify-between gap-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-3">{k.label}</p>
              <span className={`inline-flex items-center gap-1 rounded-full border border-line px-2.5 py-1 text-[11px] font-medium ${TONE_TEXT[k.tone]}`}>
                {k.tone === 'good' ? <ArrowUpRight className="size-3" aria-hidden /> : k.tone === 'bad' ? <ArrowDownRight className="size-3" aria-hidden /> : k.tone === 'warn' ? <Minus className="size-3" aria-hidden /> : null}
                {k.status}
              </span>
            </div>
            <p className="mt-4 text-[34px] font-semibold leading-none tracking-[-0.03em] tabular-nums">{k.value}</p>
            {k.fill !== null && (
              <div className="mt-5 h-2 overflow-hidden rounded-full bg-surface-2">
                <motion.div
                  className="bar-3d h-2"
                  initial={{ width: 0 }}
                  animate={{ width: `${k.fill}%` }}
                  transition={{ duration: 0.9, ease: 'easeOut' }}
                />
              </div>
            )}
            <p className="mt-4 text-xs leading-relaxed text-ink-3">{k.note}</p>
          </div>
        ))}
      </section>

      {/* Score scale and pillars */}
      <section className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <div className="rounded-2xl border border-line surface-3d p-7">
          <h2 className="text-lg font-semibold tracking-tight">Where the score sits</h2>
          <p className="mt-1 text-sm text-ink-3">The 300 to 900 range, split into five bands.</p>
          <div className="relative mt-10">
            <div className="flex h-3 overflow-hidden rounded-full">
              {BANDS.map((b, i) => (
                <div
                  key={b.name}
                  className="h-full"
                  style={{
                    width: `${((b.to - b.from) / 600) * 100}%`,
                    background: `var(--color-ink)`,
                    opacity: 0.2 + i * 0.2,
                    marginLeft: i === 0 ? 0 : 2,
                  }}
                />
              ))}
            </div>
            <motion.div
              className="absolute -top-2 size-7 -translate-x-1/2 rounded-full border-[3px] border-canvas bg-ink shadow-[0_6px_16px_-4px_rgba(0,0,0,0.6)]"
              initial={{ left: '0%' }}
              animate={{ left: `${Math.max(0, Math.min(100, progress * 100))}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
            />
          </div>
          <div className="mt-6 grid grid-cols-5 gap-2 text-center">
            {BANDS.map((b) => (
              <div key={b.name} className={`text-[11px] ${b.name === r.band ? 'font-semibold text-ink' : 'text-ink-3'}`}>
                <p>{b.name}</p>
                <p className="mt-0.5 font-mono tabular-nums">{b.from}–{b.to}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-surface-2 p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-3">Strongest</p>
              <p className="mt-2 text-sm font-semibold">{strongest.label}</p>
              <p className="text-xs tabular-nums text-ink-3">{strongest.score} of 100</p>
            </div>
            <div className="rounded-xl bg-surface-2 p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-3">Weakest</p>
              <p className="mt-2 text-sm font-semibold">{weakest.label}</p>
              <p className="text-xs tabular-nums text-ink-3">{weakest.score} of 100</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-line surface-3d p-7">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold tracking-tight">Six areas behind the score</h2>
              <p className="mt-1 text-sm text-ink-3">Each area is scored 0 to 100. The tick marks 80, a strong result.</p>
            </div>
          </div>
          <ul className="mt-7 space-y-6">
            {r.pillars.map((p) => (
              <PillarRow key={p.key} p={p} />
            ))}
          </ul>
        </div>
      </section>

      {/* Trend and comparison */}
      <section className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-2xl border border-line surface-3d p-7">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold tracking-tight">ROAS across the 30 days</h2>
              <p className="mt-1 text-sm text-ink-3">Sample shape only. The check uses one 30-day total, so this line is not your daily data.</p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-[11px] font-medium text-ink-3">
              <Info className="size-3" aria-hidden /> Sample
            </span>
          </div>
          <TrendChart base={Math.max(inputs.roas, 0.5)} />
        </div>

        <div className="rounded-2xl border border-line surface-3d p-7">
          <h2 className="text-lg font-semibold tracking-tight">Comparisons</h2>
          <p className="mt-1 text-sm text-ink-3">These need data from earlier periods. Add it to unlock them.</p>
          <ul className="mt-6 space-y-3">
            {[
              { label: 'Month on month', need: 'Previous 30 days' },
              { label: 'Year on year', need: 'Same period last year' },
              { label: 'Period by period', need: 'Two or more earlier periods' },
            ].map((c) => (
              <li key={c.label} className="flex items-center justify-between gap-4 rounded-xl border border-line p-4">
                <div>
                  <p className="text-sm font-semibold">{c.label}</p>
                  <p className="mt-1 text-xs text-ink-3">Needs {c.need.toLowerCase()}</p>
                </div>
                <span className="rounded-full bg-surface-2 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-3">Locked</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Budget split */}
      {r.budget && (
        <section className="mt-6 rounded-2xl border border-line surface-3d p-7">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold tracking-tight">Budget split against target</h2>
              <p className="mt-1 text-sm text-ink-3">Target is 50% always-on, 30% testing and 20% lead magnet.</p>
            </div>
            <p className="text-sm text-ink-3">{offTarget === 0 ? 'Every segment is on target' : `${offTarget} of ${r.budget.length} segments need attention`}</p>
          </div>
          <BudgetStack rows={r.budget} />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {r.budget.map((b) => {
              const Icon = b.diff > 0 ? ArrowUpRight : b.diff < 0 ? ArrowDownRight : Minus;
              const tone = b.status === 'On target' ? 'text-good' : b.status === 'Watch' ? 'text-warn' : 'text-bad';
              return (
                <div key={b.label} className="rounded-xl border border-line p-5">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-ink-2">{b.label}</p>
                    <span className={`inline-flex items-center gap-1 text-xs font-medium ${tone}`}>
                      <Icon className="size-3.5" aria-hidden />
                      {b.diff > 0 ? '+' : ''}{b.diff} pts
                    </span>
                  </div>
                  <p className="mt-2 text-3xl font-semibold tabular-nums">{b.current}%</p>
                  <p className="mt-1 text-xs text-ink-3">Target {b.target}% · {b.status}</p>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Insights and fixes */}
      <section className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <div className="rounded-2xl border border-line surface-3d p-7">
          <h2 className="text-lg font-semibold tracking-tight">Key takeaways</h2>
          <p className="mt-1 text-sm text-ink-3">What the numbers say, in plain terms.</p>
          <ul className="mt-6 space-y-4">
            <Insight tone="good">Your strongest area is {strongest.label.toLowerCase()} at {strongest.score}. Keep what drives it.</Insight>
            <Insight tone={weakCount > 0 ? 'bad' : 'warn'}>
              {weakCount === 0 ? `Your weakest area is ${weakest.label.toLowerCase()} at ${weakest.score}, so there is room to lift it.` : `${weakCount} ${weakCount === 1 ? 'area scores' : 'areas score'} below 60. Start with ${weakest.label.toLowerCase()}.`}
            </Insight>
            {r.budget && (
              <Insight tone={offTarget > 0 ? 'warn' : 'good'}>
                {offTarget > 0 ? `${offTarget} budget ${offTarget === 1 ? 'segment is' : 'segments are'} off the 50/30/20 target. Move money gradually and re-check.` : 'The budget split matches the 50/30/20 target.'}
              </Insight>
            )}
            <Insight tone={inputs.tracking ? 'good' : 'bad'}>
              {inputs.tracking ? 'Tracking is set up, so the score is not capped.' : 'Tracking is not set up, so the score is capped at 500. Add a pixel, Conversions API or GA4 first.'}
            </Insight>
          </ul>
        </div>

        <div className="rounded-2xl border border-line surface-3d p-7">
          <h2 className="text-lg font-semibold tracking-tight">Three fixes, ranked</h2>
          <p className="mt-1 text-sm text-ink-3">Starts with the weakest area. Re-check after your next budget cycle.</p>
          <ol className="mt-6 space-y-4">
            {r.fixes.map((f, i) => (
              <li key={f.title} className="flex gap-4 rounded-xl border border-line p-4">
                <span className="btn-3d grid size-8 shrink-0 place-items-center rounded-lg font-mono text-xs">0{i + 1}</span>
                <div>
                  <p className="text-sm font-semibold">{f.title}</p>
                  <p className="mt-1 text-xs text-ink-3">{f.pillar}{f.score !== null ? ` · scored ${f.score}` : ''}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-2">{f.action}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Channel and D2C split */}
      <section className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-line surface-3d p-7">
          <h2 className="text-lg font-semibold tracking-tight">Next channel</h2>
          <p className="mt-2 text-base font-medium">{r.channel.headline}</p>
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink-3">
            {r.channel.reasons.map((x) => <li key={x}>{x}</li>)}
          </ul>
          <p className="mt-4 text-xs text-ink-3">{r.channel.recheck}</p>
        </div>

        {d2cRows && d2cRows.some((x) => x.value !== null) && (
          <div className="rounded-2xl border border-line surface-3d p-7">
            <h2 className="text-lg font-semibold tracking-tight">D2C budget split</h2>
            <p className="mt-1 text-sm text-ink-3">Shown for information. Targets for D2C are not set yet, so this split is not scored.</p>
            <div className="mt-6 space-y-5">
              {d2cRows.map((x) => (
                <div key={x.label}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-ink-2">{x.label}</span>
                    <span className="font-semibold tabular-nums">{x.value ?? 0}%</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-surface-2">
                    <motion.div className="bar-3d h-2" initial={{ width: 0 }} animate={{ width: `${Math.min(100, x.value ?? 0)}%` }} transition={{ duration: 0.8, ease: 'easeOut' }} />
                  </div>
                </div>
              ))}
            </div>
            {Math.abs(d2cTotal - 100) > 2 && <p className="mt-4 text-sm text-warn">The split adds to {d2cTotal}%, not 100%.</p>}
          </div>
        )}
      </section>

      {/* Inputs used */}
      <section className="mt-6 rounded-2xl border border-line surface-3d p-7">
        <h2 className="text-lg font-semibold tracking-tight">Numbers used</h2>
        <dl className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
          <Metric k="ROAS" v={`${inputs.roas.toFixed(2)}x`} />
          <Metric k="CPP (cost per purchase)" v={inputs.cpl === null ? 'Not entered' : `₹${Math.round(inputs.cpl).toLocaleString('en-IN')}`} />
          <Metric k="Link CTR" v={inputs.ctr === null ? 'Not entered' : `${inputs.ctr}%`} />
          <Metric k="Frequency" v={inputs.frequency === null ? 'Not entered' : String(inputs.frequency)} />
          <Metric k="Campaigns" v={String(inputs.campaigns)} />
          <Metric k="Tracking" v={inputs.tracking ? 'Set up' : 'Not set up'} />
          <Metric k="Category" v={inputs.category === 'd2c' ? 'D2C / E-commerce' : inputs.category === 'b2b' ? 'B2B' : 'Other'} />
          <Metric k="Goal" v={inputs.objective.charAt(0).toUpperCase() + inputs.objective.slice(1)} />
        </dl>
      </section>

      {/* Specialist contact */}
      <section className="mt-6 rounded-2xl border border-line surface-3d p-7">
        <h2 className="text-lg font-semibold tracking-tight">Want a walkthrough of this report?</h2>
        <p className="mt-1 text-sm text-ink-3">Reach our specialists on WhatsApp or by email for detail on your numbers.</p>
        <div className="mt-6">
          <ContactSpecialists />
        </div>
      </section>
    </div>
  );
}

function PillarRow({ p }: { p: Pillar }) {
  return (
    <li>
      <div className="flex items-center justify-between text-sm">
        <span className="text-ink-2">{p.label} <span className="text-ink-3">· {p.weight}%</span></span>
        <span className="font-semibold tabular-nums">{p.score}</span>
      </div>
      <div className="relative mt-2.5 h-2.5 overflow-visible rounded-full bg-surface-2">
        <motion.div
          className="bar-3d h-2.5"
          initial={{ width: 0 }}
          animate={{ width: `${p.score}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
        <span className="absolute -top-1 bottom-[-4px] w-px bg-ink-3/70" style={{ left: '80%' }} aria-hidden />
      </div>
      <ul className="mt-2 space-y-1 text-xs leading-relaxed text-ink-3">
        {p.reasons.map((x) => <li key={x}>{x}</li>)}
      </ul>
    </li>
  );
}

function BudgetStack({ rows }: { rows: { label: string; current: number; target: number }[] }) {
  const shades = ['var(--color-ink)', 'var(--color-ink-2)', 'var(--color-ink-3)'];
  const currentTotal = rows.reduce((a, b) => a + b.current, 0) || 1;
  const targetTotal = rows.reduce((a, b) => a + b.target, 0) || 1;
  const bar = (values: { label: string; v: number }[], total: number, caption: string) => (
    <div>
      <div className="mb-2 flex items-center justify-between text-xs text-ink-3">
        <span>{caption}</span>
      </div>
      <div className="flex h-5 overflow-hidden rounded-full bg-surface-2">
        {values.map((s, i) => (
          <motion.div
            key={s.label}
            className="h-full"
            style={{ background: shades[i % shades.length] }}
            initial={{ width: 0 }}
            animate={{ width: `${(s.v / total) * 100}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        ))}
      </div>
    </div>
  );
  return (
    <div className="mt-7 space-y-5">
      {bar(rows.map((r) => ({ label: r.label, v: r.current })), currentTotal, 'Your split')}
      {bar(rows.map((r) => ({ label: r.label, v: r.target })), targetTotal, 'Target split')}
      <div className="flex flex-wrap gap-5 text-xs text-ink-3">
        {rows.map((r, i) => (
          <span key={r.label} className="inline-flex items-center gap-2">
            <span className="size-2.5 rounded-sm" style={{ background: shades[i % shades.length] }} />
            {r.label}
          </span>
        ))}
      </div>
    </div>
  );
}

function TrendChart({ base }: { base: number }) {
  const w = 600;
  const h = 220;
  const pts = Array.from({ length: 30 }, (_, i) => base * (1 + 0.12 * Math.sin(i / 3.2) + 0.05 * Math.cos(i / 1.7) + i * 0.004));
  const max = Math.max(...pts) * 1.1;
  const xy = pts.map((v, i) => [(i / 29) * w, h - (v / max) * h] as const);
  const line = xy.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  const area = `${line} L${w} ${h} L0 ${h} Z`;
  return (
    <div className="mt-6">
      <svg viewBox={`0 0 ${w} ${h}`} className="h-56 w-full" role="img" aria-label="Sample ROAS line over 30 days">
        <defs>
          <linearGradient id="trend-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--color-ink)" stopOpacity="0.22" />
            <stop offset="1" stopColor="var(--color-ink)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((f) => (
          <line key={f} x1="0" x2={w} y1={h * f} y2={h * f} stroke="var(--color-line)" strokeDasharray="4 6" />
        ))}
        <motion.path d={area} fill="url(#trend-fill)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} />
        <motion.path d={line} fill="none" stroke="var(--color-ink)" strokeWidth="2.5" strokeLinejoin="round" initial={{ pathLength: 0 } as never} animate={{ pathLength: 1 } as never} transition={{ duration: 1.2, ease: 'easeOut' }} />
      </svg>
      <div className="mt-2 flex justify-between font-mono text-[11px] text-ink-3">
        <span>Day 1</span>
        <span>Day 15</span>
        <span>Day 30</span>
      </div>
    </div>
  );
}

function Insight({ tone, children }: { tone: Tone; children: ReactNode }) {
  const dot = tone === 'good' ? 'bg-good' : tone === 'warn' ? 'bg-warn' : tone === 'bad' ? 'bg-bad' : 'bg-ink-3';
  return (
    <li className="flex gap-3 text-sm leading-relaxed text-ink-2">
      <span className={`mt-2 size-1.5 shrink-0 rounded-full ${dot}`} aria-hidden />
      <span>{children}</span>
    </li>
  );
}

type Kpi = { label: string; value: string; status: string; tone: Tone; note: string; fill: number | null };

function buildKpis(i: Inputs): Kpi[] {
  const roasTone: Tone = i.roas >= 2 ? 'good' : i.roas >= 1 ? 'warn' : 'bad';
  const ctrTone: Tone = i.ctr === null ? 'neutral' : i.ctr >= 1 ? 'good' : i.ctr >= 0.5 ? 'warn' : 'bad';
  const freqTone: Tone = i.frequency === null ? 'neutral' : i.frequency <= 2.5 ? 'good' : i.frequency <= 3.5 ? 'warn' : 'bad';
  return [
    {
      label: 'ROAS',
      value: `${i.roas.toFixed(2)}x`,
      status: roasTone === 'good' ? 'Strong' : roasTone === 'warn' ? 'Break-even zone' : 'Below 1.0x',
      tone: roasTone,
      note: 'Revenue earned per rupee of spend. Below 1.0x, ads cost more than they bring in.',
      fill: Math.min(100, (i.roas / 3) * 100),
    },
    {
      label: 'Link CTR',
      value: i.ctr === null ? 'Not entered' : `${i.ctr}%`,
      status: ctrTone === 'neutral' ? 'Not entered' : ctrTone === 'good' ? 'Healthy' : ctrTone === 'warn' ? 'Soft' : 'Weak',
      tone: ctrTone,
      note: 'Share of impressions that become link clicks. About 1% or higher is a healthy benchmark.',
      fill: i.ctr === null ? null : Math.min(100, (i.ctr / 2) * 100),
    },
    {
      label: 'Frequency',
      value: i.frequency === null ? 'Not entered' : String(i.frequency),
      status: freqTone === 'neutral' ? 'Not entered' : freqTone === 'good' ? 'Fresh audience' : freqTone === 'warn' ? 'Rising' : 'Fatigue risk',
      tone: freqTone,
      note: 'Average times each person saw an ad. Above about 3.5, the same people are seeing it too often.',
      fill: i.frequency === null ? null : Math.min(100, (i.frequency / 5) * 100),
    },
    {
      label: 'CPP',
      value: i.cpl === null ? 'Not entered' : `₹${Math.round(i.cpl).toLocaleString('en-IN')}`,
      status: i.cpl === null ? 'Not entered' : 'Recorded',
      tone: 'neutral',
      note: 'Average cost to get one purchase. Compare it with your own target.',
      fill: null,
    },
    {
      label: 'Campaigns',
      value: String(i.campaigns),
      status: 'Active',
      tone: 'neutral',
      note: 'Campaigns running in the 30-day window that the check reads.',
      fill: null,
    },
    {
      label: 'Tracking',
      value: i.tracking ? 'On' : 'Off',
      status: i.tracking ? 'Set up' : 'Not set up',
      tone: i.tracking ? 'good' : 'bad',
      note: 'Pixel, Conversions API or GA4. Without it, the score is capped at 500.',
      fill: null,
    },
  ];
}

function Metric({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-3">{k}</dt>
      <dd className="mt-1.5 text-lg font-semibold tabular-nums">{v}</dd>
    </div>
  );
}
