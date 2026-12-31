import Link from 'next/link';
import { ArrowRight, BarChart3, Briefcase, Check, CircleGauge, Crosshair, Layers, ListChecks, Scale, ShieldCheck, ShoppingBag, Sparkles, Upload, Wallet } from 'lucide-react';
import { Hero } from '@/components/hero';
import { PlatformViews } from '@/components/platform-views';
import { Calculator } from '@/components/calculator';
import { SectionHead } from '@/components/section-head';
import { TiltCard } from '@/components/tilt-card';
import { ContactSpecialists } from '@/components/contact-specialists';

const PILLARS = [
  { name: 'Efficiency', w: 25, icon: CircleGauge },
  { name: 'Creative', w: 20, icon: Layers },
  { name: 'Budget', w: 20, icon: Wallet },
  { name: 'Tracking', w: 15, icon: Crosshair },
  { name: 'Stability', w: 10, icon: Scale },
  { name: 'Lead quality', w: 10, icon: ShieldCheck },
];

const STEPS = [
  { icon: Upload, t: 'Submit your data', d: "Enter one account's last 30 days: spend, ROAS, cost per lead or purchase, CTR, frequency and budget." },
  { icon: BarChart3, t: 'Receive your report', d: 'A 300 to 900 health score across six weighted areas, a budget check, a Meta or Google recommendation and ROAS projections.' },
  { icon: ListChecks, t: 'Act on three fixes', d: 'The top three improvements, ranked by likely impact. Start with the first and re-check after your next budget cycle.' },
];

const CATEGORIES = [
  { icon: ShoppingBag, t: 'D2C / E-commerce', d: 'Brands selling online, including marketplaces. Budget is split across brand awareness, sales and retargeting.', href: '/check/?category=d2c' },
  { icon: Briefcase, t: 'B2B (FMCG / product)', d: 'Product-focused businesses running always-on lead campaigns, creative tests and lead magnets.', href: '/check/?category=b2b' },
  { icon: Sparkles, t: 'Other', d: 'Services, apps and anything else that runs paid media for leads, sign-ups or enquiries.', href: '/check/?category=other' },
];

const BANDS = [
  { name: 'Excellent', range: '800+' },
  { name: 'Good', range: '700 to 799' },
  { name: 'Fair', range: '600 to 699' },
  { name: 'Poor', range: '450 to 599' },
  { name: 'Critical', range: 'Below 450' },
];

