'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowRight,
  Lock,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { useApp } from '@/components/providers/AppProviders';
import { BUNDLE_MIN_ITEMS, formatCurrency, isValidEmail } from '@/lib/domain/pricing';
import { ProductArtwork } from '@/components/ui/ProductArtwork';

export function CartDrawer() {
  const {
    locale,
    dict,
    pricing,
    isCartOpen,
    setIsCartOpen,
    updateCartQuantity,
    removeFromCart,
  } = useApp();

  const [buyerEmail, setBuyerEmail] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [checkoutError, setCheckoutError] = useState<{
    title: string;
    body: string;
    isSetupNotice?: boolean;
  } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isCartOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsCartOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCartOpen, setIsCartOpen]);

  const remainingForBundle = Math.max(0, BUNDLE_MIN_ITEMS - pricing.itemCount);

  async function handleCheckout(event: React.FormEvent) {
    event.preventDefault();
    setCheckoutError(null);

    if (pricing.lines.length === 0) return;

    if (!isValidEmail(buyerEmail)) {
      setEmailError(dict.cart.emailError);
      return;
    }

    setEmailError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          buyerEmail: buyerEmail.trim(),
          locale,
          items: pricing.lines.map((line) => ({
            productId: line.product.id,
            license: line.license,
            quantity: line.quantity,
          })),
        }),
      });

      const data = (await response.json()) as {
        url?: string;
        code?: string;
        error?: string;
      };

      if (!response.ok) {
        if (data.code === 'STRIPE_NOT_CONFIGURED') {
          setCheckoutError({
            title: dict.cart.setupBannerTitle,
            body: dict.cart.setupBannerBody,
            isSetupNotice: true,
          });
        } else {
          setCheckoutError({
            title: dict.checkout.errorTitle,
            body: data.error || dict.cart.emailError,
          });
        }
        return;
      }

      if (data.url && /^https?:\/\//i.test(data.url)) {
        window.location.href = data.url;
      } else {
        setCheckoutError({
          title: dict.cart.setupBannerTitle,
          body: dict.cart.setupBannerBody,
          isSetupNotice: true,
        });
      }
    } catch {
      setCheckoutError({
        title: dict.checkout.errorTitle,
        body: dict.cart.setupBannerBody,
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AnimatePresence>
      {isCartOpen ? (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-drawer-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-900/10 px-6 py-4">
              <div className="flex items-center gap-2.5">
                <h2
                  id="cart-drawer-title"
                  className="font-display text-xl font-bold tracking-tight text-slate-900"
                >
                  {dict.cart.title}
                </h2>
                <span className="font-mono text-xs tabular-nums text-slate-500">
                  {pricing.itemCount}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label={dict.cart.close}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {pricing.lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f2f0f7] text-violet-700">
                  <ShoppingBag className="h-7 w-7" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-slate-900">
                  {dict.cart.emptyTitle}
                </h3>
                <p className="mt-2 max-w-xs text-sm text-slate-600">{dict.cart.emptyBody}</p>
                <Link
                  href="/#shop"
                  onClick={() => setIsCartOpen(false)}
                  className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
                >
                  <span>{dict.cart.continueShopping}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            ) : (
              <>
                <div className="border-b border-slate-900/10 bg-[#f2f0f7] px-6 py-3 text-xs font-medium text-slate-700">
                  {remainingForBundle > 0
                    ? dict.cart.bundleUpsell(remainingForBundle)
                    : dict.cart.bundleUnlocked}
                </div>

                <ul className="flex-1 divide-y divide-slate-900/10 overflow-y-auto px-6">
                  {pricing.lines.map((line) => {
                    const copy = line.product.i18n[locale];
                    const licenseLabel =
                      line.license === 'commercial'
                        ? dict.pdp.commercialLabel
                        : dict.pdp.personalLabel;

                    return (
                      <li
                        key={`${line.product.id}-${line.license}`}
                        className="flex gap-4 py-5"
                      >
                        <div className="h-20 w-24 shrink-0 overflow-hidden rounded-xl border border-slate-200/70">
                          <ProductArtwork
                            product={line.product}
                            locale={locale}
                            compact
                            className="h-full w-full"
                          />
                        </div>

                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <Link
                                href={`/products/${line.product.slug}`}
                                onClick={() => setIsCartOpen(false)}
                                className="block truncate font-display text-sm font-semibold text-slate-900 hover:text-violet-700"
                              >
                                {copy.title}
                              </Link>
                              <p className="mt-0.5 text-xs text-slate-500">
                                {licenseLabel} · {line.product.formats[0]}
                              </p>
                            </div>
                            <span className="shrink-0 font-mono text-sm font-semibold tabular-nums text-slate-900">
                              {formatCurrency(line.lineTotalCents, locale)}
                            </span>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white">
                              <button
                                type="button"
                                onClick={() =>
                                  updateCartQuantity(
                                    line.product.id,
                                    line.license,
                                    line.quantity - 1
                                  )
                                }
                                aria-label={`${dict.cart.decrease} ${copy.title}`}
                                className="inline-flex h-8 w-8 items-center justify-center text-slate-600 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
                              >
                                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                              <span className="w-7 text-center font-mono text-xs font-medium tabular-nums text-slate-900">
                                {line.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateCartQuantity(
                                    line.product.id,
                                    line.license,
                                    line.quantity + 1
                                  )
                                }
                                aria-label={`${dict.cart.increase} ${copy.title}`}
                                className="inline-flex h-8 w-8 items-center justify-center text-slate-600 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
                              >
                                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => removeFromCart(line.product.id, line.license)}
                              aria-label={`${dict.cart.remove} ${copy.title}`}
                              className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-slate-500 transition-colors hover:bg-rose-50 hover:text-rose-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-600"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{dict.cart.remove}</span>
                            </button>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                <form
                  onSubmit={handleCheckout}
                  noValidate
                  className="border-t border-slate-900/10 bg-[#faf9fc] px-6 py-5"
                >
                  <div className="space-y-1.5 text-sm">
                    <div className="flex items-center justify-between text-slate-600">
                      <span>{dict.cart.subtotal}</span>
                      <span className="font-mono tabular-nums">
                        {formatCurrency(pricing.subtotalCents, locale)}
                      </span>
                    </div>
                    {pricing.bundleDiscountCents > 0 ? (
                      <div className="flex items-center justify-between font-medium text-teal-700">
                        <span>{dict.cart.bundleDiscount}</span>
                        <span className="font-mono tabular-nums">
                          −{formatCurrency(pricing.bundleDiscountCents, locale)}
                        </span>
                      </div>
                    ) : null}
                    <div className="flex items-center justify-between border-t border-slate-900/10 pt-2 text-base font-bold text-slate-900">
                      <span>{dict.cart.total}</span>
                      <span className="font-mono tabular-nums">
                        {formatCurrency(pricing.totalCents, locale)}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4">
                    <label
                      htmlFor="checkout-email"
                      className="block text-xs font-semibold text-slate-800"
                    >
                      {dict.cart.emailLabel}
                    </label>
                    <input
                      id="checkout-email"
                      type="email"
                      autoComplete="email"
                      required
                      value={buyerEmail}
                      onChange={(e) => {
                        setBuyerEmail(e.target.value);
                        if (emailError) setEmailError(null);
                      }}
                      placeholder={dict.cart.emailPlaceholder}
                      aria-invalid={Boolean(emailError)}
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-600 focus:outline-none focus:ring-2 focus:ring-violet-600/25"
                    />
                    {emailError ? (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-rose-700">
                        {emailError}
                      </p>
                    ) : null}
                  </div>

                  {checkoutError ? (
                    <div
                      role="alert"
                      className="mt-3 flex gap-2.5 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-950"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                      <div>
                        <p className="font-semibold">{checkoutError.title}</p>
                        <p className="mt-0.5 leading-relaxed text-amber-900">
                          {checkoutError.body}
                        </p>
                      </div>
                    </div>
                  ) : null}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="gradient-brand mt-4 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-md transition-opacity hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2"
                  >
                    <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      {isSubmitting ? dict.cart.checkingOut : dict.cart.checkoutButton}
                    </span>
                  </button>

                  <p className="mt-3 text-center text-[11px] leading-snug text-slate-500">
                    {dict.cart.secureNote}
                  </p>
                </form>
              </>
            )}
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
