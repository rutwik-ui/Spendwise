'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Search, Moon, Sun, ArrowRight, Menu, X } from 'lucide-react';
import { Logo } from './logo';
import { SearchPalette } from './search-palette';
import { goTo } from '@/lib/scroll';

const NAV = [
  { href: '/#method', label: 'Method' },
  { href: '/#calculator', label: 'Calculator' },
  { href: '/#report', label: 'Report' },
  { href: '/#faq', label: 'FAQ' },
  { href: '/privacy/', label: 'Privacy' },
];

type Theme = 'light' | 'dark';

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>('light');
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    setTheme((document.documentElement.dataset.theme as Theme) || 'light');
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((o) => !o);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open || searchOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open, searchOpen]);

  function toggleTheme() {
    const next: Theme = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('ahc-theme', next);
    } catch {
      /* storage blocked: theme applies for this page only */
    }
  }

  return (
    <>
    <header
      className={`sticky top-0 z-40 w-full border-b transition-colors duration-300 ${
        scrolled || open ? 'border-line bg-canvas/95 backdrop-blur' : 'border-transparent bg-canvas'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center gap-4 px-5 md:gap-6 md:px-10">
        <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="Spendwise home">
          <Logo />
          <span className="whitespace-nowrap text-[15px] font-semibold tracking-tight">Spendwise</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-0.5 xl:flex">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} onClick={(e) => { if (goTo(item.href)) e.preventDefault(); }} className="rounded-full px-3.5 py-2 text-sm text-ink-2 transition-colors hover:bg-surface hover:text-ink">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mx-auto hidden w-full max-w-[380px] lg:block">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search sections and pages"
            className="flex h-10 w-full items-center gap-2.5 rounded-full border border-line surface-3d px-4 text-left text-sm text-ink-3 transition-colors hover:border-line-2 hover:text-ink-2"
          >
            <Search className="size-4 shrink-0" aria-hidden />
            <span className="truncate">Search metrics, platforms, fixes</span>
            <kbd className="ml-auto rounded-md border border-line px-1.5 py-0.5 font-mono text-[11px] text-ink-3">⌘K</kbd>
          </button>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search"
            className="grid size-10 place-items-center rounded-full border border-line surface-3d text-ink-2 transition-colors hover:text-ink lg:hidden"
          >
            <Search className="size-4" aria-hidden />
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
            className="grid size-10 place-items-center rounded-full border border-line bg-surface text-ink-2 transition-colors hover:text-ink"
          >
            {theme === 'light' ? <Moon className="size-4" aria-hidden /> : <Sun className="size-4" aria-hidden />}
          </button>
          <Link
            href="/check/"
            className="group hidden h-10 shrink-0 items-center gap-2 whitespace-nowrap btn-3d rounded-full px-5 text-sm font-medium transition-transform active:scale-[0.98] sm:inline-flex"
          >
            Start free check
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid size-10 place-items-center rounded-full border border-line bg-surface text-ink-2 xl:hidden"
          >
            {open ? <X className="size-4" aria-hidden /> : <Menu className="size-4" aria-hidden />}
          </button>
        </div>
      </div>

    </header>
      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-16 z-50 overflow-y-auto border-t border-line bg-canvas px-5 py-6 xl:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} onClick={(e) => { if (goTo(item.href)) e.preventDefault(); setOpen(false); }} className="rounded-xl px-4 py-3.5 text-base text-ink hover:bg-surface">
                {item.label}
              </Link>
            ))}
          </nav>
          <Link href="/check/" onClick={() => setOpen(false)} className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 btn-3d rounded-full text-[15px] font-medium">
            Start free check <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      )}
      <SearchPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
