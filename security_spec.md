# Firestore Security Specification (`security_spec.md`)

## Data Invariants
1. Every document in `users`, `orders`, `orders/{orderId}/items`, and `downloadLogs` belongs strictly to one authenticated, email-verified owner (`ownerId == request.auth.uid`).
2. Line items live in the subcollection `/orders/{orderId}/items/{itemId}` and require parent ownership verification via `get(/databases/$(database)/documents/orders/$(orderId)).data.ownerId == request.auth.uid`.
3. `downloadLogs` can only be created for an order that actually exists and is owned by `request.auth.uid`.
4. All timestamp fields (`createdAt`, `updatedAt`, `downloadedAt`) must equal `request.time`.
5. No client can mutate order pricing, `ownerId`, `stripeSessionId`, or `createdAt`, and `refunded` orders are terminally locked.

## Dirty Dozen Adversarial Payloads (All Must Be Denied)
1. Unauthenticated `get /users/u1`
2. Cross-user `get /users/victimUid` as `attackerUid`
3. Unverified email (`email_verified: false`) attempting `create /users/attackerUid`
4. Shadow field injection (`isAdmin: true`) on `create /users/u1`
5. ID poisoning (200-char doc ID) on `create /orders/{badId}`
6. Identity spoofing (`ownerId: "victimUid"`) on `create /orders/o1`
7. Client timestamp spoofing (`createdAt: "2020-01-01"`) on `create /orders/o1`
8. Blanket list query on `/orders` without owner filter
9. Value poisoning (`preferredLocale: "xx"`) on `update /users/u1`
10. Modifying immutable `totalCents` or `stripeSessionId` on `update /orders/o1`
11. Orphaned `create /downloadLogs/l1` referencing non-existent or unowned `orderId`
12. Deleting an order (`delete /orders/o1`) or updating a `refunded` order
