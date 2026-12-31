'use client';

import { useRef, useState } from 'react';
import type React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GoogleAnalyticsMark, GoogleAdsMark, MetaMark, InstagramMark } from '@/components/brand-mark';

type Tab = 'analytics' | 'ads' | 'meta' | 'insta';

const TABS: { key: Tab; label: string; icon: (p: { className?: string }) => React.ReactElement }[] = [
  { key: 'analytics', label: 'Google Analytics', icon: GoogleAnalyticsMark },
  { key: 'ads', label: 'Google Ads', icon: GoogleAdsMark },
  { key: 'meta', label: 'Meta Ads', icon: MetaMark },
  { key: 'insta', label: 'Instagram', icon: InstagramMark },
];

const CHART_TITLE: Record<Tab, string> = {
  analytics: 'Sessions and conversions by day',
  ads: 'Daily spend, last 30 days',
  meta: 'Ad funnel, reach to purchase',
  insta: 'Engagement by format',
};

const KPIS: Record<Tab, { label: string; value: string; delta: string; good: boolean }[]> = {
  analytics: [
    { label: 'Sessions, 30 days', value: '48,200', delta: '+12.4% vs prior', good: true },
    { label: 'Conversions', value: '1,284', delta: '+6.1% vs prior', good: true },
    { label: 'Conversion rate', value: '2.7%', delta: '-0.3 pts vs prior', good: false },
  ],
  ads: [
    { label: 'ROAS', value: '2.6x', delta: '+0.3 vs prior', good: true },
    { label: 'Cost per conversion', value: '₹412', delta: '-₹38 vs prior', good: true },
    { label: 'Click-through rate', value: '1.8%', delta: '+0.2 pts vs prior', good: true },
  ],
  meta: [
    { label: 'Reach, 30 days', value: '312,000', delta: '+8.9% vs prior', good: true },
    { label: 'CPM', value: '₹88', delta: '-₹6 vs prior', good: true },
    { label: 'Frequency', value: '2.1', delta: 'Watch above 3', good: false },
  ],
  insta: [
    { label: 'Accounts reached', value: '128,000', delta: '+14% vs prior', good: true },
    { label: 'Saves', value: '3,900', delta: '+22% vs prior', good: true },
    { label: 'New follows', value: '612', delta: '+4.8% vs prior', good: true },
  ],
};

// Sample series (illustrative only, labelled on the page).
const SESSIONS = [1500, 1620, 1740, 1860, 1960, 2010, 2520, 2150, 2140, 2080, 2010, 1930, 1830, 2150, 1700, 1720, 1760, 1830, 1900, 2540, 2340, 2520, 2700, 2880, 2930, 3380, 2950, 2850];
const CONVERSIONS = [42, 44, 46, 49, 51, 53, 58, 55, 54, 52, 50, 48, 46, 56, 44, 45, 47, 49, 51, 62, 59, 64, 68, 72, 74, 80, 76, 78];

