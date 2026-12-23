export type Locale = 'en' | 'fr';

export const DEFAULT_LOCALE: Locale = 'en';
export const SUPPORTED_LOCALES: readonly Locale[] = ['en', 'fr'] as const;
export const LOCALE_COOKIE_NAME = 'dailycious_locale';
export const CANONICAL_SITE_URL = 'https://shoppi.ai.studio';

export type ProductCategory = 'video' | 'photo' | 'audio' | 'templates';
export type LicenseType = 'personal' | 'commercial';
export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'size-desc';

export interface ProductLocalizedCopy {
  title: string;
  tagline: string;
  shortDescription: string;
  description: string;
  highlights: string[];
  inclusiveEventTag: string;
  imageAlt: string;
}

export interface ProductArtworkConfig {
  variant: 'photo' | 'editorial-gradient';
  imageSrc?: string;
  gradientFrom: string;
  gradientVia: string;
  gradientTo: string;
  accentLabel: string;
  motif: 'sunburst' | 'waves' | 'prism' | 'frames';
}

export interface Product {
  id: string;
  slug: string;
  category: ProductCategory;
  pricePersonalCents: number;
  priceCommercialCents: number;
  formats: string[];
  fileSizeMb: number;
  itemCount: number;
  releaseDate: string;
  featured: boolean;
  assetKey: string;
  artwork: ProductArtworkConfig;
  i18n: Record<Locale, ProductLocalizedCopy>;
}

export interface CartItem {
  productId: string;
  license: LicenseType;
  quantity: number;
}

export interface CartSummaryLine {
  product: Product;
  license: LicenseType;
  quantity: number;
  unitPriceCents: number;
  lineTotalCents: number;
}

export interface CartPricingSummary {
  lines: CartSummaryLine[];
  itemCount: number;
  subtotalCents: number;
  bundleDiscountCents: number;
  bundleDiscountRate: number;
  totalCents: number;
  currency: 'USD';
}

export interface DownloadTokenPayload {
  orderId: string;
  productId: string;
  license: LicenseType;
  buyerEmailHash: string;
  locale: Locale;
  exp: number;
}

export interface OrderRecord {
  id: string;
  ownerId: string;
  stripeSessionId: string;
  buyerEmail: string;
  locale: Locale;
  items: {
    productId: string;
    license: LicenseType;
    quantity: number;
    unitPriceCents: number;
  }[];
  totalCents: number;
  currency: 'USD';
  status: 'paid' | 'refunded';
  downloadLimit: number;
  expiresAt: string;
  createdAt: string;
}
