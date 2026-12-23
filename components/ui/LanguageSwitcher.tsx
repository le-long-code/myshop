'use client';

import { Globe } from 'lucide-react';
import { useApp } from '@/components/providers/AppProviders';
import type { Locale } from '@/lib/domain/types';

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale, dict } = useApp();

  const options: { code: Locale; label: string; aria: string }[] = [
    { code: 'en', label: 'EN', aria: 'Switch language to English' },
    { code: 'fr', label: 'FR', aria: 'Passer la langue en français' },
  ];

  return (
    <div
      role="group"
      aria-label={dict.footer.languageLabel}
      className={`inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-1 ${
        compact ? 'text-xs' : 'text-xs'
      }`}
    >
      <Globe className="ml-1.5 mr-0.5 h-3.5 w-3.5 shrink-0 text-slate-500" aria-hidden="true" />
      {options.map((opt) => {
        const active = locale === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => setLocale(opt.code)}
            aria-label={opt.aria}
            aria-pressed={active}
            className={`whitespace-nowrap shrink-0 rounded-md px-2.5 py-1 font-mono font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-1 ${
              active
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
