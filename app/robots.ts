import type { MetadataRoute } from 'next';
import { CANONICAL_SITE_URL } from '@/lib/domain/types';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/products/', '/docs', '/llms.txt', '/llms-full.txt'],
        disallow: ['/api/', '/checkout/'],
      },
    ],
    sitemap: `${CANONICAL_SITE_URL}/sitemap.xml`,
    host: CANONICAL_SITE_URL,
  };
}
