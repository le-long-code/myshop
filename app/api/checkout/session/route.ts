import { NextRequest, NextResponse } from 'next/server';
import { productRepository } from '@/lib/catalog/repository';
import { createDownloadToken } from '@/lib/domain/downloadToken';
import { formatCurrency } from '@/lib/domain/pricing';
import type { LicenseType, Locale } from '@/lib/domain/types';
import { getAppBaseUrl, getStripeClient } from '@/lib/payments/stripeAdapter';

export async function GET(req: NextRequest) {
  const sessionId = req.nextUrl.searchParams.get('session_id')?.trim();
  if (!sessionId || !sessionId.startsWith('cs_')) {
    return NextResponse.json({ error: 'Valid Stripe session_id is required.' }, { status: 400 });
  }

  const stripe = getStripeClient();
  if (!stripe) {
    return NextResponse.json(
      { code: 'STRIPE_NOT_CONFIGURED', error: 'Stripe is not configured on this server.' },
      { status: 503 }
    );
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    if (session.payment_status !== 'paid') {
      return NextResponse.json(
        { error: 'Payment has not been confirmed yet.' },
        { status: 402 }
      );
    }

    const locale: Locale = session.metadata?.locale === 'fr' ? 'fr' : 'en';
    const buyerEmail = session.customer_email || session.metadata?.buyerEmail || '';
    const rawItems = JSON.parse(session.metadata?.items || '[]') as {
      productId: string;
      license: LicenseType;
      quantity: number;
    }[];

    const baseUrl = getAppBaseUrl(req.headers.get('origin'));
    const downloads = rawItems
      .map((entry) => {
        const product = productRepository.getById(entry.productId);
        if (!product) return null;
        const token = createDownloadToken({
          orderId: session.id,
          productId: product.id,
          license: entry.license,
          buyerEmail,
          locale,
        });
        const unitPriceCents =
          entry.license === 'commercial'
            ? product.priceCommercialCents
            : product.pricePersonalCents;

        return {
          productId: product.id,
          slug: product.slug,
          title: product.i18n[locale].title,
          license: entry.license,
          quantity: entry.quantity,
          unitPriceCents,
          formats: product.formats,
          fileSizeMb: product.fileSizeMb,
          downloadUrl: `${baseUrl}/api/downloads?token=${encodeURIComponent(token)}`,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    return NextResponse.json({
      orderId: session.id,
      buyerEmail,
      locale,
      totalCents: session.amount_total ?? 0,
      totalFormatted: formatCurrency(session.amount_total ?? 0, locale),
      currency: 'USD',
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      downloads,
    });
  } catch (err) {
    console.error('Failed to retrieve Stripe session:', err);
    return NextResponse.json(
      { error: 'Unable to retrieve checkout session.' },
      { status: 404 }
    );
  }
}
