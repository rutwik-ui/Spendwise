import type { ComponentType } from 'react';

type TileIcon = ComponentType<{ className?: string }>;

type Props = {
  icon: TileIcon;
  label: string;
  tone: string; // solid background colour, no gradients
  className?: string;
  delay?: number; // seconds
  size?: 'sm' | 'md' | 'lg';
};

const SIZE = { sm: 'size-12 rounded-[14px]', md: 'size-16 rounded-[18px]', lg: 'size-20 rounded-[22px]' };

/**
 * Decorative solid-colour app tile. Motion is pure CSS (fade-in and float), so it
 * shows on first paint and before JavaScript loads. Disabled under reduced motion.
 */
export function FloatTile({ icon: Icon, label, tone, className = '', delay = 0, size = 'md' }: Props) {
  return (
    <div
      aria-hidden
      className={`absolute hidden animate-tile-in lg:block ${className}`}
      style={{ animationDelay: `${delay}s` }}
    >
      <div
        className={`animate-tile-float grid place-items-center text-white shadow-[0_18px_40px_-16px_rgba(15,18,51,0.35)] ring-1 ring-black/5 ${SIZE[size]}`}
        style={{ backgroundColor: tone, animationDelay: `${delay}s` }}
      >
        <Icon className="size-[45%]" />
      </div>
      <span className="mt-2 block text-center font-mono text-[10px] uppercase tracking-[0.14em] text-ink-3">{label}</span>
    </div>
  );
}
