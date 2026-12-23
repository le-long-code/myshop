import { cookies } from 'next/headers';
import { productRepository } from '@/lib/catalog/repository';
import { LOCALE_COOKIE_NAME } from '@/lib/domain/types';
import { normalizeLocale } from '@/lib/i18n/dictionaries';
import { buildFaqJsonLd } from '@/lib/seo/structuredData';
import { StorefrontView } from '@/components/storefront/StorefrontView';

export default async function HomePage() {
  const cookieStore = await cookies();
  const locale = normalizeLocale(cookieStore.get(LOCALE_COOKIE_NAME)?.value);
  const products = productRepository.getAll();
  const faqJsonLd = buildFaqJsonLd(locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <StorefrontView products={products} />
    </>
  );
}
