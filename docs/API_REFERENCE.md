# API & Webhook Reference

## `POST /api/checkout`
Creates a Stripe Checkout session with server-verified pricing and buyer locale.

**Request JSON**:
```json
{
  "buyerEmail": "buyer@example.com",
  "locale": "en",
  "items": [
    { "productId": "ds-01", "license": "personal", "quantity": 1 }
  ]
}
```
**Responses**:
- `200 OK`: `{ "url": "https://checkout.stripe.com/...", "sessionId": "cs_..." }`
- `400 Bad Request`: Validation failure or invalid product IDs.
- `503 Service Unavailable`: `{ "code": "STRIPE_NOT_CONFIGURED" }` when `STRIPE_SECRET_KEY` is missing.

## `GET /api/checkout/session?session_id=cs_...`
Verifies a paid Stripe Checkout session and returns instant signed download links.

## `POST /api/webhooks/stripe`
Handles Stripe webhook events (specifically `checkout.session.completed`). Verifies `stripe-signature` against raw bytes using `STRIPE_WEBHOOK_SECRET`, mints HMAC-SHA256 download tokens, and dispatches a localized EN/FR receipt email via Resend.

## `GET /api/downloads?token=<hmac_token>`
Validates the HMAC-SHA256 signature and expiration timestamp. Streams the matching archive from `assets/downloads/` (path-confined) or returns a verified JSON license manifest if the `.zip` archive has not been uploaded yet.

## Public SEO & GEO Routes
- `GET /sitemap.xml` — Dynamic bilingual sitemap with `hreflang` alternates.
- `GET /robots.txt` — Crawler policy referencing `https://myshop.ai.studio/sitemap.xml`.
- `GET /llms.txt` — Concise bilingual AI-discovery manifest.
- `GET /llms-full.txt` — Full bilingual product catalog, pricing, and FAQ manifest.
