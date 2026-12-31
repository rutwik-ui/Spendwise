import type { Metadata } from 'next';
import './globals.css';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';

export const metadata: Metadata = {
  title: 'Spendwise: score your ad account in two minutes',
  description:
    'Enter 30 days of ad numbers. Get a 300 to 900 health score, a budget split check, a Meta or Google recommendation and three ranked fixes.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark">
      <head>
        {/* Set the saved theme before paint so the page never flashes the wrong colours */}
        <script
          dangerouslySetInnerHTML={{
            __html: "try{var t=localStorage.getItem('ahc-theme');document.documentElement.dataset.theme=(t==='light'?'light':'dark')}catch(e){}",
          }}
        />
      </head>
      <body className="min-h-screen antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
