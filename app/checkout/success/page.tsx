import { Suspense } from 'react';
import { CheckoutSuccessView } from '@/components/checkout/CheckoutSuccessView';

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-3xl px-4 py-20 text-center text-sm text-slate-500">Loading receipt…</div>}>
      <CheckoutSuccessView />
    </Suspense>
  );
}
