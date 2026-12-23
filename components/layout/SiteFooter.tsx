'use client';

import Link from 'next/link';
import { useApp } from '@/components/providers/AppProviders';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';

export function SiteFooter() {
  const { dict } = useApp();

  return (
    <footer className="mt-20 border-t border-slate-900/10 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="font-display text-xl font-bold tracking-tight text-slate-900"
            >
              {dict.brand}
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600">
              {dict.footer.tagline}
            </p>
            <div className="mt-5">
              <LanguageSwitcher compact />
            </div>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold text-slate-900">{dict.footer.shopHeading}</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
              <li>
                <Link href="/#shop" className="hover:text-slate-900 transition-colors">
                  {dict.footer.allProducts}
                </Link>
              </li>
              <li>
                <Link href="/library" className="hover:text-slate-900 transition-colors">
                  {dict.footer.libraryLink}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold text-slate-900">{dict.footer.resourcesHeading}</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
              <li>
                <Link href="/docs" className="hover:text-slate-900 transition-colors">
                  {dict.footer.docsHub}
                </Link>
              </li>
              <li>
                <a href="/sitemap.xml" className="hover:text-slate-900 transition-colors">
                  {dict.footer.sitemapLink}
                </a>
              </li>
              <li>
                <a href="/llms.txt" className="hover:text-slate-900 transition-colors">
                  {dict.footer.llmsLink}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-slate-900">{dict.footer.legalHeading}</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
              <li>
                <Link href="/docs?tab=users" className="hover:text-slate-900 transition-colors">
                  {dict.footer.terms}
                </Link>
              </li>
              <li>
                <Link href="/docs?tab=faq" className="hover:text-slate-900 transition-colors">
                  {dict.footer.privacy}
                </Link>
              </li>
              <li>
                <Link href="/docs?tab=agents" className="hover:text-slate-900 transition-colors">
                  {dict.footer.accessibility}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-slate-900/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>{dict.footer.copyright}</p>
          <p className="font-mono">EN · FR · WCAG AA · Schema.org</p>
        </div>
      </div>
    </footer>
  );
}
