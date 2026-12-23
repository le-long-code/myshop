# Developer Architecture Guide

Dailycious Studio is built with **Next.js 15+ (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**, structured around classic software design patterns for clarity and community extensibility.

## Design Patterns Applied

| Pattern | Module | Purpose |
| :--- | :--- | :--- |
| **Repository** | `lib/catalog/repository.ts` | Decouples the 10-product catalog behind `IProductRepository` so storage can migrate to a CMS or DB later. |
| **Strategy** | `lib/email/emailStrategy.ts` | Abstracts transactional email transport behind `IEmailStrategy` (`ResendEmailAdapter`, `UnconfiguredEmailAdapter`). |
| **Factory** | `lib/domain/downloadToken.ts` | Creates and validates HMAC-SHA256 expiring download tokens with constant-time signature checks. |
| **Adapter** | `lib/payments/stripeAdapter.ts` | Lazily wraps the Stripe SDK and normalizes canonical application URLs. |
| **Observer** | `lib/domain/cartStore.ts` | Decouples cart state mutations and subscriber notifications from React UI components. |

## Fulfillment Architecture

```text
Browser Cart ──POST /api/checkout──▶ Zod Validation + Server Pricing ──▶ Stripe Checkout
                                                                                │
                                                           Signed Webhook ◀─────┘
                                                                 │
                                                                 ▼
                         HMAC Token Factory ──▶ ResendEmailAdapter (React Email EN/FR)
                                                                 │
Buyer Inbox ──GET /api/downloads?token=...───────────────────────┘
```

## Notes on Firebase Starter Tier vs. Self-Hosted Admin SDK

- On Google AI Studio **Starter Tier** projects, server-side `firebase-admin` IAM writes are unavailable. Therefore, authenticated buyer libraries use the client **Firebase Web Modular SDK** protected by `firestore.rules`, while Stripe webhook email fulfillment operates statelessly using HMAC-signed download tokens.
- Self-hosted teams owning their Google Cloud project can optionally add a server-side Firestore writer behind a repository adapter.
