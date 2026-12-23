# Changelog

All notable changes to Dailycious Studio are documented here.

## [0.1.0] - 2026-12-23

### Added
- Bilingual (**English default** & **French**) storefront with persistent `EN / FR` switcher.
- 10 curated virtual multimedia kits celebrating inclusive social events (6 editorial photographs + 4 gradient covers).
- Product Detail Pages (PDP) with Personal and Commercial Event license selection and automatic 15% multi-kit bundle discount.
- Slide-over accessible Cart Drawer powered by `CartObserverStore`.
- Server-verified Stripe Checkout session creation (`POST /api/checkout`), receipt verification (`GET /api/checkout/session`), and signed webhook fulfillment (`POST /api/webhooks/stripe`).
- HMAC-SHA256 download token factory and path-confined download route (`GET /api/downloads`).
- Bilingual React Email receipt template delivered via Resend Strategy adapter.
- SEO & GEO suite for `https://myshop.ai.studio`: canonical metadata, `hreflang` alternates, Schema.org JSON-LD, `sitemap.xml`, `robots.txt`, `llms.txt`, and `llms-full.txt`.
- Documentation hub (`/docs`), `README.md`, `AGENTS.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, and `docs/*`.
- Unit test suite (`lib/domain/core.test.ts`) using Node's built-in `node:test`.
