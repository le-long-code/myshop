'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Check, Lock, ShoppingBag } from 'lucide-react';
import { useApp } from '@/components/providers/AppProviders';
import {
  formatCurrency,
  formatFileSize,
  getProductUnitPriceCents,
} from '@/lib/domain/pricing';
import type { LicenseType, Product } from '@/lib/domain/types';
import { ProductArtwork } from '@/components/ui/ProductArtwork';
import { ProductCard } from '@/components/storefront/ProductCard';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';

export function ProductDetailView({
  product,
  relatedProducts,
}: {
  product: Product;
  relatedProducts: Product[];
}) {
  const { locale, dict, addToCart } = useApp();
  const [license, setLicense] = useState<LicenseType>('personal');
  const copy = product.i18n[locale];
  const categoryLabel = dict.catalog.categories[product.category];
  const activePrice = getProductUnitPriceCents(product, license);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/#shop"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{dict.pdp.backToShop}</span>
        </Link>
        <LanguageSwitcher compact />
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div className="lg:sticky lg:top-24 space-y-6">
            <div className="overflow-hidden rounded-3xl border border-slate-900/10 bg-white shadow-sm">
              <div className="aspect-[4/3] w-full">
                <ProductArtwork
                  product={product}
                  locale={locale}
                  priority
                  className="h-full w-full"
                />
              </div>
            </div>

            <div className="rounded-2xl border border-slate-900/10 bg-white p-6">
              <h2 className="font-display text-lg font-semibold text-slate-900">
                {dict.pdp.whatsIncluded}
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                {copy.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-900/10 bg-white p-6">
              <p className="text-xs font-semibold text-slate-500">{dict.pdp.previewLabel}</p>
              <div
                aria-hidden="true"
                className="mt-3 h-10 w-full rounded-xl"
                style={{
                  backgroundImage: `linear-gradient(90deg, ${product.artwork.gradientFrom}, ${product.artwork.gradientVia}, ${product.artwork.gradientTo})`,
                }}
              />
              <dl className="mt-5 grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
                <div>
                  <dt className="text-xs text-slate-500">{dict.pdp.formatLabel}</dt>
                  <dd className="mt-1 font-mono text-xs font-medium text-slate-900">
                    {product.formats.join(', ')}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">{dict.pdp.sizeLabel}</dt>
                  <dd className="mt-1 font-mono text-xs font-medium tabular-nums text-slate-900">
                    {formatFileSize(product.fileSizeMb, locale)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">{dict.pdp.itemsLabel}</dt>
                  <dd className="mt-1 font-mono text-xs font-medium tabular-nums text-slate-900">
                    {product.itemCount}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">{dict.pdp.releaseLabel}</dt>
                  <dd className="mt-1 font-mono text-xs font-medium tabular-nums text-slate-900">
                    {product.releaseDate}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24 rounded-3xl border border-slate-900/10 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-xs font-medium text-slate-500">
              {categoryLabel}
              <span aria-hidden="true"> · </span>
              {copy.inclusiveEventTag}
            </p>

            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900">
              {copy.title}
            </h1>

            <p className="mt-2 text-sm font-medium text-slate-600">{copy.tagline}</p>

            <p className="mt-4 text-sm leading-relaxed text-slate-600">{copy.description}</p>

            <div className="mt-6 flex items-baseline justify-between border-y border-slate-900/10 py-4">
              <span className="text-sm font-medium text-slate-600">{dict.pdp.licenseLabel}</span>
              <span className="font-mono text-3xl font-bold tabular-nums text-slate-900">
                {formatCurrency(activePrice, locale)}
              </span>
            </div>

            <fieldset className="mt-6">
              <legend className="text-sm font-semibold text-slate-900">
                {dict.pdp.licenseHeading}
              </legend>
              <div className="mt-3 space-y-3">
                {(['personal', 'commercial'] as const).map((tier) => {
                  const selected = license === tier;
                  const tierPrice = getProductUnitPriceCents(product, tier);
                  const tierTitle =
                    tier === 'commercial' ? dict.pdp.commercialLabel : dict.pdp.personalLabel;
                  const tierDesc =
                    tier === 'commercial' ? dict.pdp.commercialDesc : dict.pdp.personalDesc;

                  return (
                    <label
                      key={tier}
                      className={`flex cursor-pointer items-start justify-between gap-3 rounded-xl border p-4 transition-colors ${
                        selected
                          ? 'border-violet-600 bg-violet-50/50'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <span className="flex items-start gap-3">
                        <input
                          type="radio"
                          name="license-tier"
                          value={tier}
                          checked={selected}
                          onChange={() => setLicense(tier)}
                          className="mt-1 h-4 w-4 accent-violet-700"
                        />
                        <span>
                          <span className="block text-sm font-semibold text-slate-900">
                            {tierTitle}
                          </span>
                          <span className="mt-0.5 block text-xs leading-relaxed text-slate-600">
                            {tierDesc}
                          </span>
                        </span>
                      </span>
                      <span className="shrink-0 font-mono text-sm font-semibold tabular-nums text-slate-900">
                        {formatCurrency(tierPrice, locale)}
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <button
              type="button"
              onClick={() => addToCart(product.id, license)}
              className="gradient-brand mt-6 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white shadow-md transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2"
            >
              <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {dict.pdp.addToBag} — {formatCurrency(activePrice, locale)}
              </span>
            </button>

            <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-slate-500">
              <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{dict.pdp.instantDeliveryNote}</span>
            </p>

            <div className="mt-6 rounded-xl bg-[#f2f0f7] p-4">
              <p className="text-xs font-semibold text-slate-900">{dict.pdp.bundleCalloutTitle}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {dict.pdp.bundleCalloutBody}
              </p>
            </div>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 ? (
        <section className="mt-20 border-t border-slate-900/10 pt-14">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
            {dict.pdp.relatedHeading}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
