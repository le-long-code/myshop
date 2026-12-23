# AI Agent Instructions (`AGENTS.md`)

This file guides automated coding agents collaborating on **Dailycious Studio** (`https://shoppi.ai.studio`).

## Core Rules

1. **Bilingual Parity (`en` default, `fr`)**:
   - Every UI label added to `lib/i18n/dictionaries.ts` must exist in both `en` and `fr`.
   - Every catalog product in `lib/catalog/repository.ts` must supply full `i18n.en` and `i18n.fr` objects.
   - Outgoing checkout sessions and Resend receipt emails must propagate the buyer's `locale`.
2. **Design Patterns**:
   - Keep data lookups behind `IProductRepository` (`lib/catalog/repository.ts`).
   - Keep email providers behind `IEmailStrategy` (`lib/email/emailStrategy.ts`).
   - Keep download token signing inside `lib/domain/downloadToken.ts`.
   - Keep cart mutations inside `CartObserverStore` (`lib/domain/cartStore.ts`).
   - Keep Stripe SDK initialization inside `lib/payments/stripeAdapter.ts`.
3. **Security Boundaries**:
   - Never trust client-supplied prices or totals; always recompute using `calculateCartPricing()`.
   - Never prefix `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `RESEND_API_KEY`, or `DOWNLOAD_TOKEN_SECRET` with `NEXT_PUBLIC_`.
   - Always verify Stripe webhook signatures against raw bytes (`await req.text()`).
   - Always verify download tokens using `crypto.timingSafeEqual` and keep file resolution confined to `assets/downloads/`.
4. **Accessibility & UI Standards**:
   - Use native semantic HTML (`<button>`, `<a>`, `<label>`, `<nav>`, `<main>`, `<header>`, `<footer>`).
   - Maintain WCAG AA contrast (4.5:1 text) and visible `focus-visible` outlines.
   - Use `lucide-react` icons only. Avoid custom inline SVG icon hacks.

## Verification Commands

```bash
npx --yes tsx --test lib/domain/core.test.ts
npm run lint
npm run build
```

All three commands must pass before opening or merging a pull request.
