/**
 * Brand logo slot. Replace the placeholder below with the client's real logo file
 * (place it at /public/logo.svg and set `src`). Kept as a single component so the
 * header, footer and favicon all update from one place.
 */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <span
      aria-label="Brand logo placeholder"
      className={`inline-flex h-9 min-w-9 items-center justify-center rounded-lg border border-dashed border-ink-3/60 px-2 font-mono text-[10px] tracking-widest text-ink-3 ${className}`}
    >
      LOGO
    </span>
  );
}
