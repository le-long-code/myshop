import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { notFound } from 'next/navigation';
import { productRepository } from '@/lib/catalog/repository';
import { CANONICAL_SITE_URL, LOCALE_COOKIE_NAME } from '@/lib/domain/types';
import { normalizeLocale } from '@/lib/i18n/dictionaries';
import { buildBreadcrumbJsonLd, buildProductJsonLd } from '@/lib/seo/structuredData';
import { ProductDetailView } from '@/components/pdp/ProductDetailView';

export function generateStaticParams() {
  return productRepository.getAll().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = productRepository.getBySlug(slug);
  if (!product) return {};

  const cookieStore = await cookies();
  const locale = normalizeLocale(cookieStore.get(LOCALE_COOKIE_NAME)?.value);
  const copy = product.i18n[locale];
  const canonicalUrl = `${CANONICAL_SITE_URL}/products/${product.slug}`;

  return {
    title: copy.title,
    description: copy.shortDescription,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `${canonicalUrl}?lang=en`,
        fr: `${canonicalUrl}?lang=fr`,
        'x-default': canonicalUrl,
      },
    },
    openGraph: {
      type: 'website',
      url: canonicalUrl,
      title: copy.title,
      description: copy.shortDescription,
      locale: locale === 'fr' ? 'fr_FR' : 'en_US',
      alternateLocale: locale === 'fr' ? ['en_US'] : ['fr_FR'],
      images: product.artwork.imageSrc ? [{ url: product.artwork.imageSrc, alt: copy.imageAlt }] : undefined,
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = productRepository.getBySlug(slug);
  if (!product) notFound();

  const cookieStore = await cookies();
  const locale = normalizeLocale(cookieStore.get(LOCALE_COOKIE_NAME)?.value);

  const related = productRepository
    .getAll()
    .filter((p) => p.id !== product.id)
    .slice(0, 3);

  const productJsonLd = buildProductJsonLd(product, locale);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Dailycious Studio', url: CANONICAL_SITE_URL },
    { name: product.i18n[locale].title, url: `${CANONICAL_SITE_URL}/products/${product.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ProductDetailView product={product} relatedProducts={related} />
    </>
  );
}
