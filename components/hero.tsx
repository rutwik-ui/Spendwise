
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { GoogleAnalyticsMark, GoogleAdsMark, MetaMark, InstagramMark } from '@/components/brand-mark';
import { FloatTile } from './float-tile';

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="relative mx-auto max-w-[1200px] px-5 pb-20 pt-20 md:px-10 md:pt-28">
        {/* tiles sit in the same 1200px content frame as the copy, so their edges line up with the page grid */}
        <div aria-hidden className="pointer-events-none absolute inset-x-5 inset-y-0 md:inset-x-10">
          {/* floating tiles sit in the gutters so they never touch the copy */}
          <FloatTile icon={GoogleAnalyticsMark} label="Analytics" tone="#0a0a0a" className="left-0 top-16" size="lg" />
          <FloatTile icon={GoogleAdsMark} label="Google Ads" tone="#171717" className="right-0 top-10" size="md" delay={0.4} />
          <FloatTile icon={MetaMark} label="Meta Ads" tone="#262626" className="left-0 top-[36%]" size="md" delay={0.8} />
          <FloatTile icon={InstagramMark} label="Instagram" tone="#404040" className="right-0 top-[44%]" size="sm" delay={1.2} />

        </div>

        <div className="mx-auto flex max-w-[1000px] flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs text-ink-2 shadow-[0_1px_0_rgba(0,0,0,0.03)]">
            <span className="size-1.5 rounded-full bg-ink" aria-hidden />
            Free check · about 2 minutes · No login
          </span>

          <h1 className="mx-auto mt-7 max-w-[1000px] text-balance text-[44px] font-semibold leading-[1.02] tracking-[-0.035em] text-ink sm:text-[60px] md:text-[72px] xl:text-[76px]">
            Find where your ad budget leaks before you add more.
          </h1>

          <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-ink-3 md:text-lg">
            Enter 30 days of performance data from your ad account. Get a 300 to 900 health score, a budget split checked against
            target, a Meta or Google recommendation, and three fixes ranked by impact.
          </p>

          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
            <Link
              href="/check/"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-navy px-6 text-[15px] font-medium text-white ring-1 ring-white/10 shadow-[0_10px_24px_-12px_rgba(0,0,0,0.6)] transition-transform active:scale-[0.98]"
            >
              Start the free check
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>
            <Link
              href="/#method"
              className="inline-flex h-12 items-center rounded-full border border-line bg-surface px-6 text-[15px] font-medium text-ink transition-colors hover:border-line-2"
            >
              See how the score works
            </Link>
          </div>

          <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-ink-3">
            <li className="flex items-center gap-2"><Check className="size-3.5 text-good" aria-hidden />No login</li>
            <li className="flex items-center gap-2"><Check className="size-3.5 text-good" aria-hidden />About 2 minutes</li>
            <li className="flex items-center gap-2"><Check className="size-3.5 text-good" aria-hidden />Consent before storage</li>
          </ul>
        </div>

        {/* Product preview: a sample account in the same visual language as the tool */}
        <div className="relative mx-auto mt-16 w-full max-w-[1040px] rounded-2xl border border-line bg-surface p-3 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.25)]">
          <div className="grid gap-3 md:grid-cols-[200px_1fr]">
            <aside className="hidden rounded-xl bg-surface-2 p-4 md:block">
              <div className="flex items-center gap-2.5">
                <span className="size-7 rounded-lg bg-navy" aria-hidden />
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
                  { k: 'ROAS', v: '2.4x', d: '+0.3 vs prior', g: true },
                  { k: 'Cost per lead', v: '₹264', d: 'Under ₹350 target', g: true },
                  { k: 'Monthly spend', v: '₹1.5L', d: 'Daily budget ₹5,000', g: null },
                  { k: 'Health score', v: '742', d: 'Good band', g: true },
                ].map((c) => (
                  <div key={c.k} className="rounded-xl border border-line bg-surface p-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-3">{c.k}</p>
                    <p className="mt-2 text-2xl font-semibold tracking-tight">{c.v}</p>
                    <p className={`mt-1 text-xs ${c.g === true ? 'text-good' : c.g === false ? 'text-warn' : 'text-ink-3'}`}>{c.d}</p>
                  </div>
                ))}
              </div>
              <div className="mt-3 grid gap-3 md:grid-cols-[1.4fr_1fr]">
                <div className="rounded-xl border border-line bg-surface p-5">
                  <p className="text-sm font-semibold">ROAS against spend</p>
                  <p className="mt-1 text-xs text-ink-3">Last 30 days, sample data</p>
                  <div className="mt-5 flex h-28 items-end gap-1.5">
                    {[38, 52, 46, 61, 58, 70, 64, 77, 72, 84, 80, 92].map((h, i) => (
                      <span key={i} className="flex-1 rounded-t-md bg-ink-2/80" style={{ height: `${h}%` }} />
                    ))}
                  </div>
                </div>
                <div className="rounded-xl border border-line bg-surface p-5">
                  <p className="text-sm font-semibold">Budget split</p>
                  <p className="mt-1 text-xs text-ink-3">Target 50 / 30 / 20</p>
                  <div className="mt-5 space-y-3 text-xs">
                    {[['Always-on', 52, 'bg-ink'], ['Testing', 28, 'bg-ink-2'], ['Lead magnet', 20, 'bg-ink-3']].map(([n, v, c]) => (
                      <div key={n as string} className="grid grid-cols-[84px_1fr_36px] items-center gap-3">
                        <span className="text-ink-2">{n}</span>
                        <div className="h-2 rounded-full bg-surface-2"><div className={`h-2 rounded-full ${c}`} style={{ width: `${v}%` }} /></div>
                        <span className="text-right tabular-nums text-ink-2">{v}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
