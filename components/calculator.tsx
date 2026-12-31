'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

const fmtINR = (v: number) => {
  const neg = v < 0;
  const abs = Math.round(Math.abs(v)).toString();
  // Indian digit grouping: last 3, then groups of 2.
  const last3 = abs.slice(-3);
  const rest = abs.slice(0, -3);
  const grouped = rest ? rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + last3 : last3;
  return (neg ? '-' : '') + '₹' + grouped;
};

export function Calculator() {
  const [spend, setSpend] = useState(150000);
  const [roas, setRoas] = useState(2.4);
  const [margin, setMargin] = useState(40);

  const revenue = spend * roas;
  const profit = revenue * (margin / 100) - spend;
  const breakEven = 1 / (margin / 100);
  const gap = roas - breakEven;
  const max = Math.max(revenue, spend, Math.abs(profit), 1);

  const verdict =
    gap >= 0
      ? `Above break-even by ${gap.toFixed(2)}x. Each rupee of spend returns more than it costs.`
      : `Below break-even by ${Math.abs(gap).toFixed(2)}x. At this margin you lose money on every rupee of spend.`;

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_1.1fr]">
      <div className="flex flex-col rounded-2xl border border-line bg-surface p-7">
        <h3 className="text-lg font-semibold tracking-tight">Your numbers</h3>
        <p className="mt-1 text-sm text-ink-3">Illustrative inputs. Change them to match your own account.</p>

        <Field label="Monthly ad spend" value={fmtINR(spend)}>
          <input type="range" min={20000} max={1000000} step={5000} value={spend} onChange={(e) => setSpend(+e.target.value)} aria-label="Monthly ad spend" className="range" />
        </Field>
        <Field label="ROAS" value={`${roas.toFixed(1)}x`}>
          <input type="range" min={0.5} max={6} step={0.1} value={roas} onChange={(e) => setRoas(+e.target.value)} aria-label="ROAS" className="range" />
        </Field>
        <Field label="Gross margin" value={`${margin}%`}>
          <input type="range" min={5} max={80} step={1} value={margin} onChange={(e) => setMargin(+e.target.value)} aria-label="Gross margin" className="range" />
        </Field>

        <div className="mt-auto rounded-xl bg-surface-2 p-5 pt-5 text-sm leading-relaxed text-ink-3">
          <p className="font-medium text-ink-2">How it is calculated</p>
          <p className="mt-2">Revenue is spend × ROAS. Profit after ads is revenue × margin − spend. Break-even ROAS is 1 ÷ margin.</p>
        </div>
      </div>

      <div className="rounded-2xl border border-line bg-surface p-7">
        <h3 className="text-lg font-semibold tracking-tight">Result</h3>
        <p className="mt-1 text-sm text-ink-3">Revenue, profit and where the break-even sits.</p>

        <div className="mt-6 grid grid-cols-2 gap-4">
          <Stat label="Revenue" value={fmtINR(revenue)} />
          <Stat label="Profit after ads" value={fmtINR(profit)} tone={profit >= 0 ? 'good' : 'bad'} />
        </div>

        <div className="mt-5 grid grid-cols-[120px_1fr] items-center gap-5 rounded-xl border border-line p-5">
          <div className="relative grid size-[120px] place-items-center">
            <svg viewBox="0 0 120 120" className="absolute inset-0 size-full -rotate-90" aria-hidden>
              <circle cx="60" cy="60" r="50" fill="none" stroke="var(--color-surface-2)" strokeWidth="10" />
              <motion.circle
                cx="60" cy="60" r="50" fill="none" stroke={gap >= 0 ? 'var(--color-good)' : 'var(--color-bad)'} strokeWidth="10" strokeLinecap="round"
                strokeDasharray={314.16}
                animate={{ strokeDashoffset: 314.16 - Math.min(roas / 6, 1) * 314.16 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              />
            </svg>
            <span className="text-xl font-semibold">{roas.toFixed(1)}x</span>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-ink-3">Break-even ROAS</p>
            <p className="mt-1 text-2xl font-semibold tabular-nums">{breakEven.toFixed(2)}x</p>
            <p className="mt-2 text-sm text-ink-3">Your ROAS needs to reach this to cover the ads.</p>
          </div>
        </div>

        <p role="status" className={`mt-5 text-sm ${gap >= 0 ? 'text-good' : 'text-bad'}`}>{verdict}</p>

        <div className="mt-6 space-y-3">
          {[
            { label: 'Revenue', v: revenue, c: 'var(--color-ink-2)' },
            { label: 'Spend', v: spend, c: 'var(--color-navy)' },
            { label: 'Profit', v: Math.max(profit, 0), c: 'var(--color-good)' },
          ].map((b) => (
            <div key={b.label} className="grid grid-cols-[72px_1fr_auto] items-center gap-3 text-sm">
              <span className="text-ink-3">{b.label}</span>
              <div className="h-2.5 rounded-full bg-surface-2">
                <motion.div className="h-2.5 rounded-full" style={{ backgroundColor: b.c }} animate={{ width: `${(b.v / max) * 100}%` }} transition={{ duration: 0.5, ease: 'easeOut' }} />
              </div>
              <span className="w-24 text-right tabular-nums text-ink-2">{fmtINR(b.label === 'Profit' ? profit : b.v)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, children }: { label: string; value: string; children: React.ReactNode }) {
  return (
    <div className="mt-7 first:mt-6">
      <div className="flex items-center justify-between text-sm">
        <span className="text-ink-2">{label}</span>
        <span className="font-semibold tabular-nums text-ink">{value}</span>
      </div>
      <div className="mt-3">{children}</div>
    </div>
  );
}

function Stat({ label, value, tone }: { label: string; value: string; tone?: 'good' | 'bad' }) {
  const color = tone === 'good' ? 'text-good' : tone === 'bad' ? 'text-bad' : 'text-ink';
  return (
    <div className="rounded-xl bg-surface-2 p-4">
      <p className="text-xs uppercase tracking-[0.14em] text-ink-3">{label}</p>
      <p className={`mt-1.5 text-2xl font-semibold tabular-nums ${color}`}>{value}</p>
    </div>
  );
}
