import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Privacy and data · Ad Health Checker' };

const SECTIONS = [
  {
    t: 'What we collect',
    d: 'The brand, your name and work email, the website you give us, your category and spend band, and the account numbers you enter.',
  },
  {
    t: 'Why we collect it',
    d: 'To produce your health report and, if you agree on the form, to follow up about it. We do not show your numbers to other users. Benchmarks use only averages for groups of 10 or more brands.',
  },
  {
    t: 'Consent',
    d: 'Each record stores the version of the consent text you agreed to and the time you agreed. We store your IP address only as a salted hash.',
  },
  {
    t: 'How long we keep it',
    d: '[Owner to confirm the retention period before launch.]',
  },
  {
    t: 'Deleting your data',
    d: 'Ask us to delete your report and contact details through the contact details on the Paarami website. We remove the lead, the consent record, the report and any connected account tokens.',
  },
];

export default function PrivacyPage() {
  return (
    <section className="mx-auto max-w-[1200px] px-5 pb-24 pt-12 md:px-10 md:pt-16">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Privacy</p>
          <h1 className="mt-3 text-[40px] font-semibold leading-[1.05] tracking-[-0.035em] md:text-[52px]">How we use your data</h1>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-ink-3">This page describes how the tool works. It is not legal advice. It needs review before public launch.</p>
        </div>
        <div className="divide-y divide-line rounded-2xl border border-line bg-surface">
          {SECTIONS.map((s) => (
            <article key={s.t} className="grid gap-3 p-7 md:grid-cols-[200px_1fr] md:gap-8">
              <h2 className="text-[15px] font-semibold text-ink">{s.t}</h2>
              <p className="leading-relaxed text-ink-3">{s.d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
