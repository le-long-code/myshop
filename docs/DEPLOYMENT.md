# Deployment Guide (`https://shoppi.ai.studio`)

## 1. Configure Environment Secrets

Set the following server-side variables (never prefix private keys with `NEXT_PUBLIC_`):

| Variable | Purpose |
| :--- | :--- |
| `APP_URL` | Canonical URL (`https://shoppi.ai.studio`) |
| `NEXT_PUBLIC_SITE_URL` | Public SEO canonical override (`https://shoppi.ai.studio`) |
| `STRIPE_SECRET_KEY` | Stripe server secret key (`sk_test_...` or `sk_live_...`) |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing secret (`whsec_...`) |
| `RESEND_API_KEY` | Resend transactional email API key (`re_...`) |
| `RESEND_FROM_EMAIL` | Verified sender (`Dailycious Studio <orders@shoppi.ai.studio>`) |
| `DOWNLOAD_TOKEN_SECRET` | 32+ character random secret for HMAC-SHA256 download links |

## 2. Configure Stripe Webhook

1. Open the Stripe Dashboard → **Developers → Webhooks**.
2. Add endpoint `https://shoppi.ai.studio/api/webhooks/stripe`.
3. Subscribe to event `checkout.session.completed`.
4. Copy the signing secret into `STRIPE_WEBHOOK_SECRET`.

For local webhook testing:
```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

## 3. Configure Resend Domain

1. Verify your sender domain (`shoppi.ai.studio`) with DKIM/SPF records in Resend.
2. Set `RESEND_FROM_EMAIL` to an address on that verified domain.

## 4. Upload Media Bundles

Place the 10 production `.zip` archives matching `assetKey` values in `lib/catalog/repository.ts` inside `assets/downloads/` (keep commercial archives outside public git history).
