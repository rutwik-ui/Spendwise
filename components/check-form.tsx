'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Lock } from 'lucide-react';
import type { Category, Inputs, Objective } from '@/lib/score';
import { evaluate } from '@/lib/score';

const CATEGORIES: { key: Category; title: string; copy: string }[] = [
  { key: 'd2c', title: 'D2C / E-commerce', copy: 'Brands selling online, including marketplaces.' },
  { key: 'b2b', title: 'B2B (FMCG / product)', copy: 'Always-on lead campaigns, tests and lead magnets.' },
  { key: 'other', title: 'Other', copy: 'Services, apps and anything else running paid media.' },
];

const SPEND = [
  { key: 'lt1', label: 'Under ₹1 lakh a month' },
  { key: '1to3', label: '₹1 to 3 lakh a month' },
  { key: '3to5', label: '₹3 to 5 lakh a month' },
  { key: '5plus', label: '₹5 lakh a month or more' },
];

const PLATFORMS = [
  { key: 'meta', label: 'Meta only' },
  { key: 'google', label: 'Google only' },
  { key: 'both', label: 'Both Meta and Google' },
];

const GOALS: { key: Objective; label: string }[] = [
  { key: 'sales', label: 'Sales' },
  { key: 'traffic', label: 'Traffic' },
  { key: 'leads', label: 'Leads' },
];

type Form = {
  brand: string; name: string; email: string; website: string;
  category: Category | ''; spend: string; platform: string; goals: Objective[];
  roas: string; campaigns: string; cpl: string; ctr: string; frequency: string;
  dailyBudget: string; budgetChange: string; tracking: boolean;
  alwaysOn: string; testing: string; leadMagnet: string;
  splitAwareness: string; splitSales: string; splitRetargeting: string;
  consent: boolean; company_url: string;
};

const EMPTY: Form = {
  brand: '', name: '', email: '', website: '',
  category: '', spend: '', platform: '', goals: [],
  roas: '', campaigns: '', cpl: '', ctr: '', frequency: '',
  dailyBudget: '', budgetChange: '', tracking: false,
  alwaysOn: '', testing: '', leadMagnet: '',
  splitAwareness: '', splitSales: '', splitRetargeting: '',
  consent: false, company_url: '',
};

const STEPS = [
  { id: 'business', label: 'Business' },
  { id: 'performance', label: 'Performance' },
  { id: 'split', label: 'Budget split' },
  { id: 'consent', label: 'Consent' },
];

const num = (v: string) => (v.trim() === '' ? null : Number(v.replace(/,/g, '')));

