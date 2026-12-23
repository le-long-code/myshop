import { Suspense } from 'react';
import { DocsHubView } from '@/components/docs/DocsHubView';

export default function DocsPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-5xl px-4 py-20 text-sm text-slate-500">Loading docs…</div>}>
      <DocsHubView />
    </Suspense>
  );
}
