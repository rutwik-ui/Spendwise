import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

/** One heading pattern for every section: left-aligned title, optional right-aligned link. */
export function SectionHead({ eyebrow, title, copy, link }: { eyebrow?: string; title: string; copy?: string; link?: { href: string; label: string } }) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-3xl">
        {eyebrow && <p className="inline-flex font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-grad">{eyebrow}</p>}
        <h2 className="mt-3 text-[34px] font-semibold leading-[1.1] tracking-[-0.03em] text-ink md:text-[46px] xl:whitespace-nowrap">{title}</h2>
        {copy && <p className="mt-4 text-base leading-relaxed text-ink-3 md:text-[17px]">{copy}</p>}
      </div>
      {link && (
        <Link href={link.href} className="group inline-flex shrink-0 items-center gap-2 text-sm font-medium text-ink">
          {link.label}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </Link>
      )}
    </div>
  );
}
