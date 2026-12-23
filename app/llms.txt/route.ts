import { NextResponse } from 'next/server';
import { productRepository } from '@/lib/catalog/repository';
import { CANONICAL_SITE_URL } from '@/lib/domain/types';

export async function GET() {
  const products = productRepository.getAll();
  const lines = [
    '# Dailycious Studio',
    '',
    '> Bilingual (English default & French) digital storefront offering 10 virtual multimedia kits celebrating happy, inclusive social events. Instant HMAC-signed downloads delivered after Stripe Checkout with localized Resend email receipts.',
    '',
    `Canonical URL: ${CANONICAL_SITE_URL}`,
    'Languages: en (default), fr',
    'Bundle Discount: 15% off automatically when buying 2 or more kits.',
    '',
    '## Products (10 Kits)',
    ...products.map(
      (p) =>
        `- [${p.i18n.en.title} / ${p.i18n.fr.title}](${CANONICAL_SITE_URL}/products/${p.slug}): Personal $${(
          p.pricePersonalCents / 100
        ).toFixed(0)} / Commercial $${(p.priceCommercialCents / 100).toFixed(0)} — ${p.i18n.en.tagline}`
    ),
    '',
    '## Key Links',
    `- [Documentation Hub](${CANONICAL_SITE_URL}/docs): User, developer, AI agent guides, and FAQ`,
    `- [Full AI Catalog Manifest](${CANONICAL_SITE_URL}/llms-full.txt): Detailed EN/FR product descriptions & specs`,
    `- [Sitemap](${CANONICAL_SITE_URL}/sitemap.xml)`,
    '',
  ];

  return new NextResponse(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
