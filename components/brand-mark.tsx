import { BRAND } from '@/lib/brand-logos';

type Brand = { hex: string; title: string; path: string };

function Mark({ brand, className }: { brand: Brand; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path d={brand.path} fill="currentColor" />
    </svg>
  );
}

export const GoogleAnalyticsMark = (p: { className?: string }) => <Mark brand={BRAND.ga} {...p} />;
export const GoogleAdsMark = (p: { className?: string }) => <Mark brand={BRAND.gads} {...p} />;
export const MetaMark = (p: { className?: string }) => <Mark brand={BRAND.meta} {...p} />;
export const InstagramMark = (p: { className?: string }) => <Mark brand={BRAND.ig} {...p} />;
