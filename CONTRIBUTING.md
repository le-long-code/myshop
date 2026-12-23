# Contributing to Dailycious Studio

Thank you for helping grow Dailycious Studio into an inclusive, accessible open-source digital storefront!

## Ways to Contribute

- **Accessibility & UX**: Contrast improvements, keyboard navigation, screen-reader announcements, and mobile reflow polish.
- **Translations**: Refine English or French copy in `lib/i18n/dictionaries.ts` and `lib/catalog/repository.ts`.
- **Adapters & Strategies**: Add optional payment or email strategy adapters (e.g., Postmark, SendGrid) implementing existing interfaces.
- **Documentation & Tests**: Expand unit tests under `lib/domain/*.test.ts` and keep `docs/` up to date.

## Pull Request Checklist

1. Fork the repository and create a branch (`feat/your-topic` or `fix/your-topic`).
2. Keep changes focused and preserve **both English (`en`) and French (`fr`)** strings.
3. Run unit tests: `npx --yes tsx --test lib/domain/core.test.ts`.
4. Run lint and build: `npm run lint && npm run build`.
5. Confirm no secrets, API keys, or commercial `.zip` bundles are staged in git.
6. Describe what changed and include screenshots for visual updates.

## Code Style

- TypeScript strict mode, functional React components, Tailwind CSS utilities.
- Prefer pure functions in `lib/domain/` so business logic stays easily testable with `node:test`.
