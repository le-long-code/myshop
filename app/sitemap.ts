import type { MetadataRoute } from 'next';
import { productRepository } from '@/lib/catalog/repository';
import { CANONICAL_SITE_URL } from '@/lib/domain/types';

export default function sitemap(): MetadataRoute.Sitemap {
  const products = productRepository.getAll();
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: CANONICAL_SITE_URL,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
      alternates: {
        languages: {
          en: `${CANONICAL_SITE_URL}?lang=en`,
          fr: `${CANONICAL_SITE_URL}?lang=fr`,
        },
      },
    },
    {
      url: `${CANONICAL_SITE_URL}/docs`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
      alternates: {
        languages: {
          en: `${CANONICAL_SITE_URL}/docs?lang=en`,
          fr: `${CANONICAL_SITE_URL}/docs?lang=fr`,
        },
      },
    },
    {
      url: `${CANONICAL_SITE_URL}/library`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
  ];

  const productRoutes: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${CANONICAL_SITE_URL}/products/${product.slug}`,
    lastModified: new Date(product.releaseDate),
    changeFrequency: 'monthly',
    priority: 0.9,
    alternates: {
      languages: {
        en: `${CANONICAL_SITE_URL}/products/${product.slug}?lang=en`,
        fr: `${CANONICAL_SITE_URL}/products/${product.slug}?lang=fr`,
      },
    },
  }));

  return [...staticRoutes, ...productRoutes];
}
