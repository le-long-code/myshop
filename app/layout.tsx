import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { Bricolage_Grotesque, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { AppProviders } from '@/components/providers/AppProviders';
import { FirebaseProvider } from '@/components/providers/FirebaseProvider';
import { FirestoreErrorBoundary } from '@/components/providers/FirestoreErrorBoundary';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { CartDrawer } from '@/components/cart/CartDrawer';
import {
  CANONICAL_SITE_URL,
  LOCALE_COOKIE_NAME,
} from '@/lib/domain/types';
import { dictionaries, normalizeLocale } from '@/lib/i18n/dictionaries';
import { buildOnlineStoreJsonLd, getSiteUrl } from '@/lib/seo/structuredData';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-bricolage',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export async function generateMetadata(): Promise<Metadata> {
  const cookieStore = await cookies();
  const locale = normalizeLocale(cookieStore.get(LOCALE_COOKIE_NAME)?.value);
  const dict = dictionaries[locale];
  const siteUrl = getSiteUrl();

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: dict.siteTitle,
      template: `%s | ${dict.brand}`,
    },
    description: dict.siteDescription,
    applicationName: dict.brand,
    alternates: {
      canonical: CANONICAL_SITE_URL,
      languages: {
        en: `${CANONICAL_SITE_URL}?lang=en`,
        fr: `${CANONICAL_SITE_URL}?lang=fr`,
        'x-default': CANONICAL_SITE_URL,
      },
    },
    openGraph: {
      type: 'website',
      url: CANONICAL_SITE_URL,
      siteName: dict.brand,
      title: dict.siteTitle,
      description: dict.siteDescription,
      locale: locale === 'fr' ? 'fr_FR' : 'en_US',
      alternateLocale: locale === 'fr' ? ['en_US'] : ['fr_FR'],
      images: [
        {
          url: '/images/hero-inclusive-festival.jpg',
          width: 1408,
          height: 768,
          alt: dict.hero.imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: dict.siteTitle,
      description: dict.siteDescription,
      images: ['/images/hero-inclusive-festival.jpg'],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const initialLocale = normalizeLocale(cookieStore.get(LOCALE_COOKIE_NAME)?.value);
  const storeJsonLd = buildOnlineStoreJsonLd(initialLocale);

  return (
    <html
      lang={initialLocale}
      className={`${bricolage.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body suppressHydrationWarning className="min-h-screen flex flex-col antialiased selection:bg-violet-200 selection:text-slate-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(storeJsonLd) }}
        />
        <FirebaseProvider defaultLocale={initialLocale}>
          <AppProviders initialLocale={initialLocale}>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-slate-900 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
            >
              {initialLocale === 'fr' ? 'Aller au contenu principal' : 'Skip to main content'}
            </a>
            <SiteHeader />
            <main id="main-content" className="flex-1">
              <FirestoreErrorBoundary>{children}</FirestoreErrorBoundary>
            </main>
            <SiteFooter />
            <CartDrawer />
          </AppProviders>
        </FirebaseProvider>
      </body>
    </html>
  );
}
