import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { GoogleAnalyticsMark, GoogleAdsMark, MetaMark, InstagramMark } from '@/components/brand-mark';
import { TiltCard } from '@/components/tilt-card';

const SOURCES = [
  { name: 'Google Analytics', Mark: GoogleAnalyticsMark },
  { name: 'Google Ads', Mark: GoogleAdsMark },
  { name: 'Meta Ads', Mark: MetaMark },
  { name: 'Instagram', Mark: InstagramMark },
];

const BARS = [38, 52, 46, 61, 58, 70, 64, 77, 72, 84, 80, 92];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-line">
      {/* Solid dot field: a fixed grid of dots, no gradients */}
      <svg aria-hidden className="pointer-events-none absolute inset-0 -z-10 h-full w-full text-line-2" width="100%" height="100%">
        <defs>
          <pattern id="dots" width="28" height="28" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1.1" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dots)" opacity="0.55" />
      </svg>

      <div className="mx-auto max-w-[1200px] px-5 pb-24 pt-20 md:px-10 md:pt-28">
        <div className="mx-auto flex max-w-[980px] flex-col items-center text-center">
          <span className="inline-flex max-w-full items-center gap-2 whitespace-nowrap rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-2 sm:text-[11px] sm:tracking-[0.14em]">
            <span className="relative flex size-1.5" aria-hidden>
              <span className="absolute inset-0 animate-ping rounded-full bg-ink opacity-40" />
              <span className="relative size-1.5 rounded-full bg-ink" />
            </span>
            Free check · about 2 minutes · No login
          </span>

          <h1 className="mt-8 text-balance text-[44px] font-semibold leading-[1.02] tracking-[-0.035em] text-ink sm:text-[60px] md:text-[72px] xl:text-[80px]">
            Find where your ad budget{' '}
            <span className="relative whitespace-nowrap">
              leaks
              <svg aria-hidden className="absolute -bottom-2 left-0 h-3 w-full text-ink-3" viewBox="0 0 100 12" preserveAspectRatio="none">
                <path d="M2 8 Q 25 2 50 7 T 98 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </span>{' '}
            before you add more.
          </h1>

          <p className="mt-7 max-w-2xl text-[17px] leading-relaxed text-ink-3 md:text-lg">
            Enter 30 days of performance data from one ad account. Get a 300 to 900 health score, a budget split checked against
            target, a Meta or Google recommendation, and three fixes ranked by impact.
          </p>

          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
            <Link
              href="/check/"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-navy px-6 text-[15px] font-medium text-white ring-1 ring-white/10 transition duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-12px_rgba(0,0,0,0.6)] active:translate-y-0 active:scale-[0.97]"
            >
              Start the free check
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>
            <Link
              href="/#method"
              className="inline-flex h-12 items-center rounded-full border border-line bg-surface px-6 text-[15px] font-medium text-ink transition duration-300 ease-out hover:-translate-y-0.5 hover:border-line-2 active:scale-[0.97]"
            >
              How the score works
            </Link>
          </div>

          <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-ink-3">
            {['No login', 'About 2 minutes', 'Consent before storage'].map((x) => (
              <li key={x} className="flex items-center gap-2">
                <Check className="size-3.5 text-ink" aria-hidden />
                {x}
              </li>
            ))}
          </ul>
        </div>

        {/* Source strip: the four places the numbers come from */}
        <div className="mx-auto mt-16 max-w-[820px]">
          <p className="text-center font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Built for the numbers from</p>
          <ul className="mt-6 grid grid-cols-2 divide-x divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface sm:grid-cols-4 sm:divide-y-0">
            {SOURCES.map(({ name, Mark }) => (
              <li key={name} className="flex items-center justify-center gap-2.5 whitespace-nowrap px-3 py-5 text-[13px] font-medium text-ink-2 sm:gap-3 sm:px-4 sm:text-sm">
                <Mark className="size-5 text-ink" />
                {name}
              </li>
            ))}
          </ul>
        </div>

        {/* Product preview: a sample account, with a live-looking score gauge and chart */}
        <TiltCard max={4} className="relative mx-auto mt-14 w-full max-w-[1040px]">
        <div className="rounded-2xl border border-line bg-surface p-3 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.5)]">
          <div className="grid gap-3 md:grid-cols-[200px_1fr]">
            <aside className="hidden rounded-xl bg-surface-2 p-4 md:block">
              <div className="flex items-center gap-2.5">
                <span className="grid size-7 place-items-center rounded-lg bg-navy font-mono text-[11px] text-white">SA</span>
                <span className="text-sm font-semibold">Sample account</span>
              </div>
              <ul className="mt-6 space-y-1 text-sm">
                {['Overview', 'Campaigns', 'Budget split', 'Fixes', 'Report'].map((x, i) => (
                  <li key={x} className={`rounded-lg px-3 py-2 ${i === 0 ? 'bg-surface font-medium text-ink' : 'text-ink-3'}`}>{x}</li>
                ))}
              </ul>
            </aside>
            <div className="rounded-xl bg-canvas p-5 md:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="text-base font-semibold">Overview</span>
                  <span className="rounded-full border border-line bg-surface px-2.5 py-0.5 text-xs text-ink-3">Meta + Google</span>
                </div>
                <div className="flex rounded-full border border-line bg-surface p-1 text-xs">
                  {['7d', '30d', '90d'].map((x) => (
                    <span key={x} className={`rounded-full px-3 py-1 ${x === '30d' ? 'bg-navy text-white' : 'text-ink-3'}`}>{x}</span>
                  ))}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
                {[
                  { k: 'ROAS', v: '2.4x', d: '+0.3 vs prior' },
                  { k: 'Cost per lead', v: '₹264', d: 'Under ₹350 target' },
                  { k: 'Monthly spend', v: '₹1.5L', d: 'Daily budget ₹5,000' },
                  { k: 'Health score', v: '742', d: 'Good band' },
                ].map((c) => (
                  <div key={c.k} className="rounded-xl border border-line bg-surface p-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-3">{c.k}</p>
                    <p className="mt-2 text-2xl font-semibold tabular-nums tracking-tight">{c.v}</p>
                    <p className="mt-1 text-xs text-ink-3">{c.d}</p>
                  </div>
                ))}
              </div>

              <div className="mt-3 grid gap-3 md:grid-cols-[1.4fr_1fr]">
                <div className="rounded-xl border border-line bg-surface p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-semibold">ROAS against spend</p>
                      <p className="mt-1 text-xs text-ink-3">Last 30 days, sample data</p>
                    </div>
                    <span className="font-mono text-[11px] text-ink-3">2.4x now</span>
                  </div>
                  <div className="mt-6 flex h-32 items-end gap-1.5" role="img" aria-label="Sample ROAS bars, rising over 30 days">
                    {BARS.map((h, i) => (
                      <span
                        key={i}
                        className={`flex-1 rounded-t-[4px] ${i === BARS.length - 1 ? 'bg-ink' : 'bg-ink-2/70'}`}
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-line bg-surface p-5">
                  <p className="text-sm font-semibold">Health score</p>
                  <p className="mt-1 text-xs text-ink-3">Out of 900 · Good band</p>
                  <div className="mt-5 flex items-center gap-5">
                    <svg viewBox="0 0 120 120" className="size-24 shrink-0 -rotate-90" aria-hidden>
                      <circle cx="60" cy="60" r="50" fill="none" stroke="currentColor" strokeWidth="10" className="text-surface-2" />
                      <circle
                        cx="60" cy="60" r="50" fill="none" stroke="currentColor" strokeWidth="10" strokeLinecap="round"
                        className="text-ink" strokeDasharray={`${(742 - 300) / 600 * 314} 314`}
                      />
                    </svg>
                    <div>
                      <p className="text-3xl font-semibold tabular-nums">742</p>
                      <p className="mt-1 text-xs text-ink-3">Tracking is on. Three fixes are ranked.</p>
                    </div>
                  </div>
                  <div className="mt-5 space-y-2.5 text-xs">
                    {[['Efficiency', 78], ['Creative', 72], ['Budget', 74]].map(([n, v]) => (
                      <div key={n as string} className="grid grid-cols-[72px_1fr_28px] items-center gap-3">
                        <span className="text-ink-2">{n}</span>
                        <div className="h-1.5 rounded-full bg-surface-2"><div className="h-1.5 rounded-full bg-ink" style={{ width: `${v}%` }} /></div>
                        <span className="text-right tabular-nums text-ink-2">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        </TiltCard>
      </div>
    </section>
  );
}
