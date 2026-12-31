import { Mail, ArrowUpRight } from 'lucide-react';
import { WHATSAPP_PATH } from '@/lib/whatsapp-mark';

export const WHATSAPP_NUMBER_DISPLAY = '+91 70456 39696';
export const WHATSAPP_HREF = 'https://wa.me/917045639696?text=Hi%2C%20I%20want%20help%20with%20my%20ad%20account%20health%20check';
export const SALES_EMAIL = 'sales@paaramidigital.com';

/** Contact block for detailed help. Used in the footer and the closing CTA. */
export function ContactSpecialists({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark';
  return (
    <div className="grid min-w-0 gap-3 lg:grid-cols-2">
      <a
        href={WHATSAPP_HREF}
        target="_blank"
        rel="noopener noreferrer"
        className={`group flex items-center justify-between gap-4 rounded-2xl border px-5 py-4 transition duration-300 ease-out hover:-translate-y-0.5 active:scale-[0.98] ${dark ? 'border-white/15 hover:border-white/30' : 'border-line bg-surface hover:border-line-2'}`}
      >
        <span className="flex items-center gap-3.5">
          <span className={`grid size-10 place-items-center rounded-xl ${dark ? 'bg-white text-black' : 'bg-ink text-canvas'}`}>
            <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true"><path d={WHATSAPP_PATH} fill="currentColor" /></svg>
          </span>
          <span className="text-left">
            <span className={`block text-sm font-semibold ${dark ? 'text-white' : 'text-ink'}`}>Chat on WhatsApp</span>
            <span className={`block font-mono text-xs tabular-nums ${dark ? 'text-white/60' : 'text-ink-3'}`}>{WHATSAPP_NUMBER_DISPLAY}</span>
          </span>
        </span>
        <ArrowUpRight className={`size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${dark ? 'text-white/70' : 'text-ink-3'}`} aria-hidden />
      </a>
      <a
        href={`mailto:${SALES_EMAIL}?subject=Spendwise%20enquiry`}
        className={`group flex items-center justify-between gap-4 rounded-2xl border px-5 py-4 transition duration-300 ease-out hover:-translate-y-0.5 active:scale-[0.98] ${dark ? 'border-white/15 hover:border-white/30' : 'border-line bg-surface hover:border-line-2'}`}
      >
        <span className="flex items-center gap-3.5">
          <span className={`grid size-10 place-items-center rounded-xl ${dark ? 'bg-white text-black' : 'bg-ink text-canvas'}`}>
            <Mail className="size-5" aria-hidden />
          </span>
          <span className="text-left">
            <span className={`block text-sm font-semibold ${dark ? 'text-white' : 'text-ink'}`}>Email our specialists</span>
            <span className={`block font-mono text-xs ${dark ? 'text-white/60' : 'text-ink-3'}`}>{SALES_EMAIL}</span>
          </span>
        </span>
        <ArrowUpRight className={`size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${dark ? 'text-white/70' : 'text-ink-3'}`} aria-hidden />
      </a>
    </div>
  );
}
