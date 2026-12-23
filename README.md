# Dailycious Studio

> Bilingual (**English default** & **French**) digital e-commerce storefront for **10 virtual multimedia kits** celebrating joyful, inclusive social events. Published at [https://shoppi.ai.studio](https://shoppi.ai.studio).

## Highlights

- **10 Curated Multimedia Kits**: 4K social event video loops, skin-tone balanced photo LUTs, inclusive event photography, upbeat live studio soundscapes, and bilingual event templates.
- **Bilingual Storefront (`en` / `fr`)**: Instant English/French switching across navigation, catalog, filters, product pages, cart, Stripe Checkout locale, React Email receipts, customer library, docs hub, and SEO/GEO metadata.
- **Secure Checkout & Instant Delivery**: Authoritative server-calculated Stripe Checkout sessions, signed webhook fulfillment, HMAC-SHA256 expiring download links, and localized **Resend + React Email** receipts.
- **Design-Pattern Architecture**: Clean separation of concerns using **Repository**, **Strategy**, **Factory**, **Adapter**, and **Observer** patterns.
- **SEO, GEO & Web Standards**: Canonical URLs, `hreflang` alternates (`en`/`fr`/`x-default`), OpenGraph & Twitter cards, Schema.org JSON-LD (`OnlineStore`, `Product`, `Offer`, `FAQPage`, `BreadcrumbList`), dynamic XML `sitemap.xml`, `robots.txt`, and AI-search manifests (`llms.txt` & `llms-full.txt`).

## Quick Start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. Configure `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `DOWNLOAD_TOKEN_SECRET` in `.env.local` (or AI Studio Secrets) to enable live card checkout and instant receipt emails.

## Run Unit Tests

```bash
npx --yes tsx --test lib/domain/core.test.ts
```

## Documentation Suite

| Audience | Document |
| :--- | :--- |
| **Buyers & Users** | [docs/USER_GUIDE.md](docs/USER_GUIDE.md) |
| **Developers** | [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) |
| **API & Webhooks** | [docs/API_REFERENCE.md](docs/API_REFERENCE.md) |
| **Deployment (`shoppi.ai.studio`)** | [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) |
| **AI Coding Agents** | [AGENTS.md](AGENTS.md) |
| **Contributors** | [CONTRIBUTING.md](CONTRIBUTING.md) |
| **Community Standards** | [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) |
| **Security Policy** | [SECURITY.md](SECURITY.md) |
| **Changelog** | [CHANGELOG.md](CHANGELOG.md) |

## License

Released for open-source community collaboration under the MIT License (verify before publishing commercial media bundles). Note: downloadable multimedia `.zip` assets should be placed in `assets/downloads/` and remain excluded from public git commits if commercially licensed.
