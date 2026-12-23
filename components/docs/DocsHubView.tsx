'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { BookOpen, Bot, Code2, HelpCircle } from 'lucide-react';
import { useApp } from '@/components/providers/AppProviders';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';

type DocTab = 'users' | 'developers' | 'agents' | 'faq';

export function DocsHubView() {
  const { locale, dict } = useApp();
  const searchParams = useSearchParams();
  const initialParam = searchParams.get('tab');
  const initialTab: DocTab =
    initialParam === 'developers' || initialParam === 'agents' || initialParam === 'faq'
      ? initialParam
      : 'users';

  const [tab, setTab] = useState<DocTab>(initialTab);
  const isFr = locale === 'fr';

  const tabs: { id: DocTab; label: string; icon: typeof BookOpen }[] = [
    { id: 'users', label: dict.docs.tabs.users, icon: BookOpen },
    { id: 'developers', label: dict.docs.tabs.developers, icon: Code2 },
    { id: 'agents', label: dict.docs.tabs.agents, icon: Bot },
    { id: 'faq', label: dict.docs.tabs.faq, icon: HelpCircle },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:py-20">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {dict.docs.heading}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {dict.docs.subheading}
          </p>
        </div>
        <LanguageSwitcher compact />
      </div>

      <div
        role="tablist"
        aria-label={dict.docs.heading}
        className="mt-8 flex items-center gap-1 overflow-x-auto rounded-2xl border border-slate-900/10 bg-white p-1.5"
      >
        {tabs.map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={`inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap shrink-0 rounded-xl px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 ${
                active
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-[#f2f0f7] hover:text-slate-900'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 rounded-3xl border border-slate-900/10 bg-white p-6 shadow-sm sm:p-10">
        {tab === 'users' ? (
          <div className="space-y-6 text-sm leading-relaxed text-slate-700">
            <p className="text-base text-slate-800">{dict.docs.usersIntro}</p>
            <div className="grid grid-cols-1 gap-6 border-t border-slate-900/10 pt-6 md:grid-cols-2">
              <div>
                <h2 className="font-display text-lg font-semibold text-slate-900">
                  {isFr ? '1. Choisir vos kits et licences' : '1. Choose Kits & Licenses'}
                </h2>
                <p className="mt-2">
                  {isFr
                    ? 'Chaque fiche produit propose une licence Personnelle ou Événement commercial. Ajoutez 2 kits ou plus pour activer automatiquement −15 %.'
                    : 'Each kit offers Personal or Commercial Event licensing. Adding 2 or more kits unlocks an automatic 15% bundle discount.'}
                </p>
              </div>
              <div>
                <h2 className="font-display text-lg font-semibold text-slate-900">
                  {isFr ? '2. Paiement & livraison immédiate' : '2. Checkout & Instant Delivery'}
                </h2>
                <p className="mt-2">
                  {isFr
                    ? 'Stripe Checkout sécurise votre paiement. Vous accédez immédiatement au portail de téléchargement et recevez un reçu e-mail Resend avec liens signés valides 7 jours.'
                    : 'Stripe Checkout secures your payment. You unlock instant downloads on screen plus a localized Resend email with 7-day signed links.'}
                </p>
              </div>
            </div>
          </div>
        ) : null}

        {tab === 'developers' ? (
          <div className="space-y-6 text-sm leading-relaxed text-slate-700">
            <p className="text-base text-slate-800">{dict.docs.devsIntro}</p>
            <div className="grid grid-cols-1 gap-6 border-t border-slate-900/10 pt-6 md:grid-cols-2">
              <div>
                <h2 className="font-display text-lg font-semibold text-slate-900">
                  {isFr ? 'Patrons de conception' : 'Design Patterns'}
                </h2>
                <ul className="mt-2 space-y-1.5">
                  <li><strong>Repository</strong> — `lib/catalog/repository.ts`</li>
                  <li><strong>Strategy</strong> — `lib/email/emailStrategy.ts`</li>
                  <li><strong>Factory</strong> — `lib/domain/downloadToken.ts`</li>
                  <li><strong>Adapter</strong> — `lib/payments/stripeAdapter.ts`</li>
                  <li><strong>Observer</strong> — `lib/domain/cartStore.ts`</li>
                </ul>
              </div>
              <div>
                <h2 className="font-display text-lg font-semibold text-slate-900">
                  {isFr ? 'Variables d’environnement' : 'Server Environment Keys'}
                </h2>
                <ul className="mt-2 space-y-1.5 font-mono text-xs text-slate-800">
                  <li>STRIPE_SECRET_KEY</li>
                  <li>STRIPE_WEBHOOK_SECRET</li>
                  <li>RESEND_API_KEY</li>
                  <li>RESEND_FROM_EMAIL</li>
                  <li>DOWNLOAD_TOKEN_SECRET</li>
                  <li>APP_URL / NEXT_PUBLIC_SITE_URL</li>
                </ul>
              </div>
            </div>
          </div>
        ) : null}

        {tab === 'agents' ? (
          <div className="space-y-6 text-sm leading-relaxed text-slate-700">
            <p className="text-base text-slate-800">{dict.docs.agentsIntro}</p>
            <ul className="space-y-2.5 border-t border-slate-900/10 pt-6">
              <li>
                <strong>{isFr ? 'Parité bilingue :' : 'Bilingual Parity:'}</strong>{' '}
                {isFr
                  ? 'Chaque nouvelle clé UI ou fiche produit doit inclure `en` (défaut) et `fr`.'
                  : 'Every UI string and catalog entry must provide both `en` (default) and `fr` copy.'}
              </li>
              <li>
                <strong>{isFr ? 'Prix autoritaire serveur :' : 'Server-Authoritative Pricing:'}</strong>{' '}
                {isFr
                  ? 'Ne faites jamais confiance aux montants envoyés par le navigateur ; recalculez toujours via `calculateCartPricing`.'
                  : 'Never trust client-supplied prices; always recompute totals on the server via `calculateCartPricing`.'}
              </li>
              <li>
                <strong>{isFr ? 'Manifestes GEO :' : 'GEO Manifests:'}</strong>{' '}
                {isFr
                  ? 'Consultez `/llms.txt`, `/llms-full.txt` et `AGENTS.md` à la racine du dépôt GitHub.'
                  : 'Inspect `/llms.txt`, `/llms-full.txt`, and `AGENTS.md` at the GitHub repository root.'}
              </li>
            </ul>
          </div>
        ) : null}

        {tab === 'faq' ? (
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              {dict.docs.faqHeading}
            </h2>
            <dl className="mt-6 divide-y divide-slate-900/10">
              {dict.docs.faqs.map((faq) => (
                <div key={faq.q} className="py-5">
                  <dt className="font-display text-base font-semibold text-slate-900">{faq.q}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-slate-600">{faq.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        ) : null}
      </div>
    </div>
  );
}
