import type { Metadata } from 'next';
import { CheckForm } from '@/components/check-form';

export const metadata: Metadata = { title: 'Check your ad account · Ad Health Checker' };

export default function CheckPage() {
  return (
    <section className="mx-auto max-w-[1200px] px-5 pb-24 pt-12 md:px-10 md:pt-16">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Free check · about 2 minutes</p>
      <h1 className="mt-3 text-[40px] font-semibold leading-[1.05] tracking-[-0.035em] md:text-[56px]">Check your ad account</h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-3 md:text-lg">Last 30 days of numbers. One account. No login and no connection to your ad platform.</p>
      <div className="mt-12">
        <CheckForm />
      </div>
    </section>
  );
}
