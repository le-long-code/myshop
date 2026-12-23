'use client';

import Link from 'next/link';
import { Plus } from 'lucide-react';
import { useApp } from '@/components/providers/AppProviders';
import { formatCurrency, formatFileSize } from '@/lib/domain/pricing';
import type { Product } from '@/lib/domain/types';
import { ProductArtwork } from '@/components/ui/ProductArtwork';

export function ProductCard({ product }: { product: Product }) {
  const { locale, dict, addToCart } = useApp();
  const copy = product.i18n[locale];

  const categoryLabel = dict.catalog.categories[product.category];

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-900/10 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-900/5">
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-[4/3] w-full overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-violet-600"
      >
        <ProductArtwork product={product} locale={locale} className="h-full w-full" />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-medium text-slate-500">
          {categoryLabel}
          <span aria-hidden="true"> · </span>
          {copy.inclusiveEventTag}
        </p>

        <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug tracking-tight text-slate-900">
          <Link
            href={`/products/${product.slug}`}
            className="transition-colors hover:text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 rounded-sm"
          >
            {copy.title}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
          {copy.shortDescription}
        </p>

        <p className="mb-5 mt-3 font-mono text-xs text-slate-500">
          {product.itemCount} {dict.catalog.filesLabel} · {formatFileSize(product.fileSizeMb, locale)} ·{' '}
          {product.formats[0]}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-900/10 pt-4">
          <div className="flex items-baseline gap-1.5">
            <span className="text-xs text-slate-500">{dict.catalog.fromPrice}</span>
            <span className="font-mono text-base font-semibold tabular-nums text-slate-900">
              {formatCurrency(product.pricePersonalCents, locale)}
            </span>
          </div>

          <button
            type="button"
            onClick={() => addToCart(product.id, 'personal')}
            aria-label={`${dict.catalog.quickAdd} ${copy.title}`}
            className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl border border-slate-200 bg-[#faf9fc] px-3.5 py-2 text-xs font-semibold text-slate-900 transition-colors hover:border-slate-900 hover:bg-slate-900 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
          >
            <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{dict.catalog.quickAdd}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
