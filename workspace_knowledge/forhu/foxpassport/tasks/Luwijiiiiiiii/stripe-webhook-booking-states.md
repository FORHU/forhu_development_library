---
title: Stripe webhook updates bookings for paid, failed and refunded payments (api#362)
status: done
updated: 2026-11-26
created_by: Luwijiiiiiiii
updated_by: [Luwijiiiiiiii]
owner: Luwijiiiiiiii
---

# Stripe webhook updates bookings for paid, failed and refunded payments (api#362)

## Status and resume point

- **State:** done
- **Done so far:** issue `fox-passport-republic-api#362` (the only To-Do ticket assigned to Luwijiiiiiiii) confirmed and moved to board `In progress`; conflict check: api clone 1 commit behind `origin/staging`, none touching payments; branch `fix/stripe-webhook-booking-states` created from `origin/staging` (`06b1906`); webhook traced (see [architecture](../../deliverables/Luwijiiiiiiii/2026-11-25-stripe-webhook-booking-states/architecture.md)); owner chose: full refund does not change the booking status (log for a person instead), test on `dev.foxpassport` (domain back up 2026-11-25) (Luwijiiiiiiii, 2026-11-25)
- **Done so far (cont.):** implemented: `payment_intent.payment_failed` marks the pending payment `failed` (booking stays `pending`), a later success settles `failed` → `paid`; expiry sweep also cancels stale `failed` payments (found in self-review: they would otherwise escape it); success after the sweep logs `[PAYMENT-ATTENTION]`; refunds set `partially_refunded`/`refunded` by amount in `charge.refunded`, `refund.updated`, citizen cancellation and admin retry/resolve (cancellation flow had the same "partial marked refunded" bug); full refund leaves the booking, logs `[PAYMENT-ATTENTION]` when it is still on; the three events wrapped in the idempotency log; `docs/PAYMENTS.md` table. Specs added. Stripe sandbox run with real events (local app on 6012 + `stripe listen`): paid, declined, declined→retried, expired, partial, full, 4 resends, unknown booking all as expected. Checks on branch rebased onto `staging` `66421d4`: lint, validate, validate:rbac, build pass; test 237 files / 3248 passed / 5 skipped. Commit `57cd5be`; PR api#501 (`Closes #362`) opened to `staging`, not merged; results posted on the issue. Owner: QA tests on dev, beyond our scope (Luwijiiiiiiii, 2026-11-25)
- **Done so far (cont.):** CI `Lint, Build & Test` passed on api#501 (3m22s) plus Vercel; mergeable (CLEAN); api#362 moved to `Dev - Done` (Luwijiiiiiiii, 2026-11-25)
- **Done so far (cont.):** the owner merged api#501 into `staging` (2026-11-26 02:17 UTC); api#362 closed (completed) and moved to `Merged at staging` (Luwijiiiiiiii, 2026-11-26)
- **Next steps:** after `staging` reaches `main`, move api#362 to `To QA`; QA tests on dev
- **Working branches:** library: `docs/Luwijiiiiiiii-foxpassport-workspace` (pull request: [library#183](https://github.com/FORHU/forhu_development_library/pull/183), CI green, not merged by us), synced into `staging` by the sync-workspace-knowledge workflow); `fox-passport-republic-api`: `fix/stripe-webhook-booking-states`, pushed, merged into `staging` via api#501
- **PR mode:** `auto` (visibility: `ready`; project README default). Never merge (owner rule).
- **Issues:** `fox-passport-republic-api#362` (https://github.com/FORHU/fox-passport-republic-api/issues/362), closed (merged to staging), board status `Merged at staging`
- **Blockers and open questions:** none. Dev test is QA's (owner, 2026-11-25).
- **Last verified:** 2026-11-26

## Objective

Stripe's webhook keeps bookings and payments correct on its own for paid, failed, expired and refunded (full and partial) payments, and a repeated event changes nothing. Each case is tested and the results posted on the issue.

## Affected repositories

- `fox-passport-republic-api`: webhook dispatch, `PaymentSvc`, `RefundSvc`, specs, `docs/PAYMENTS.md`.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Luwijiiiiiiii/2026-11-25-stripe-webhook-booking-states/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Luwijiiiiiiii/2026-11-25-stripe-webhook-booking-states/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Luwijiiiiiiii/2026-11-25-stripe-webhook-booking-states/diagrams.md)

## Requirements

- **In scope:** `payment_intent.succeeded`, `payment_intent.payment_failed`, `checkout.session.expired`, `charge.refunded`, `refund.updated`; idempotency of those.
- **Out of scope:** `account.updated`, disputes, payouts, Central Payment invoice refund logic.

## Acceptance criteria

See [`deliverables.md`](../../deliverables/Luwijiiiiiiii/2026-11-25-stripe-webhook-booking-states/deliverables.md) section 3 (AC-1 to AC-6) and the issue.

## Testing requirements

`pnpm validate`, `validate:rbac`, `lint`, `test`, `build`; Stripe CLI run of each case.

## Dependencies and open questions

None open. Decisions: full refund leaves the booking status alone; expired needs no code change.
