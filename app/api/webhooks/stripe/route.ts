import { NextRequest, NextResponse } from 'next/server';
import type Stripe from 'stripe';
import { productRepository } from '@/lib/catalog/repository';
import { createDownloadToken } from '@/lib/domain/downloadToken';
import { formatCurrency } from '@/lib/domain/pricing';
import type { LicenseType, Locale } from '@/lib/domain/types';
import { createEmailStrategy } from '@/lib/email/emailStrategy';
import { getAppBaseUrl, getStripeClient } from '@/lib/payments/stripeAdapter';

export async function POST(req: NextRequest) {
  const stripe = getStripeClient();
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET?.trim();

  if (!stripe || !webhookSecret) {
    return NextResponse.json(
      { error: 'Stripe webhook environment variables are not configured.' },
      { status: 503 }
    );
  }

  const signature = req.headers.get('stripe-signature');
  if (!signature) {
    return NextResponse.json({ error: 'Missing stripe-signature header.' }, { status: 400 });
  }

  const rawBody = await req.text();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
  } catch (err) {
    console.error('Stripe webhook signature verification failed:', err);
    return NextResponse.json({ error: 'Invalid webhook signature.' }, { status: 400 });
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session;
    const buyerEmail = session.customer_email || session.metadata?.buyerEmail;
    const locale: Locale = session.metadata?.locale === 'fr' ? 'fr' : 'en';

    if (buyerEmail) {
      try {
        const parsedItems = JSON.parse(session.metadata?.items || '[]') as {
          productId: string;
          license: LicenseType;
          quantity: number;
        }[];

        const baseUrl = getAppBaseUrl();
        const emailItems = parsedItems
          .map((item) => {
            const product = productRepository.getById(item.productId);
            if (!product) return null;
            const token = createDownloadToken({
              orderId: session.id,
              productId: product.id,
              license: item.license,
              buyerEmail,
              locale,
            });
            const priceCents =
              item.license === 'commercial'
                ? product.priceCommercialCents
                : product.pricePersonalCents;

            return {
              title: product.i18n[locale].title,
              license: item.license,
              formats: product.formats,
              priceFormatted: formatCurrency(priceCents * item.quantity, locale),
              downloadUrl: `${baseUrl}/api/downloads?token=${encodeURIComponent(token)}`,
            };
          })
          .filter((x): x is NonNullable<typeof x> => x !== null);

        if (emailItems.length > 0) {
          const mailer = createEmailStrategy();
          await mailer.sendOrderReceipt({
            locale,
            orderId: session.id,
            buyerEmail,
            totalFormatted: formatCurrency(session.amount_total ?? 0, locale),
            items: emailItems,
            siteUrl: baseUrl,
          });
        }
      } catch (err) {
        console.error('Webhook fulfillment error:', err);
        return NextResponse.json(
          { error: 'Fulfillment failed after verified payment.' },
          { status: 500 }
        );
      }
    }
  }

  return NextResponse.json({ received: true });
}
