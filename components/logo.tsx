/**
 * Spendwise mark. Two files, one per theme: the black mark on light, the white mark on dark.
 * The theme switch is handled in globals.css via data-theme, so no JavaScript is needed.
 */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`relative inline-flex h-11 shrink-0 items-center ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/logo-dark.png" alt="" width={512} height={512} className="logo-dark h-full w-auto" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/logo-light.png" alt="" width={512} height={512} className="logo-light h-full w-auto" />
    </span>
  );
}
