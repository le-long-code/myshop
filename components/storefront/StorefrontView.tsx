'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowRight, Search, SlidersHorizontal } from 'lucide-react';
import { useApp } from '@/components/providers/AppProviders';
import { filterAndSortProducts } from '@/lib/domain/pricing';
import type { Product, ProductCategory, SortOption } from '@/lib/domain/types';
import { ProductCard } from './ProductCard';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';

export function StorefrontView({ products }: { products: Product[] }) {
  const { locale, dict } = useApp();
  const [category, setCategory] = useState<'all' | ProductCategory>('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SortOption>('featured');
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const visibleProducts = useMemo(
    () => filterAndSortProducts(products, { locale, category, query, sort }),
    [products, locale, category, query, sort]
  );

  const categoryOptions: { id: 'all' | ProductCategory; label: string }[] = [
    { id: 'all', label: dict.catalog.categories.all },
    { id: 'video', label: dict.catalog.categories.video },
    { id: 'photo', label: dict.catalog.categories.photo },
    { id: 'audio', label: dict.catalog.categories.audio },
    { id: 'templates', label: dict.catalog.categories.templates },
  ];

  function resetFilters() {
    setCategory('all');
    setQuery('');
    setSort('featured');
  }

  return (
    <>
      <section className="gradient-soft-ambient relative border-b border-slate-900/10">
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-20 lg:pt-14">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm font-medium text-slate-600">{dict.hero.kicker}</p>
            <LanguageSwitcher />
          </div>

          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-center lg:col-span-6"
            >
              <h1
                className="font-display font-bold leading-[1.08] tracking-tight text-slate-900"
                style={{
                  fontSize: 'clamp(2.25rem, 4.2vw, 3.65rem)',
                  textWrap: 'balance',
                }}
              >
                <span className="gradient-brand-text">{dict.hero.headline}</span>
              </h1>

              <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-slate-600 sm:text-lg">
                {dict.hero.subheading}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#shop"
                  className="gradient-brand inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap shrink-0 rounded-xl px-6 py-3 text-sm font-semibold text-white shadow-md transition-transform duration-150 hover:-translate-y-0.5 hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2"
                >
                  <span>{dict.hero.primaryCta}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <Link
                  href="/docs"
                  className="inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap shrink-0 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition-colors hover:border-slate-900 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2"
                >
                  <span>{dict.hero.secondaryCta}</span>
                </Link>
              </div>

              <p className="mt-6 text-xs font-medium text-slate-500">{dict.hero.trustLine}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <div className="gradient-brand h-full rounded-[26px] p-[3px] shadow-xl shadow-violet-950/10">
                <div className="relative h-full min-h-[280px] overflow-hidden rounded-[23px] bg-slate-900 sm:min-h-[360px]">
                  {!heroImgFailed ? (
                    <Image
                      src="/images/hero-inclusive-festival.jpg"
                      alt={dict.hero.imageAlt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="object-cover"
                    />
                  ) : (
                    <div className="gradient-brand flex h-full w-full items-center justify-center p-8 text-center text-white">
                      <p className="font-display text-2xl font-bold">{dict.brand}</p>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/65 to-transparent"
                  />
                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs font-medium text-white/95">
                    <span>{dict.brand}</span>
                    <span className="font-mono">10 Kits · EN / FR</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="shop" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {dict.catalog.heading}
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              {dict.catalog.subheading}
            </p>
          </div>
          <p className="shrink-0 font-mono text-xs font-medium text-slate-500">
            {dict.catalog.resultsCount(visibleProducts.length)} · {dict.catalog.bundleNote}
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-slate-900/10 bg-white p-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label={dict.catalog.heading}
            className="flex items-center gap-1 overflow-x-auto pb-1 lg:pb-0"
          >
            {categoryOptions.map((opt) => {
              const active = category === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(opt.id)}
                  className={`min-h-[40px] whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 ${
                    active
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:bg-[#f2f0f7] hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1 sm:w-72">
              <label htmlFor="catalog-search" className="sr-only">
                {dict.catalog.searchLabel}
              </label>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="catalog-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={dict.catalog.searchPlaceholder}
                className="min-h-[40px] w-full rounded-lg border border-slate-200 bg-[#faf9fc] pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-600/20"
              />
            </div>

            <div className="relative flex items-center">
              <label htmlFor="catalog-sort" className="sr-only">
                {dict.catalog.sortLabel}
              </label>
              <SlidersHorizontal
                className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-slate-400"
                aria-hidden="true"
              />
              <select
                id="catalog-sort"
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
                className="min-h-[40px] w-full rounded-lg border border-slate-200 bg-[#faf9fc] pl-8 pr-8 text-sm font-medium text-slate-700 focus:border-violet-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-600/20 sm:w-auto"
              >
                <option value="featured">{dict.catalog.sortOptions.featured}</option>
                <option value="price-asc">{dict.catalog.sortOptions.priceAsc}</option>
                <option value="price-desc">{dict.catalog.sortOptions.priceDesc}</option>
                <option value="size-desc">{dict.catalog.sortOptions.sizeDesc}</option>
              </select>
            </div>
          </div>
        </div>

        {visibleProducts.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-slate-900/10 bg-white px-6 py-16 text-center">
            <h3 className="font-display text-xl font-semibold text-slate-900">
              {dict.catalog.emptyTitle}
            </h3>
            <p className="mt-2 text-sm text-slate-600">{dict.catalog.emptyBody}</p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex min-h-[42px] items-center rounded-xl bg-slate-900 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
            >
              {dict.catalog.resetFilters}
            </button>
          </div>
        ) : (
          <div
            data-testid="product-grid"
            className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7"
          >
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      <section
        id="story"
        className="mx-auto max-w-6xl scroll-mt-20 px-4 py-8 sm:px-6 lg:px-8"
      >
        <div className="overflow-hidden rounded-3xl border border-slate-900/10 bg-white p-8 sm:p-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-violet-700">{dict.story.kicker}</p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              {dict.story.heading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              {dict.story.body}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 border-t border-slate-900/10 pt-8 md:grid-cols-3">
            {dict.story.pillars.map((pillar) => (
              <div key={pillar.title}>
                <h3 className="font-display text-lg font-semibold text-slate-900">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{pillar.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/docs?tab=developers"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
            >
              <span>{dict.story.cta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
