import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { productRepository } from '@/lib/catalog/repository';
import { calculateCartPricing } from '@/lib/domain/pricing';
import { getAppBaseUrl, getStripeClient } from '@/lib/payments/stripeAdapter';

const checkoutSchema = z.object({
  buyerEmail: z.string().email().max(254),
  locale: z.enum(['en', 'fr']).default('en'),
  items: z
    .array(
      z.object({
        productId: z.string().min(1).max(64),
        license: z.enum(['personal', 'commercial']),
        quantity: z.number().int().min(1).max(25),
      })
    )
    .min(1)
    .max(20),
});

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Please check your email and cart items.' },
      { status: 400 }
    );
  }

  const { buyerEmail, locale, items } = parsed.data;

  // Authoritative server-side pricing — never trust amounts sent from the browser.
  const pricing = calculateCartPricing(items, (id) => productRepository.getById(id));
  if (pricing.lines.length === 0 || pricing.totalCents <= 0) {
    return NextResponse.json({ error: 'No valid products found in cart.' }, { status: 400 });
  }

  const stripe = getStripeClient();
  if (!stripe) {
    return NextResponse.json(
      {
        code: 'STRIPE_NOT_CONFIGURED',
        error:
          'Stripe Checkout requires STRIPE_SECRET_KEY in server environment variables.',
      },
      { status: 503 }
    );
  }

  const baseUrl = getAppBaseUrl(req.headers.get('origin'));
  const serializedItems = pricing.lines.map((line) => ({
    productId: line.product.id,
    license: line.license,
    quantity: line.quantity,
  }));

  try {
    const discounts =
      pricing.bundleDiscountCents > 0
        ? [
            {
              coupon: (
                await stripe.coupons.create({
                  amount_off: pricing.bundleDiscountCents,
                  currency: 'usd',
                  duration: 'once',
                  name: locale === 'fr' ? 'Remise pack 15 %' : '15% Bundle Discount',
                })
              ).id,
            },
          ]
        : undefined;

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      customer_email: buyerEmail,
      locale: locale === 'fr' ? 'fr' : 'en',
      line_items: pricing.lines.map((line) => ({
        quantity: line.quantity,
        price_data: {
          currency: 'usd',
          unit_amount: line.unitPriceCents,
          product_data: {
            name: line.product.i18n[locale].title,
            description:
              line.license === 'commercial'
                ? locale === 'fr'
                  ? 'Licence Événement commercial'
                  : 'Commercial Event License'
                : locale === 'fr'
                ? 'Licence Personnelle'
                : 'Personal License',
          },
        },
      })),
      discounts,
      metadata: {
        buyerEmail,
        locale,
        items: JSON.stringify(serializedItems),
      },
      success_url: `${baseUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/checkout/cancel`,
    });

    return NextResponse.json({ url: session.url, sessionId: session.id });
  } catch (err) {
    console.error('Stripe checkout session error:', err);
    return NextResponse.json(
      { error: 'Unable to initiate Stripe Checkout session.' },
      { status: 500 }
    );
  }
}
