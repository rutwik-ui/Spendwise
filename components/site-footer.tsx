import Link from 'next/link';
import { Logo } from './logo';
import { ContactSpecialists } from './contact-specialists';

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line bg-surface">
      <div className="mx-auto max-w-[1200px] px-5 pt-14 md:px-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Need more detail?</p>
        <h2 className="mt-3 text-[28px] font-semibold leading-tight tracking-[-0.03em] md:text-[34px]">Talk to a specialist.</h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-3">For a detailed walkthrough of your numbers, reach our team on WhatsApp or by email.</p>
        <div className="mt-7"><ContactSpecialists /></div>
      </div>
      <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:px-10">
        <div>
          <div className="flex items-center gap-2.5">
            <Logo />
            <span className="text-[15px] font-semibold tracking-tight">Spendwise</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-3">
            A free health check for paid media accounts, built for performance marketers who want the next decision to be clear.
          </p>
        </div>
        <FooterCol title="Product" links={[
          { href: '/check/', label: 'Run a check' },
          { href: '/#method', label: 'How the score works' },
          { href: '/#report', label: 'Inside the report' },
        ]} />
        <FooterCol title="Trust" links={[
          { href: '/privacy/', label: 'Privacy and data' },
          { href: '/check/#consent', label: 'Consent' },
        ]} />
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-[1200px] px-5 py-6 text-xs leading-relaxed text-ink-3 md:px-10">
          Scores are rule-based estimates, not forecasts. Check any spending decision with your own team before you act on it. © 2026 Paarami.
        </p>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h4 className="text-xs font-medium uppercase tracking-[0.14em] text-ink-3">{title}</h4>
      <ul className="mt-4 space-y-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-sm text-ink-2 transition-colors hover:text-ink">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
