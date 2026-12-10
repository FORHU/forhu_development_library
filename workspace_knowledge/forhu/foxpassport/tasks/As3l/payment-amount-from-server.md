---
title: Web checkout pays what the booking is due (after api#561)
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Web checkout pays what the booking is due (after api#561)

## Status and resume point

- **State:** done (merged into `staging`: `api#612` (2026-12-04), `app#481` (2026-12-04); archived by rmValdez, 2026-12-10)
- **Done so far:**
  - Checked that api#561 is merged to `staging` (2026-12-02) and that the web isn't updated yet. Found that the API exposes no amount-due data the web can rely on. Plan approved: a small API change, then the web (As3l, 2026-12-04).
  - Created the branches and the deliverables package (As3l, 2026-12-04).
  - **API implemented, uncommitted** (As3l, 2026-12-04):
    - `create-intent` returns `amount` and `currency`.
    - `getRemainingBalance(bookingId, viewer)` is rebuilt on `PayableRepo`, for every booking kind, and is no longer cached.
  - **Web implemented, uncommitted** (As3l, 2026-12-04):
    - `usePaymentIntent` and `lib/payment.ts`.
    - All three checkouts send only `bookingId`, show the server's amount and currency, and show the server's errors (`PaymentIntentError`).
    - A short payment goes to the booking page.
    - `BookingBalanceCard` on booking detail.
  - Checks passed; see QA outcomes (As3l, 2026-12-04).
  - On request, committed and opened the PRs to `staging`: [api#612](https://github.com/FORHU/fox-passport-republic-api/pull/612) and [app#481](https://github.com/FORHU/fox-passport-republic-app/pull/481). Not merged (As3l, 2026-12-04).
- **Next steps:**
  1. Browser check with Stripe test cards (deliverables.md §4).
  2. Ask the owner for review. api#612 merges before app#481. PRs are merged by hand, never by the agent.
- **Working branches:**
  - library: `docs/As3l-foxpassport-workspace` (pull request: none)
  - `fox-passport-republic-api`: `fix/payment-amount-from-server` (from `origin/staging` `1cc009f`), commit `f408625`, pushed. PR [api#612](https://github.com/FORHU/fox-passport-republic-api/pull/612): Open (Awaiting review), CI passed (Lint, Build & Test; Vercel).
  - `fox-passport-republic-app`: `fix/payment-amount-from-server` (from `origin/staging` `1dbb4b4f`), commit `2a17614b`, pushed. PR [app#481](https://github.com/FORHU/fox-passport-republic-app/pull/481): Open (Awaiting review), CI passed (Lint, Build & Test).
- **PR mode:** `auto` (visibility: `ready`), inherited from the project README
- **Issues:** none; the developer chose not to create one. Follows api#559 / api#561.
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

After api#561, the web pays what the server says the booking is due, shows the server's refusals as they come, and shows what's left to pay on a half-paid booking.

## Affected repositories

- `fox-passport-republic-api`: `create-intent` returns what it charges; the balance endpoint follows the same calculation.
- `fox-passport-republic-app`: checkouts, error messages, Left to pay and Pay the rest.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/As3l/2026-12-04-payment-amount-from-server/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/As3l/2026-12-04-payment-amount-from-server/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/As3l/2026-12-04-payment-amount-from-server/diagrams.md)

## Requirements

- **In scope:**
  - Web event, venue and item checkouts.
  - Booking detail, for a pending half-paid booking.
  - The API `create-intent` response and the balance endpoint.
- **Out of scope:**
  - Mobile.
  - Error codes on the confirm endpoint.
  - Event checkout (`/events/:id/checkout`).

## Acceptance criteria

See [deliverables.md §3](../../deliverables/As3l/2026-12-04-payment-amount-from-server/deliverables.md).

## Testing requirements

- **API:** `pnpm validate`, `validate:rbac`, `lint`, `test`, `build`, with new cases in `tests/booking.payment-total.http.spec.ts`.
- **App:** `pnpm validate`, `lint`, `type-check`, `test`, `build`. Run vitest from an uppercase `C:\` working directory.

## Dependencies and open questions

The web PR depends on the API PR for the `amount`/`currency` fields and the new balance shape.

## Implementation notes

- **Balance endpoint, different from the plan:**
  - Anyone but the owner or an admin still gets **404**, not 403. This is the endpoint's existing rule, which hides whether a booking exists (`assertCanViewBookingPayments`). For event bookings, sales appointees can still read it.
  - It is **not cached** any more. Gear, service and event-checkout payments don't retire the booking cache namespace, so a cached balance could ask someone to pay twice.
- **Web:** checkouts ask for the intent on every arrival, even with a cached `clientSecret`. The server returns the same intent while the amount is unchanged, and this is how checkout learns what it charges.
- **Fixed along the way:** venue checkout only showed its error box once a payment form existed. A first-load refusal now shows as well.
- **Back from 3D Secure,** venue checkout no longer starts a new intent.
- **Local test database:** pending migrations were applied to `foxpassportrepublic_test` on localhost (`prisma migrate deploy`), so the HTTP specs could run.

## QA outcomes

**API (2026-12-04):**

| Check | Result |
|---|---|
| `pnpm validate` | Passed |
| `pnpm validate:rbac` | Passed |
| `tsc --noEmit` | Passed |
| `pnpm build` | Passed |
| `pnpm test` | Passed, 283 files, 3906/3906 |
| `pnpm lint` on changed files | Passed |
| Full `pnpm lint` | Pre-existing failure: 109 `Delete ␍` (CRLF) errors in files this change doesn't touch |

**App (2026-12-04):**

| Check | Result |
|---|---|
| `pnpm validate` | Passed |
| `pnpm lint` | Passed, 0 errors, 86 warnings, all pre-existing |
| `pnpm type-check` | Passed |
| `pnpm build` | Passed |
| `pnpm test` | 1533/1534. The one failure is `permissions.test.ts`, a pre-existing drift (`rewards:manage`, app#475). |

The new tests (`payment.test.ts`, `ItemCheckoutClient.test.tsx`, `BookingBalanceCard.test.tsx`) pass.

**Browser check:** pending.

## Known limitations

- Item bookings have no detail page, so their checkout's "View booking" link goes to `/booking`, and they get no Left to pay card.
- `ItemCheckoutClient` still has no `onSuccess`, as before: confirm runs only on the success page after a redirect.

## Permanent documentation updated