const FAQ = [
  { q: 'Is it free?', a: 'Yes. The check and the report are free.' },
  { q: 'Do I need to log in or connect my ad account?', a: 'No. You enter the numbers yourself. Nothing is connected to your account.' },
  { q: 'How accurate is the score?', a: 'It is a rule-based estimate built from the numbers you enter. It is not a forecast.' },
  { q: 'Is my data stored?', a: 'Only with your consent, and you can ask for deletion. The privacy page has the detail.' },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Platform views */}
      <section id="platforms" className="mx-auto max-w-[1200px] px-5 py-24 md:px-10">
        <SectionHead
          eyebrow="Live platform views"
          title="The four places your numbers live, in one view."
          copy="Switch platform to see the kind of view the check reads from: traffic and conversions, daily spend, the reach-to-purchase funnel, and engagement by format."
        />
        <div className="mt-12">
          <PlatformViews />
        </div>
      </section>

      {/* Method */}
      <section id="method" className="mx-auto max-w-[1200px] px-5 py-24 md:px-10">
        <SectionHead
          eyebrow="How it works"
          title="From raw numbers to one clear step."
          copy="The check does the arithmetic. You get a score you can compare, and the three changes most likely to matter."
          link={{ href: '/check/', label: 'Start the check' }}
        />
        <ol className="relative mt-12 grid gap-5 md:grid-cols-3">
          <span aria-hidden className="absolute left-0 right-0 top-[27px] hidden h-px bg-line md:block" />
          {STEPS.map((s, i) => (
            <li key={s.t} className="relative">
            <TiltCard max={4}>
            <div className="flex h-full flex-col rounded-2xl border border-line surface-3d p-7">
              <div className="flex items-center justify-between">
                <span className="relative z-10 grid size-14 place-items-center rounded-2xl border border-line-2 bg-canvas font-mono text-sm text-ink">0{i + 1}</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-3">{['Input', 'Output', 'Action'][i]}</span>
              </div>
              <h3 className="mt-8 flex items-center gap-3 text-xl font-semibold tracking-tight">
                <s.icon className="size-5 text-ink-3" aria-hidden />
                {s.t}
              </h3>
              <p className="mt-3 leading-relaxed text-ink-3">{s.d}</p>
            </div>
            </TiltCard>
            </li>
          ))}
        </ol>
      </section>

      {/* Score pillars */}
      <section className="mx-auto max-w-[1200px] px-5 pb-24 md:px-10">
        <div className="grid gap-5 lg:grid-cols-[1fr_1.2fr]">
          <div className="flex flex-col rounded-2xl border border-line surface-3d p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Score</p>
            <h2 className="mt-3 text-[30px] font-semibold leading-tight tracking-[-0.02em]">One number from 300 to 900.</h2>
            <p className="mt-4 leading-relaxed text-ink-3">Six weighted areas, shown separately, so you know exactly which one is pulling the score down.</p>
            <ul className="mt-8 space-y-3">
              {PILLARS.map((p) => {
                const Icon = p.icon;
                return (
                  <li key={p.name} className="flex items-center gap-4 rounded-xl border border-line px-4 py-3">
                    <Icon className="size-4 text-ink-3" aria-hidden />
                    <span className="flex-1 text-sm text-ink-2">{p.name}</span>
                    <span className="font-mono text-sm tabular-nums text-ink">{p.w}%</span>
                  </li>
                );
              })}
            </ul>
            <div className="mt-auto pt-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Score bands</p>
              <dl className="mt-4 space-y-2">
                {BANDS.map((b) => (
                  <div key={b.name} className="flex items-center justify-between rounded-xl bg-surface-2 px-4 py-2.5">
                    <dt className="text-sm font-medium text-ink">{b.name}</dt>
                    <dd className="font-mono text-xs tabular-nums text-ink-3">{b.range}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <div id="report" className="flex flex-col rounded-2xl border border-line surface-3d p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Inside the report</p>
            <h2 className="mt-3 text-[30px] font-semibold leading-tight tracking-[-0.02em]">Everything the score is built from.</h2>
            <p className="mt-4 leading-relaxed text-ink-3">Each number comes with the reason behind it, in plain language. Budget split, Meta or Google, and ROAS projections are on the same page.</p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {['Health score and pillars', 'Budget split against target', 'Meta or Google recommendation', 'ROAS and cost projections'].map((x) => (
                <div key={x} className="flex items-center gap-3 rounded-xl bg-surface-2 px-4 py-3.5 text-sm text-ink-2">
                  <Check className="size-4 text-good" aria-hidden />
                  {x}
                </div>
              ))}
            </div>
            <div className="mt-8 grid grid-cols-3 gap-3">
              {[['Score', '742'], ['Band', 'Good'], ['Weakest area', 'Creative 62']].map(([k, v]) => (
                <div key={k} className="rounded-xl border border-line px-4 py-3">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-3">{k}</p>
                  <p className="mt-1.5 text-base font-semibold tabular-nums">{v}</p>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Sample: three fixes, ranked</p>
              <ol className="mt-4 space-y-3">
                {[
                  ['Move ₹4,000 a week from testing to the best ad set', 'Efficiency'],
                  ['Refresh the creative. Frequency is 3.4 and CTR is falling', 'Creative'],
                  ['Add the purchase event to your tracking', 'Tracking'],
                ].map(([t, tag], i) => (
                  <li key={t} className="flex items-center gap-4 rounded-xl border border-line px-4 py-3">
                    <span className="grid size-7 shrink-0 place-items-center rounded-lg btn-3d font-mono text-xs">0{i + 1}</span>
                    <span className="flex-1 text-sm text-ink-2">{t}</span>
                    <span className="hidden rounded-full bg-surface-2 px-2.5 py-1 text-xs text-ink-3 sm:inline">{tag}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="mt-auto" />
            <Link href="/check/" className="group mt-8 inline-flex h-11 items-center gap-2 btn-3d rounded-full px-5 text-sm font-medium">
              Run your check
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section id="calculator" className="mx-auto max-w-[1200px] px-5 py-24 md:px-10">
        <SectionHead
          eyebrow="Calculator"
          title="Check the break-even before you raise the budget."
          copy="Set spend, ROAS and margin. The break-even ROAS is the return you need just to cover the cost of the ads."
        />
        <div className="mt-12">
          <Calculator />
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="mx-auto max-w-[1200px] px-5 py-24 md:px-10">
        <SectionHead eyebrow="Start" title="What are you checking?" copy="Pick the closest category. It changes how the budget split is read." />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {CATEGORIES.map((c) => (
            <TiltCard key={c.t} max={4}>
            <Link href={c.href} className="group flex h-full flex-col rounded-2xl border border-line surface-3d p-7 transition-[border-color,transform] duration-300 ease-out hover:border-line-2 active:scale-[0.99]">
              <c.icon className="size-5 text-ink-3" aria-hidden />
              <h3 className="mt-8 text-xl font-semibold tracking-tight">{c.t}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-ink-3">{c.d}</p>
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-ink">
                Start this check
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </span>
            </Link>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-[1200px] px-5 py-24 md:px-10">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Questions</p>
            <h2 className="mt-3 text-[34px] font-semibold leading-[1.1] tracking-[-0.03em] md:text-[40px]">Short answers.</h2>
            <p className="mt-4 leading-relaxed text-ink-3">The privacy page has the full detail.</p>
          </div>
          <div className="divide-y divide-line rounded-2xl border border-line surface-3d">
            {FAQ.map((f) => (
              <details key={f.q} className="group px-7 py-5 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[15px] font-medium text-ink">
                  {f.q}
                  <span className="grid size-7 place-items-center rounded-full border border-line text-ink-3 transition-transform group-open:rotate-45" aria-hidden>+</span>
                </summary>
                <p className="mt-3 max-w-xl leading-relaxed text-ink-3">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-[1200px] px-5 pb-24 md:px-10">
        <div className="relative isolate flex flex-col items-start justify-between gap-8 overflow-hidden rounded-3xl bg-navy p-10 text-white ring-1 ring-white/10 md:flex-row md:flex-wrap md:items-center md:p-14">
          <svg aria-hidden className="pointer-events-none absolute inset-0 -z-10 h-full w-full text-white/[0.08]" width="100%" height="100%">
            <defs>
              <pattern id="cta-dots" width="24" height="24" patternUnits="userSpaceOnUse">
                <circle cx="1.5" cy="1.5" r="1.1" fill="currentColor" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#cta-dots)" />
          </svg>
          <div className="max-w-xl">
            <h2 className="text-[32px] font-semibold leading-tight tracking-[-0.02em] md:text-[40px]">Start from the numbers you already have.</h2>
            <p className="mt-4 text-white/70">Last 30 days, a few minutes, and a clear next step.</p>
          </div>
          <Link href="/check/" className="btn-3d group inline-flex h-12 shrink-0 items-center gap-2 rounded-full px-6 text-[15px] font-medium">
            Start the free check
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
          <div className="relative w-full min-w-0 basis-full border-t border-white/15 pt-8">
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-white/60">Want the detailed breakdown? Talk to a specialist</p>
            <ContactSpecialists tone="dark" />
          </div>
        </div>
      </section>
    </>
  );
}
