'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { collection, getDocs, limit, query, where } from 'firebase/firestore';
import { ArrowRight, Loader2, LogOut, ShieldCheck, ShoppingBag } from 'lucide-react';
import { useApp } from '@/components/providers/AppProviders';
import { useFirebase } from '@/components/providers/FirebaseProvider';
import { db } from '@/lib/firebase/client';
import { handleFirestoreError, OperationType } from '@/lib/firebase/firestoreErrors';
import { formatCurrency } from '@/lib/domain/pricing';
import { productRepository } from '@/lib/catalog/repository';
import type { LicenseType, Locale } from '@/lib/domain/types';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';

interface SavedOrderItem {
  id: string;
  productId: string;
  license: LicenseType;
  quantity: number;
  unitPriceCents: number;
}

interface SavedOrder {
  id: string;
  stripeSessionId: string;
  buyerEmail: string;
  locale: Locale;
  totalCents: number;
  status: 'paid' | 'refunded';
  downloadLimit: number;
  expiresAt: string;
  items: SavedOrderItem[];
}

export function LibraryView() {
  const { locale, dict } = useApp();
  const { user, authReady, signingIn, authError, signIn, logOut, syncPreferredLocale } =
    useFirebase();

  const [orders, setOrders] = useState<SavedOrder[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const uid = user?.uid;

  useEffect(() => {
    if (!authReady || !uid) return;
    let active = true;

    const loadTimer = window.setTimeout(() => {
      if (!active) return;
      setLoadingOrders(true);
      setLoadError(null);

      const ordersQuery = query(
        collection(db, 'orders'),
        where('ownerId', '==', uid),
        limit(25)
      );

      getDocs(ordersQuery)
        .then(async (snap) => {
          const loaded: SavedOrder[] = [];
          for (const orderDoc of snap.docs) {
            const data = orderDoc.data();
            const itemsQuery = query(
              collection(db, 'orders', orderDoc.id, 'items'),
              where('ownerId', '==', uid),
              limit(25)
            );
            const itemsSnap = await getDocs(itemsQuery);
            const items: SavedOrderItem[] = itemsSnap.docs.map((iDoc) => {
              const idata = iDoc.data();
              return {
                id: iDoc.id,
                productId: String(idata.productId || ''),
                license: idata.license === 'commercial' ? 'commercial' : 'personal',
                quantity: Number(idata.quantity || 1),
                unitPriceCents: Number(idata.unitPriceCents || 0),
              };
            });

            loaded.push({
              id: orderDoc.id,
              stripeSessionId: String(data.stripeSessionId || orderDoc.id),
              buyerEmail: String(data.buyerEmail || ''),
              locale: data.locale === 'fr' ? 'fr' : 'en',
              totalCents: Number(data.totalCents || 0),
              status: data.status === 'refunded' ? 'refunded' : 'paid',
              downloadLimit: Number(data.downloadLimit || 5),
              expiresAt: String(data.expiresAt || ''),
              items,
            });
          }

          if (active) setOrders(loaded);
        })
        .catch((err) => {
          try {
            handleFirestoreError(err, OperationType.LIST, 'orders');
          } catch (formatted) {
            if (active) {
              setLoadError(formatted instanceof Error ? formatted.message : 'Unable to load orders.');
            }
          }
        })
        .finally(() => {
          if (active) setLoadingOrders(false);
        });
    }, 0);

    return () => {
      active = false;
      window.clearTimeout(loadTimer);
    };
  }, [authReady, uid]);

  useEffect(() => {
    if (authReady && uid) {
      syncPreferredLocale(locale).catch(() => {
        // Non-fatal background locale preference update.
      });
    }
  }, [authReady, uid, locale, syncPreferredLocale]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:py-20">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {dict.library.heading}
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {dict.library.subheading}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <LanguageSwitcher compact />
          {user ? (
            <button
              type="button"
              onClick={logOut}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{dict.library.signOut}</span>
            </button>
          ) : null}
        </div>
      </div>

      {!authReady ? (
        <div className="mt-12 flex items-center justify-center py-16">
          <Loader2 className="h-7 w-7 animate-spin text-violet-700" aria-hidden="true" />
        </div>
      ) : !user ? (
        <div className="mt-10 rounded-3xl border border-slate-900/10 bg-white p-8 shadow-sm sm:p-10">
          <h2 className="font-display text-2xl font-bold text-slate-900">
            {dict.library.signInTitle}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
            {dict.library.signInBody}
          </p>

          {authError ? (
            <p role="alert" className="mt-4 text-xs font-medium text-rose-700">
              {authError}
            </p>
          ) : null}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={signIn}
              disabled={signingIn}
              className="gradient-brand inline-flex min-h-[46px] items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:opacity-95 disabled:opacity-60"
            >
              {signingIn ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{dict.library.signInCta}</span>
            </button>
            <Link
              href="/#shop"
              className="inline-flex min-h-[46px] items-center rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-50"
            >
              {dict.library.browseCatalog}
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-900/10 bg-white px-5 py-4 text-sm">
            <div>
              <p className="font-semibold text-slate-900">{user.displayName || user.email}</p>
              <p className="text-xs text-slate-500">{user.email}</p>
            </div>
            <p className="font-mono text-xs font-medium text-slate-600">
              {dict.library.ordersCount(orders.length)}
            </p>
          </div>

          {loadError ? (
            <div
              role="alert"
              className="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-900"
            >
              {loadError}
            </div>
          ) : loadingOrders ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-6 w-6 animate-spin text-violet-700" aria-hidden="true" />
            </div>
          ) : orders.length === 0 ? (
            <div className="rounded-3xl border border-slate-900/10 bg-white px-6 py-16 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f2f0f7] text-violet-700">
                <ShoppingBag className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-xl font-semibold text-slate-900">
                {dict.library.emptyTitle}
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                {dict.library.emptyBody}
              </p>
              <Link
                href="/#shop"
                className="gradient-brand mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white hover:opacity-95"
              >
                <span>{dict.library.browseCatalog}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <article
                  key={order.id}
                  className="rounded-2xl border border-slate-900/10 bg-white p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-900/10 pb-4">
                    <div>
                      <p className="font-mono text-xs font-semibold text-slate-900">
                        {order.stripeSessionId}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {order.buyerEmail} · {order.status}
                      </p>
                    </div>
                    <p className="font-mono text-base font-bold tabular-nums text-slate-900">
                      {formatCurrency(order.totalCents, locale)}
                    </p>
                  </div>

                  <ul className="mt-4 space-y-2.5">
                    {order.items.map((item) => {
                      const product = productRepository.getById(item.productId);
                      const title = product ? product.i18n[locale].title : item.productId;
                      return (
                        <li
                          key={item.id}
                          className="flex flex-wrap items-center justify-between gap-2 text-sm"
                        >
                          <div>
                            <span className="font-medium text-slate-900">{title}</span>
                            <span className="ml-2 text-xs text-slate-500">
                              {item.license === 'commercial'
                                ? dict.pdp.commercialLabel
                                : dict.pdp.personalLabel}{' '}
                              × {item.quantity}
                            </span>
                          </div>
                          <Link
                            href={`/checkout/success?session_id=${encodeURIComponent(
                              order.stripeSessionId
                            )}`}
                            className="text-xs font-semibold text-violet-700 hover:underline"
                          >
                            {dict.library.downloadNow}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </article>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
