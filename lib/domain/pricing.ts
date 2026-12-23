import type {
  CartItem,
  CartPricingSummary,
  CartSummaryLine,
  LicenseType,
  Locale,
  Product,
  ProductCategory,
  SortOption,
} from './types';

export const BUNDLE_MIN_ITEMS = 2;
export const BUNDLE_DISCOUNT_RATE = 0.15;

export function getProductUnitPriceCents(product: Product, license: LicenseType): number {
  return license === 'commercial' ? product.priceCommercialCents : product.pricePersonalCents;
}

export function calculateCartPricing(
  items: CartItem[],
  resolveProduct: (productId: string) => Product | undefined
): CartPricingSummary {
  const lines: CartSummaryLine[] = [];
  let itemCount = 0;
  let subtotalCents = 0;

  for (const item of items) {
    if (!Number.isFinite(item.quantity) || item.quantity <= 0) continue;
    const product = resolveProduct(item.productId);
    if (!product) continue;

    const quantity = Math.min(Math.floor(item.quantity), 25);
    const unitPriceCents = getProductUnitPriceCents(product, item.license);
    const lineTotalCents = unitPriceCents * quantity;

    lines.push({
      product,
      license: item.license,
      quantity,
      unitPriceCents,
      lineTotalCents,
    });

    itemCount += quantity;
    subtotalCents += lineTotalCents;
  }

  const bundleDiscountRate = itemCount >= BUNDLE_MIN_ITEMS ? BUNDLE_DISCOUNT_RATE : 0;
  const bundleDiscountCents = Math.round(subtotalCents * bundleDiscountRate);
  const totalCents = Math.max(0, subtotalCents - bundleDiscountCents);

  return {
    lines,
    itemCount,
    subtotalCents,
    bundleDiscountCents,
    bundleDiscountRate,
    totalCents,
    currency: 'USD',
  };
}

export function formatCurrency(cents: number, locale: Locale): string {
  const amount = cents / 100;
  const intlLocale = locale === 'fr' ? 'fr-FR' : 'en-US';
  return new Intl.NumberFormat(intlLocale, {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatFileSize(mb: number, locale: Locale): string {
  if (mb >= 1000) {
    const gb = mb / 1000;
    const intlLocale = locale === 'fr' ? 'fr-FR' : 'en-US';
    return `${new Intl.NumberFormat(intlLocale, { maximumFractionDigits: 1 }).format(gb)} ${
      locale === 'fr' ? 'Go' : 'GB'
    }`;
  }
  return `${Math.round(mb)} ${locale === 'fr' ? 'Mo' : 'MB'}`;
}

export function filterAndSortProducts(
  products: Product[],
  options: {
    locale: Locale;
    category: 'all' | ProductCategory;
    query: string;
    sort: SortOption;
  }
): Product[] {
  const normalizedQuery = options.query.trim().toLowerCase();

  const filtered = products.filter((product) => {
    if (options.category !== 'all' && product.category !== options.category) {
      return false;
    }
    if (!normalizedQuery) return true;

    const copy = product.i18n[options.locale];
    const haystack = [
      copy.title,
      copy.tagline,
      copy.shortDescription,
      copy.inclusiveEventTag,
      product.category,
      ...product.formats,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });

  return [...filtered].sort((a, b) => {
    switch (options.sort) {
      case 'price-asc':
        return a.pricePersonalCents - b.pricePersonalCents;
      case 'price-desc':
        return b.pricePersonalCents - a.pricePersonalCents;
      case 'size-desc':
        return b.fileSizeMb - a.fileSizeMb;
      case 'featured':
      default:
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return b.releaseDate.localeCompare(a.releaseDate);
    }
  });
}

export function isValidEmail(email: string): boolean {
  const trimmed = email.trim();
  if (!trimmed || trimmed.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}
