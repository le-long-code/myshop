'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useApp } from '@/components/providers/AppProviders';

export function CheckoutCancelView() {
  const { dict } = useApp();
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900">
        {dict.checkout.cancelTitle}
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-slate-600">{dict.checkout.cancelBody}</p>
      <Link
        href="/#shop"
        className="mt-8 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>{dict.checkout.returnToShop}</span>
      </Link>
    </div>
  );
}