function smoothPath(points: [number, number][]) {
  if (points.length < 2) return '';
  let d = `M${points[0][0]},${points[0][1]}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d;
}

const W = 640;
const H = 300;
const PAD = { l: 48, r: 48, t: 16, b: 32 };

function LineChart2() {
  const [hi, setHi] = useState<number | null>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const iw = W - PAD.l - PAD.r;
  const ih = H - PAD.t - PAD.b;
  const maxS = 4000;
  const maxC = 120;
  const x = (i: number) => PAD.l + (i / (SESSIONS.length - 1)) * iw;
  const yS = (v: number) => PAD.t + ih - (v / maxS) * ih;
  const yC = (v: number) => PAD.t + ih - (v / maxC) * ih;
  const sPts = SESSIONS.map((v, i) => [x(i), yS(v)] as [number, number]);
  const cPts = CONVERSIONS.map((v, i) => [x(i), yC(v)] as [number, number]);
  const sPath = smoothPath(sPts);
  const cPath = smoothPath(cPts);
  const area = `${sPath} L${x(SESSIONS.length - 1)},${PAD.t + ih} L${x(0)},${PAD.t + ih} Z`;

  const onMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const vx = ((e.clientX - r.left) / r.width) * W;
    const idx = Math.round(((vx - PAD.l) / iw) * (SESSIONS.length - 1));
    setHi(Math.min(SESSIONS.length - 1, Math.max(0, idx)));
  };

  return (
    <div ref={wrap} className="relative">
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="block h-auto w-full"
      role="img"
      aria-label="Sessions and conversions by day. Hover to read values."
      onMouseMove={onMove}
      onMouseLeave={() => setHi(null)}
    >
      {[0, 1, 2, 3, 4].map((i) => {
        const y = PAD.t + (ih / 4) * i;
        const left = `${(4 - i) * 1}K`;
        const right = `${(4 - i) * 30}`;
        return (
          <g key={i}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y} y2={y} stroke="var(--color-line)" />
            <text x={PAD.l - 10} y={y + 4} textAnchor="end" className="fill-ink-3 font-mono text-[10px]">{i === 4 ? '0K' : left}</text>
            <text x={W - PAD.r + 10} y={y + 4} textAnchor="start" className="fill-ink-3 font-mono text-[10px]">{i === 4 ? '0' : right}</text>
          </g>
        );
      })}
      <motion.path d={area} fill="var(--color-ink)" fillOpacity={0.06} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} />
      <motion.path d={sPath} fill="none" stroke="var(--color-ink)" strokeWidth={2.2} strokeLinecap="round" initial={{ pathLength: 0 } as never} animate={{ pathLength: 1 } as never} transition={{ duration: 1.2, ease: 'easeOut' }} />
      <motion.path d={cPath} fill="none" stroke="var(--color-ink-3)" strokeWidth={2.2} strokeLinecap="round" initial={{ pathLength: 0 } as never} animate={{ pathLength: 1 } as never} transition={{ duration: 1.2, ease: 'easeOut', delay: 0.15 }} />
      {['Day 1', 'Day 6', 'Day 11', 'Day 16', 'Day 21', 'Day 26', 'Day 30'].map((t, i) => (
        <text key={t} x={PAD.l + (i / 6) * iw} y={H - 8} textAnchor={i === 0 ? 'start' : i === 6 ? 'end' : 'middle'} className="fill-ink-3 font-mono text-[10px]">{t}</text>
      ))}
      {hi !== null && (
        <g pointerEvents="none">
          <line x1={x(hi)} x2={x(hi)} y1={PAD.t} y2={PAD.t + ih} stroke="var(--color-ink-3)" strokeDasharray="3 3" />
          <circle cx={x(hi)} cy={yS(SESSIONS[hi])} r={4.5} fill="var(--color-ink)" stroke="var(--color-surface)" strokeWidth={2} />
          <circle cx={x(hi)} cy={yC(CONVERSIONS[hi])} r={4.5} fill="var(--color-ink-3)" stroke="var(--color-surface)" strokeWidth={2} />
        </g>
      )}
    </svg>
    {hi !== null && (
      <div
        className="pointer-events-none absolute top-2 z-10 w-44 rounded-xl border border-line bg-surface px-3.5 py-2.5 text-xs shadow-sm"
        style={{ left: `clamp(8px, calc(${(x(hi) / W) * 100}% - 88px), calc(100% - 184px))` }}
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-3">Day {hi + 1}</p>
        <p className="mt-1.5 flex items-center justify-between text-ink-2"><span className="flex items-center gap-2"><span className="size-2 rounded-full bg-ink" />Sessions</span><span className="font-semibold tabular-nums text-ink">{SESSIONS[hi].toLocaleString('en-IN')}</span></p>
        <p className="mt-1 flex items-center justify-between text-ink-2"><span className="flex items-center gap-2"><span className="size-2 rounded-full bg-ink-3" />Conversions</span><span className="font-semibold tabular-nums text-ink">{CONVERSIONS[hi]}</span></p>
      </div>
    )}
    </div>
  );
}


const SPEND = [4500, 5200, 6100, 5400, 4950, 4300, 3800, 3700, 5300, 4700, 5400, 5700, 5600, 5150, 5600, 4000, 3900, 4300, 4950, 5550, 5800, 7100, 5800, 5350, 4700, 4200, 4100, 5650, 5150, 5800];

function BarsChart() {
  const iw = W - PAD.l - PAD.r;
  const ih = H - PAD.t - PAD.b;
  const max = 7500;
  const bw = iw / SPEND.length;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label="Daily spend">
      {[0, 1, 2, 3, 4].map((i) => {
        const y = PAD.t + (ih / 4) * i;
        const v = Math.round((max * (4 - i)) / 4 / 1000);
        return (
          <g key={i}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y} y2={y} stroke="var(--color-line)" />
            <text x={PAD.l - 10} y={y + 4} textAnchor="end" className="fill-ink-3 font-mono text-[10px]">₹{v}K</text>
          </g>
        );
      })}
      {SPEND.map((v, i) => {
        const h = (v / max) * ih;
        return (
          <motion.rect
            key={i}
            x={PAD.l + i * bw + bw * 0.22}
            width={bw * 0.56}
            rx={3}
            y={PAD.t + ih - h}
            height={h}
            fill="var(--color-ink-2)"
            initial={{ height: 0, y: PAD.t + ih }}
            animate={{ height: h, y: PAD.t + ih - h }}
            transition={{ duration: 0.7, delay: i * 0.02, ease: 'easeOut' }}
          />
        );
      })}
      {['Day 1', 'Day 11', 'Day 21', 'Day 30'].map((t, i) => (
        <text key={t} x={PAD.l + [0, 10, 20, 29][i] * bw + bw / 2} y={H - 8} textAnchor="middle" className="fill-ink-3 font-mono text-[10px]">{t}</text>
      ))}
    </svg>
  );
}

const FUNNEL = [
  { label: 'Reach', value: 312000, color: 'var(--color-ink)' },
  { label: 'Link clicks', value: 9400, color: 'var(--color-ink-2)' },
  { label: 'Landing views', value: 6100, color: 'var(--color-ink-3)' },
  { label: 'Purchases', value: 214, color: 'var(--color-good)' },
];

function FunnelChart() {
  const max = FUNNEL[0].value;
  return (
    <div className="flex flex-col gap-4 py-2">
      {FUNNEL.map((s, i) => {
        const pct = Math.max(3, (s.value / max) * 100);
        return (
          <div key={s.label} className="grid grid-cols-[120px_1fr] items-center gap-4">
            <span className="text-sm text-ink-2">{s.label}</span>
            <div className="relative h-12 rounded-xl bg-surface-2">
              <motion.div
                className="absolute inset-y-0 left-0 flex items-center rounded-xl px-4 text-sm font-semibold text-white"
                style={{ backgroundColor: s.color }}
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.9, delay: i * 0.12, ease: 'easeOut' }}
              >
                <span className="whitespace-nowrap">{s.value.toLocaleString('en-US')}</span>
              </motion.div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

const DONUT = [
  { label: 'Reels', value: 46, color: 'var(--color-ink)' },
  { label: 'Stories', value: 28, color: 'var(--color-ink-3)' },
  { label: 'Feed', value: 18, color: 'var(--color-ink-2)' },
  { label: 'Carousels', value: 8, color: 'var(--color-good)' },
];

function DonutChart() {
  const r = 84;
  const c = 2 * Math.PI * r;
  let acc = 0;
  return (
    <div className="flex flex-col items-center gap-8 sm:flex-row sm:justify-center">
      <svg viewBox="0 0 220 220" className="size-56 shrink-0" role="img" aria-label="Engagement by format">
        <g transform="rotate(-90 110 110)">
          {DONUT.map((d) => {
            const len = (d.value / 100) * c;
            const offset = -acc;
            acc += len;
            return (
              <motion.circle
                key={d.label}
                cx="110"
                cy="110"
                r={r}
                fill="none"
                stroke={d.color}
                strokeWidth={26}
                strokeDasharray={`${len} ${c - len}`}
                strokeDashoffset={offset}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
              />
            );
          })}
        </g>
        <text x="110" y="106" textAnchor="middle" className="fill-ink text-[30px] font-semibold">46%</text>
        <text x="110" y="128" textAnchor="middle" className="fill-ink-3 font-mono text-[11px] uppercase tracking-[0.14em]">Reels</text>
      </svg>
      <ul className="w-full max-w-xs space-y-3">
        {DONUT.map((d) => (
          <li key={d.label} className="flex items-center justify-between gap-6 text-sm">
            <span className="inline-flex items-center gap-2.5 text-ink-2"><span className="size-2.5 rounded-sm" style={{ backgroundColor: d.color }} aria-hidden />{d.label}</span>
            <span className="font-semibold tabular-nums text-ink">{d.value}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function PlatformViews() {
  const [tab, setTab] = useState<Tab>('analytics');

  return (
    <div>
      <div role="tablist" aria-label="Platform" className="inline-flex flex-wrap gap-1 rounded-full border border-line bg-surface p-1.5">
        {TABS.map((t) => {
          const active = tab === t.key;
          const Icon = t.icon;
          return (
            <button
              key={t.key}
              role="tab"
              aria-selected={active}
              onClick={() => setTab(t.key)}
              className={`relative inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors ${
                active ? 'text-white' : 'text-ink-3 hover:text-ink'
              }`}
            >
              {active && (
                <motion.span layoutId="platform-pill" className="absolute inset-0 rounded-full pill-3d" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />
              )}
              <span className="relative z-10 inline-flex items-center gap-2">
                <Icon className="size-4" aria-hidden />
                {t.label}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-[300px_1fr]">
        <div className="grid gap-4">
          <AnimatePresence mode="popLayout">
            {KPIS[tab].map((k) => (
              <motion.div
                key={tab + k.label}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="rounded-2xl border border-line bg-surface p-5"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-3">{k.label}</p>
                <p className="mt-2 text-[32px] font-semibold tracking-[-0.02em] text-ink">{k.value}</p>
                <p className={`mt-1 text-sm ${k.good ? 'text-good' : 'text-warn'}`}>{k.delta}</p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold tracking-tight">{CHART_TITLE[tab]}</h3>
              <p className="mt-1 text-sm text-ink-3">Sample data, illustrative only</p>
            </div>
            <div className="hidden items-center gap-4 text-xs text-ink-3 sm:flex">
              <span className="inline-flex items-center gap-2"><span className="size-2.5 rounded-sm bg-ink" aria-hidden />Sessions</span>
              <span className="inline-flex items-center gap-2"><span className="size-2.5 rounded-sm bg-amber" aria-hidden />Conversions</span>
            </div>
          </div>
          <div className="mt-6">
            {tab === 'analytics' && <LineChart2 />}
            {tab === 'ads' && <BarsChart />}
            {tab === 'meta' && <FunnelChart />}
            {tab === 'insta' && <DonutChart />}
          </div>
        </div>
      </div>
    </div>
  );
}
