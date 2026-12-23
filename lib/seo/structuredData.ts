import { CANONICAL_SITE_URL, type Locale, type Product } from '@/lib/domain/types';
import { dictionaries } from '@/lib/i18n/dictionaries';

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim() || process.env.APP_URL?.trim();
  if (configured && /^https?:\/\//i.test(configured)) {
    return configured.replace(/\/+$/, '');
  }
  return CANONICAL_SITE_URL;
}

export function buildOnlineStoreJsonLd(locale: Locale) {
  const dict = dictionaries[locale];
  return {
    '@context': 'https://schema.org',
    '@type': 'OnlineStore',
    name: dict.brand,
    url: CANONICAL_SITE_URL,
    description: dict.siteDescription,
    inLanguage: ['en', 'fr'],
    currenciesAccepted: 'USD',
    paymentAccepted: 'Credit Card, Stripe Checkout',
    areaServed: 'Worldwide',
  };
}

export function buildProductJsonLd(product: Product, locale: Locale) {
  const copy = product.i18n[locale];
  const url = `${CANONICAL_SITE_URL}/products/${product.slug}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: copy.title,
    description: copy.description,
    sku: product.id,
    inLanguage: locale,
    category: product.category,
    url,
    image: product.artwork.imageSrc ? `${CANONICAL_SITE_URL}${product.artwork.imageSrc}` : undefined,
    offers: [
      {
        '@type': 'Offer',
        name: locale === 'fr' ? 'Licence Personnelle' : 'Personal License',
        price: (product.pricePersonalCents / 100).toFixed(2),
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        url,
      },
      {
        '@type': 'Offer',
        name: locale === 'fr' ? 'Licence Événement commercial' : 'Commercial Event License',
        price: (product.priceCommercialCents / 100).toFixed(2),
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        url,
      },
    ],
  };
}

export function buildFaqJsonLd(locale: Locale) {
  const dict = dictionaries[locale];
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: locale,
    mainEntity: dict.docs.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
