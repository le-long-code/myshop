# Security Policy

## Supported Versions

The latest `main` branch deployed at `https://myshop.ai.studio` receives security updates.

## Built-In Safeguards

- **Authoritative Server Pricing**: Checkout totals and 15% bundle discounts are recomputed on the server from `productRepository` before creating Stripe Checkout sessions.
- **Webhook Signature Verification**: `POST /api/webhooks/stripe` verifies the `stripe-signature` header against raw request bytes before issuing download tokens or sending email receipts.
- **Signed, Expiring Downloads**: `GET /api/downloads` validates HMAC-SHA256 tokens using constant-time comparison (`crypto.timingSafeEqual`), enforces expiration timestamps, and confines asset paths inside `assets/downloads/` with `path.resolve` boundary checks.
- **Environment Secret Isolation**: Stripe, Resend, and HMAC signing secrets live exclusively in server-side environment variables and are never prefixed with `NEXT_PUBLIC_`.

## Reporting a Vulnerability

Please do **not** open a public GitHub issue for suspected security vulnerabilities. Instead, use GitHub's **Private Vulnerability Reporting** feature with:
- Steps to reproduce or proof of concept
- Affected route or module
- Potential impact

We aim to acknowledge reports within 48 hours and provide a fix timeline promptly.
