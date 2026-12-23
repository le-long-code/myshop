'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { CheckCircle2, Download, Loader2, Mail, AlertTriangle } from 'lucide-react';
import { useApp } from '@/components/providers/AppProviders';
import { useFirebase } from '@/components/providers/FirebaseProvider';
import { db } from '@/lib/firebase/client';
import { handleFirestoreError, OperationType } from '@/lib/firebase/firestoreErrors';
import { formatFileSize } from '@/lib/domain/pricing';
import type { LicenseType, Locale } from '@/lib/domain/types';

interface VerifiedDownload {
  productId: string;
  slug: string;
  title: string;
  license: LicenseType;
  quantity: number;
  unitPriceCents: number;
  formats: string[];
  fileSizeMb: number;
  downloadUrl: string;
}

interface SessionReceipt {
  orderId: string;
  buyerEmail: string;
  locale: Locale;
  totalCents: number;
  totalFormatted: string;
  expiresAt: string;
  downloads: VerifiedDownload[];
}

export function CheckoutSuccessView() {
  const { locale, dict, clearCart, notify } = useApp();
  const { user, signIn } = useFirebase();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');

  const [loading, setLoading] = useState(Boolean(sessionId));
  const [receipt, setReceipt] = useState<SessionReceipt | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!sessionId) return;
    let active = true;

    fetch(`/api/checkout/session?session_id=${encodeURIComponent(sessionId)}`)
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || dict.checkout.errorTitle);
        return data as SessionReceipt;
      })
      .then((data) => {
        if (!active) return;
        setReceipt(data);
        clearCart();
      })
      .catch((err) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : dict.checkout.errorTitle);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [sessionId, clearCart, dict.checkout.errorTitle]);

  async function handleSaveToLibrary() {
    if (!receipt) return;
    if (!user) {
      await signIn();
      return;
    }
    if (!user.emailVerified) return;

    setSaving(true);
    const orderPath = `orders/${receipt.orderId}`;
    try {
      await setDoc(doc(db, 'orders', receipt.orderId), {
        ownerId: user.uid,
        stripeSessionId: receipt.orderId,
        buyerEmail: receipt.buyerEmail,
        locale: receipt.locale,
        totalCents: receipt.totalCents,
        currency: 'USD',
        status: 'paid',
        downloadLimit: 10,
        expiresAt: receipt.expiresAt,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      for (let i = 0; i < receipt.downloads.length; i += 1) {
        const item = receipt.downloads[i];
        await setDoc(doc(db, 'orders', receipt.orderId, 'items', `item_${i}`), {
          ownerId: user.uid,
          orderId: receipt.orderId,
          productId: item.productId,
          license: item.license,
          quantity: item.quantity,
          unitPriceCents: item.unitPriceCents,
          createdAt: serverTimestamp(),
        });
      }

      setSaved(true);
      notify(locale === 'fr' ? 'Commande enregistrée dans Ma Bibliothèque.' : 'Order saved to My Library.');
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, orderPath);
    } finally {
      setSaving(false);
    }
  }

  if (!sessionId) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
          <AlertTriangle className="h-7 w-7" aria-hidden="true" />
        </div>
        <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-slate-900">
          {dict.checkout.missingSessionTitle}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          {dict.checkout.missingSessionBody}
        </p>
        <Link
          href="/#shop"
          className="mt-8 inline-flex min-h-[44px] items-center rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
        >
          {dict.checkout.backToShop}
        </Link>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6">
        <Loader2 className="h-8 w-8 animate-spin text-violet-700" aria-hidden="true" />
        <p className="mt-4 text-sm font-medium text-slate-600">{dict.checkout.loadingReceipt}</p>
      </div>
    );
  }

  if (error || !receipt) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-100 text-rose-700">
          <AlertTriangle className="h-7 w-7" aria-hidden="true" />
        </div>
        <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-slate-900">
          {dict.checkout.errorTitle}
        </h1>
        <p className="mt-3 text-sm text-slate-600">{error || dict.checkout.missingSessionBody}</p>
        <Link
          href="/#shop"
          className="mt-8 inline-flex min-h-[44px] items-center rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
        >
          {dict.checkout.backToShop}
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:py-20">
      <div className="rounded-3xl border border-slate-900/10 bg-white p-6 shadow-sm sm:p-10">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>

        <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-slate-900">
          {dict.checkout.successTitle}
        </h1>
        <p className="mt-2 text-sm text-slate-600 sm:text-base">
          {dict.checkout.successSubtitle}
        </p>

        <dl className="mt-6 grid grid-cols-1 gap-4 rounded-2xl bg-[#f2f0f7] p-5 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-xs text-slate-500">{dict.checkout.orderReference}</dt>
            <dd className="mt-1 truncate font-mono text-xs font-semibold text-slate-900">
              {receipt.orderId}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">{dict.checkout.sentTo}</dt>
            <dd className="mt-1 truncate text-xs font-semibold text-slate-900">
              {receipt.buyerEmail}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">{dict.cart.total}</dt>
            <dd className="mt-1 font-mono text-sm font-bold tabular-nums text-slate-900">
              {receipt.totalFormatted}
            </dd>
          </div>
        </dl>

        <div className="mt-8 space-y-3">
          {receipt.downloads.map((item) => (
            <div
              key={`${item.productId}-${item.license}`}
              className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 p-4 sm:flex-row sm:items-center"
            >
              <div>
                <h2 className="font-display text-base font-semibold text-slate-900">
                  {item.title}
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  {item.license === 'commercial'
                    ? dict.pdp.commercialLabel
                    : dict.pdp.personalLabel}{' '}
                  · {item.formats.join(', ')} · {formatFileSize(item.fileSizeMb, locale)}
                </p>
              </div>
              <a
                href={item.downloadUrl}
                className="gradient-brand inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap shrink-0 rounded-xl px-4 py-2 text-xs font-semibold text-white shadow-sm hover:opacity-95"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{dict.checkout.downloadButton}</span>
              </a>
            </div>
          ))}
        </div>

        <p className="mt-6 flex items-center gap-2 text-xs text-slate-500">
          <Mail className="h-4 w-4 shrink-0 text-violet-700" aria-hidden="true" />
          <span>
            {dict.checkout.emailDispatchNote} · {dict.checkout.expiresIn}
          </span>
        </p>

        <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-900/10 pt-6">
          {saved ? (
            <Link
              href="/library"
              className="inline-flex min-h-[44px] items-center rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"
            >
              {locale === 'fr' ? 'Voir Ma Bibliothèque' : 'Open My Library'}
            </Link>
          ) : (
            <button
              type="button"
              onClick={handleSaveToLibrary}
              disabled={saving}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60"
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
              <span>
                {user
                  ? locale === 'fr'
                    ? 'Enregistrer dans Ma Bibliothèque'
                    : 'Save Order to My Library'
                  : dict.checkout.saveToLibrary}
              </span>
            </button>
          )}
          <Link
            href="/#shop"
            className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-50"
          >
            {dict.checkout.backToShop}
          </Link>
        </div>
      </div>
    </div>
  );
}
