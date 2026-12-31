'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { goTo } from '@/lib/scroll';

type Item = { label: string; hint: string; href: string; keys: string };

const ITEMS: Item[] = [
  { label: 'How it works', hint: 'Three steps from raw numbers to a fix', href: '/#method', keys: 'method steps timeline input output action' },
  { label: 'Platform views', hint: 'Google Analytics, Google Ads, Meta, Instagram', href: '/#platforms', keys: 'platforms charts google meta instagram analytics' },
  { label: 'Calculator', hint: 'Break-even ROAS and profit after ads', href: '/#calculator', keys: 'calculator roas margin break even spend profit' },
  { label: 'Report', hint: 'Score, pillars, fixes and budget split', href: '/#report', keys: 'report score pillars fixes budget channel' },
  { label: 'Check categories', hint: 'D2C, B2B or other', href: '/#categories', keys: 'category d2c b2b other brand start' },
  { label: 'FAQ', hint: 'Short answers to common questions', href: '/#faq', keys: 'faq questions accuracy data free login' },
  { label: 'Run the free check', hint: 'About two minutes, no login', href: '/check/', keys: 'check start form submit score' },
  { label: 'Privacy and data', hint: 'Consent, storage and retention', href: '/privacy/', keys: 'privacy data consent retention storage' },
];

export function SearchPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const t = query.trim().toLowerCase();
    if (!t) return ITEMS;
    return ITEMS.filter((i) => `${i.label} ${i.hint} ${i.keys}`.toLowerCase().includes(t));
  }, [query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActive(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  if (!open) return null;

  function choose(item: Item) {
    if (!goTo(item.href)) window.location.href = item.href;
    onClose();
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === 'Enter' && results[active]) {
      e.preventDefault();
      choose(results[active]);
    } else if (e.key === 'Escape') {
      onClose();
    }
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center px-4 pt-[12vh]" role="presentation">
      <button type="button" aria-label="Close search" onClick={onClose} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div role="dialog" aria-modal="true" aria-label="Search the site" className="surface-3d relative w-full max-w-[560px] overflow-hidden rounded-2xl border border-line shadow-[0_40px_90px_-30px_rgba(0,0,0,0.8)]">
        <div className="flex items-center gap-3 border-b border-line px-5 py-4">
          <Search className="size-4 shrink-0 text-ink-3" aria-hidden />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Search sections and pages"
            aria-label="Search sections and pages"
            aria-controls="search-results"
            aria-activedescendant={results[active] ? `search-opt-${active}` : undefined}
            className="min-w-0 flex-1 bg-transparent text-[15px] text-ink placeholder:text-ink-3 focus:outline-none"
          />
          <button type="button" onClick={onClose} aria-label="Close" className="grid size-8 place-items-center rounded-full border border-line text-ink-3 transition-colors hover:text-ink">
            <X className="size-4" aria-hidden />
          </button>
        </div>
        <ul id="search-results" role="listbox" className="max-h-[360px] overflow-y-auto p-2">
          {results.length === 0 && <li className="px-4 py-6 text-center text-sm text-ink-3">No match. Try “report”, “calculator” or “privacy”.</li>}
          {results.map((item, i) => (
            <li key={item.href} id={`search-opt-${i}`} role="option" aria-selected={i === active}>
              <button
                type="button"
                onMouseEnter={() => setActive(i)}
                onClick={() => choose(item)}
                className={`flex w-full items-center justify-between gap-4 rounded-xl px-4 py-3 text-left transition-colors ${i === active ? 'pill-3d' : 'text-ink hover:bg-surface-2'}`}
              >
                <span>
                  <span className="block text-sm font-semibold">{item.label}</span>
                  <span className={`block text-xs ${i === active ? 'text-white/70' : 'text-ink-3'}`}>{item.hint}</span>
                </span>
                <ArrowRight className={`size-4 shrink-0 ${i === active ? 'text-white' : 'text-ink-3'}`} aria-hidden />
              </button>
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between border-t border-line px-5 py-3 font-mono text-[11px] text-ink-3">
          <span>↑ ↓ to move · Enter to open</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}
