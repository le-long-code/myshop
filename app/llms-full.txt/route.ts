import { NextResponse } from 'next/server';
import { productRepository } from '@/lib/catalog/repository';
import { CANONICAL_SITE_URL } from '@/lib/domain/types';
import { dictionaries } from '@/lib/i18n/dictionaries';

export async function GET() {
  const products = productRepository.getAll();
  const sections: string[] = [
    '# Dailycious Studio — Full Catalog & Documentation (EN / FR)',
    '',
    `Site: ${CANONICAL_SITE_URL}`,
    'Checkout: Stripe Checkout (server-verified pricing + signed webhook fulfillment)',
    'Email Delivery: Resend API with React Email localized receipt templates (EN/FR)',
    'Downloads: Instant HMAC-SHA256 signed links valid for 7 days',
    'Library & Auth: Firebase Firestore + Google Sign-In',
    'Discount Policy: Automatic 15% discount on 2+ kits in one order',
    '',
    '## Complete Product Catalog',
    '',
  ];

  for (const p of products) {
    sections.push(
      `### ${p.i18n.en.title} (${p.id})`,
      `- URL: ${CANONICAL_SITE_URL}/products/${p.slug}`,
      `- Category: ${p.category}`,
      `- Personal License: $${(p.pricePersonalCents / 100).toFixed(2)} USD`,
      `- Commercial Event License: $${(p.priceCommercialCents / 100).toFixed(2)} USD`,
      `- Formats: ${p.formats.join(', ')} (${p.itemCount} files, ${p.fileSizeMb} MB)`,
      `- EN: ${p.i18n.en.description}`,
      `- FR: ${p.i18n.fr.title} — ${p.i18n.fr.description}`,
      ''
    );
  }

  sections.push('## FAQ (EN)');
  for (const faq of dictionaries.en.docs.faqs) {
    sections.push(`- **${faq.q}** ${faq.a}`);
  }
  sections.push('', '## FAQ (FR)');
  for (const faq of dictionaries.fr.docs.faqs) {
    sections.push(`- **${faq.q}** ${faq.a}`);
  }

  return new NextResponse(sections.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
