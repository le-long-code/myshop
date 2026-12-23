'use client';

import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';
import { useApp } from '@/components/providers/AppProviders';

export function SiteHeader() {
  const { dict, pricing, setIsCartOpen } = useApp();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-900/10 bg-[#faf9fc]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="font-display text-lg font-bold tracking-tight whitespace-nowrap shrink-0 text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2 rounded-md"
        >
          {dict.brand}
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          <Link
            href="/#shop"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 rounded-sm"
          >
            {dict.nav.shop}
          </Link>
          <Link
            href="/#story"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 rounded-sm"
          >
            {dict.nav.collections}
          </Link>
          <Link
            href="/library"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 rounded-sm"
          >
            {dict.nav.library}
          </Link>
          <Link
            href="/docs"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 rounded-sm"
          >
            {dict.nav.docs}
          </Link>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label={`${dict.nav.bag} (${pricing.itemCount})`}
            className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-transform duration-150 hover:-translate-y-0.5 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{dict.nav.bag}</span>
            <span className="font-mono tabular-nums text-xs text-white/85">
              ({pricing.itemCount})
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