export function CheckForm() {
  const [f, setF] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const cat = new URLSearchParams(window.location.search).get('category');
    if (cat === 'd2c' || cat === 'b2b' || cat === 'other') setF((s) => ({ ...s, category: cat }));
  }, []);

  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF((s) => ({ ...s, [k]: v }));
  const isD2C = f.category === 'd2c';

  function validate(): Record<string, string> {
    const e: Record<string, string> = {};
    if (!f.brand.trim()) e.brand = 'Enter the brand name.';
    if (!f.name.trim()) e.name = 'Enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = 'Enter a valid email address.';
    if (f.website.trim() && !/^https?:\/\/.+\..+/.test(f.website.trim())) e.website = 'Enter a full web address that starts with https://';
    if (!f.category) e.category = 'Choose a category.';
    if (!f.spend) e.spend = 'Choose a monthly spend band.';
    if (!f.platform) e.platform = 'Choose a platform.';
    if (f.goals.length === 0) e.goals = 'Choose at least one goal.';
    const roas = num(f.roas);
    if (roas === null || Number.isNaN(roas) || roas < 0 || roas > 50) e.roas = 'ROAS is required. Enter 0 if you have none yet.';
    const campaigns = num(f.campaigns);
    if (campaigns === null || Number.isNaN(campaigns) || campaigns < 1 || campaigns > 500) e.campaigns = 'Enter how many campaigns are running (1 to 500).';
    if (!isD2C) {
      const parts = [f.alwaysOn, f.testing, f.leadMagnet].map(num);
      if (parts.some((p) => p !== null)) {
        const sum = parts.reduce<number>((a, b) => a + (b ?? 0), 0);
        if (Math.abs(sum - 100) > 2) e.split = `The split adds to ${sum}%, not 100%.`;
      }
    } else {
      const parts = [f.splitAwareness, f.splitSales, f.splitRetargeting].map(num);
      if (parts.some((p) => p !== null)) {
        const sum = parts.reduce<number>((a, b) => a + (b ?? 0), 0);
        if (Math.abs(sum - 100) > 2) e.split = `The split adds to ${sum}%, not 100%.`;
      }
    }
    if (!f.consent) e.consent = 'Tick the consent box to continue.';
    return e;
  }

  function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    if (f.company_url.trim() !== '') return; // honeypot: silently drop bot submissions
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) {
      const first = document.querySelector<HTMLElement>('[aria-invalid="true"]');
      first?.focus();
      return;
    }
    setSubmitting(true);
    const inputs: Inputs = {
      category: f.category as Category,
      objective: f.goals[0],
      roas: num(f.roas) ?? 0,
      cpl: num(f.cpl),
      ctr: num(f.ctr),
      frequency: num(f.frequency),
      budgetChange: num(f.budgetChange),
      campaigns: num(f.campaigns) ?? 1,
      alwaysOn: isD2C ? null : num(f.alwaysOn),
      testing: isD2C ? null : num(f.testing),
      leadMagnet: isD2C ? null : num(f.leadMagnet),
      tracking: f.tracking,
      qualifiedRate: null,
    };
    const result = evaluate(inputs);
    const d2cSplit = isD2C ? { awareness: num(f.splitAwareness), sales: num(f.splitSales), retargeting: num(f.splitRetargeting) } : null;
    const payload = JSON.stringify({ brand: f.brand.trim(), website: f.website.trim(), inputs, result, d2cSplit });
    try {
      sessionStorage.setItem('ahc-report', payload);
    } catch {
      /* storage can be blocked in some browsers; the URL carries the report instead */
    }
    // The URL fragment is never sent to the server, and works where storage is blocked.
    const encoded = btoa(unescape(encodeURIComponent(payload))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    window.location.href = `/report/#d=${encoded}`;
  }

  const [active, setActive] = useState(STEPS[0].id);
  useEffect(() => {
    const els = STEPS.map((st) => document.getElementById(st.id)).filter(Boolean) as HTMLElement[];
    if (typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-30% 0px -60% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  const activeIndex = Math.max(0, STEPS.findIndex((st) => st.id === active));

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-8 lg:grid-cols-[260px_1fr]">
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="mb-4 h-1 overflow-hidden rounded-full bg-surface-2" aria-hidden>
          <div className="h-1 rounded-full bg-ink transition-[width] duration-500" style={{ width: `${((activeIndex + 1) / STEPS.length) * 100}%` }} />
        </div>
        <ol className="space-y-1">
          {STEPS.map((s, i) => {
            const on = s.id === active;
            return (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={on ? 'step' : undefined}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${on ? 'bg-surface font-medium text-ink ring-1 ring-line' : 'text-ink-3 hover:text-ink'}`}
                >
                  <span className={`grid size-6 place-items-center rounded-full border font-mono text-[11px] ${on ? 'border-ink bg-ink text-canvas' : 'border-line'}`}>{i + 1}</span>
                  {s.label}
                </a>
              </li>
            );
          })}
        </ol>
        <div className="mt-8 rounded-xl border border-line bg-surface p-5 text-sm leading-relaxed text-ink-3">
          <p className="flex items-center gap-2 font-medium text-ink-2"><Lock className="size-4" aria-hidden />Your numbers stay private</p>
          <p className="mt-2">Score is calculated in your browser. Nothing is sent until you submit and consent.</p>
        </div>
      </aside>

      <div className="space-y-6">
        {/* Honeypot: hidden from people, filled by bots */}
        <div className="absolute -left-[9999px] h-0 overflow-hidden" aria-hidden>
          <label>Company URL<input tabIndex={-1} autoComplete="off" value={f.company_url} onChange={(e) => set('company_url', e.target.value)} /></label>
        </div>

        <Panel id="business" title="Business" copy="Who the account belongs to, and the category that sets how the budget split is read.">
          <div className="grid gap-5 md:grid-cols-2">
            <Text label="Brand name" value={f.brand} onChange={(v) => set('brand', v)} error={errors.brand} />
            <Text label="Website (optional)" value={f.website} onChange={(v) => set('website', v)} placeholder="https://" error={errors.website} />
            <Text label="Your name" value={f.name} onChange={(v) => set('name', v)} error={errors.name} />
            <Text label="Work email" type="email" value={f.email} onChange={(v) => set('email', v)} error={errors.email} />
          </div>

          <Group label="Category" error={errors.category}>
            <div className="grid gap-3 md:grid-cols-3">
              {CATEGORIES.map((c) => {
                const on = f.category === c.key;
                return (
                  <button key={c.key} type="button" aria-pressed={on} onClick={() => set('category', c.key)}
                    className={`rounded-xl border p-4 text-left transition-colors ${on ? 'border-transparent pill-3d text-white' : 'border-line bg-surface hover:border-line-2'}`}>
                    <span className="block text-sm font-semibold">{c.title}</span>
                    <span className={`mt-1.5 block text-xs leading-relaxed ${on ? 'text-white/70' : 'text-ink-3'}`}>{c.copy}</span>
                  </button>
                );
              })}
            </div>
          </Group>

          <div className="grid gap-5 md:grid-cols-2">
            <Select label="Monthly spend" value={f.spend} onChange={(v) => set('spend', v)} error={errors.spend} options={SPEND} />
            <Select label="Platforms in use" value={f.platform} onChange={(v) => set('platform', v)} error={errors.platform} options={PLATFORMS} />
          </div>

          <Group label="Main goals (choose all that apply)" error={errors.goals}>
            <div className="flex flex-wrap gap-2">
              {GOALS.map((g) => {
                const on = f.goals.includes(g.key);
                return (
                  <button key={g.key} type="button" aria-pressed={on}
                    onClick={() => set('goals', on ? f.goals.filter((x) => x !== g.key) : [...f.goals, g.key])}
                    className={`inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm transition-colors ${on ? 'border-transparent pill-3d text-white' : 'border-line bg-surface text-ink-2 hover:border-line-2'}`}>
                    {on && <Check className="size-4" aria-hidden />}{g.label}
                  </button>
                );
              })}
            </div>
          </Group>
        </Panel>

        <Panel id="performance" title="Last 30 days" copy="Enter the numbers from your ad account. Leave an optional field blank if you do not have it.">
          <div className="grid gap-5 md:grid-cols-3">
            <Text label="ROAS" suffix="x" inputMode="decimal" value={f.roas} onChange={(v) => set('roas', v)} error={errors.roas} />
            <Text label="Campaigns running" inputMode="numeric" value={f.campaigns} onChange={(v) => set('campaigns', v)} error={errors.campaigns} />
            <Text label="Daily budget" prefix="₹" inputMode="numeric" value={f.dailyBudget} onChange={(v) => set('dailyBudget', v)} />
            <Text label="CPP (cost per purchase)" prefix="₹" inputMode="numeric" value={f.cpl} onChange={(v) => set('cpl', v)} hint="Leave blank if you do not track purchases" />
            <Text label="Link CTR" suffix="%" inputMode="decimal" value={f.ctr} onChange={(v) => set('ctr', v)} />
            <Text label="Frequency" inputMode="decimal" value={f.frequency} onChange={(v) => set('frequency', v)} hint="Watch above 3" />
            <Text label="Budget change, last 30 days" suffix="%" inputMode="decimal" value={f.budgetChange} onChange={(v) => set('budgetChange', v)} />
            <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-line bg-surface p-4 md:col-span-2">
            <span>
              <span className="block text-sm font-medium">Conversion tracking is set up</span>
              <span className="mt-0.5 block text-xs text-ink-3">Pixel, Conversions API or GA4. Otherwise capped at 500.</span>
            </span>
            <span className="relative inline-flex h-6 w-11 shrink-0">
              <input type="checkbox" role="switch" className="peer sr-only" checked={f.tracking} onChange={(e) => set('tracking', e.target.checked)} />
              <span className="absolute inset-0 rounded-full bg-line-2 transition-colors peer-checked:bg-good" />
              <span className="absolute left-0.5 top-0.5 size-5 rounded-full bg-white shadow transition-transform peer-checked:translate-x-5" />
            </span>
          </label>
          </div>
        </Panel>

        <Panel id="split" title="Budget split" copy={isD2C ? 'D2C accounts split budget across brand awareness, sales and retargeting. Total must add to 100%.' : 'Share of spend in each bucket. Total must add to 100%. Target is 50 / 30 / 20.'}>
          {isD2C ? (
            <div className="grid gap-5 md:grid-cols-3">
              <Text label="Brand awareness" suffix="%" inputMode="numeric" value={f.splitAwareness} onChange={(v) => set('splitAwareness', v)} />
              <Text label="Sales" suffix="%" inputMode="numeric" value={f.splitSales} onChange={(v) => set('splitSales', v)} />
              <Text label="Retargeting" suffix="%" inputMode="numeric" value={f.splitRetargeting} onChange={(v) => set('splitRetargeting', v)} />
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-3">
              <Text label="Always-on lead campaign" suffix="%" inputMode="numeric" value={f.alwaysOn} onChange={(v) => set('alwaysOn', v)} />
              <Text label="Creative testing" suffix="%" inputMode="numeric" value={f.testing} onChange={(v) => set('testing', v)} />
              <Text label="Lead magnet" suffix="%" inputMode="numeric" value={f.leadMagnet} onChange={(v) => set('leadMagnet', v)} />
            </div>
          )}
          {errors.split && <p role="alert" className="mt-4 text-sm text-bad">{errors.split}</p>}
        </Panel>

        <Panel id="consent" title="Consent and submit" copy="We use these numbers to build your report. Tick the box to continue.">
          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-surface p-4">
            <input type="checkbox" className="mt-1 size-4 accent-navy" checked={f.consent} onChange={(e) => set('consent', e.target.checked)} aria-invalid={!!errors.consent} />
            <span className="text-sm leading-relaxed text-ink-2">
              I agree that Paarami can use these details to produce my report and contact me about it. I can ask for deletion at any time.
            </span>
          </label>
          {errors.consent && <p role="alert" className="mt-3 text-sm text-bad">{errors.consent}</p>}

          <div className="mt-8 flex flex-col-reverse items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Link href="/" className="text-center text-sm text-ink-3 hover:text-ink">Back to home</Link>
            <button type="submit" disabled={submitting}
              className="group inline-flex h-12 items-center justify-center gap-2 btn-3d rounded-full px-7 text-[15px] font-medium transition-transform active:scale-[0.98] disabled:opacity-60">
              {submitting ? 'Building your report…' : 'Get my health score'}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </button>
          </div>
        </Panel>
      </div>
    </form>
  );
}

function Panel({ id, title, copy, children }: { id: string; title: string; copy: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28 rounded-2xl border border-line surface-3d p-7 md:p-8">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink-3">{copy}</p>
      <div className="mt-7 space-y-6">{children}</div>
    </section>
  );
}

function Group({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="mb-3 text-sm font-medium text-ink-2">{label}</legend>
      {children}
      {error && <p role="alert" className="mt-2 text-sm text-bad">{error}</p>}
    </fieldset>
  );
}

function Text({ label, value, onChange, error, hint, prefix, suffix, type = 'text', inputMode, placeholder }: {
  label: string; value: string; onChange: (v: string) => void; error?: string; hint?: string;
  prefix?: string; suffix?: string; type?: string; inputMode?: 'text' | 'decimal' | 'numeric' | 'email'; placeholder?: string;
}) {
  const id = label.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-ink-2">{label}</label>
      <div className={`flex h-12 items-center gap-2 rounded-xl border bg-surface px-4 transition-colors focus-within:border-info ${error ? 'border-bad' : 'border-line'}`}>
        {prefix && <span className="text-sm text-ink-3">{prefix}</span>}
        <input id={id} type={type} inputMode={inputMode} value={value} placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)} aria-invalid={!!error}
          aria-describedby={error ? `${id}-err` : hint ? `${id}-hint` : undefined}
          className="min-w-0 flex-1 bg-transparent text-[15px] text-ink placeholder:text-ink-3/60 outline-none" />
        {suffix && <span className="text-sm text-ink-3">{suffix}</span>}
      </div>
      {error ? <p id={`${id}-err`} role="alert" className="mt-2 text-sm text-bad">{error}</p> : hint ? <p id={`${id}-hint`} className="mt-2 text-xs text-ink-3">{hint}</p> : null}
    </div>
  );
}

function Select({ label, value, onChange, error, options }: { label: string; value: string; onChange: (v: string) => void; error?: string; options: { key: string; label: string }[] }) {
  const id = label.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-ink-2">{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} aria-invalid={!!error}
        className={`h-12 w-full appearance-none rounded-xl border bg-surface bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%228%22 viewBox=%220 0 12 8%22><path d=%22M1 1l5 5 5-5%22 fill=none stroke=%22%230f1233%22 stroke-width=%221.6%22/></svg>')] bg-[length:12px_8px] bg-[right_16px_center] bg-no-repeat px-4 pr-10 text-[15px] text-ink outline-none focus:border-info ${error ? 'border-bad' : 'border-line'}`}>
        <option value="">Choose one</option>
        {options.map((o) => <option key={o.key} value={o.key}>{o.label}</option>)}
      </select>
      {error && <p role="alert" className="mt-2 text-sm text-bad">{error}</p>}
    </div>
  );
}
