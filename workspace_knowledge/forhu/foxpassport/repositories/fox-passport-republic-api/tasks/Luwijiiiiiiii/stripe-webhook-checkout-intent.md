---
title: Stripe webhook acknowledges Checkout payment intents (api#413)
status: done
updated: 2026-12-02
created_by: Luwijiiiiiiii
updated_by: []
owner: Luwijiiiiiiii
---

# Stripe webhook acknowledges Checkout payment intents (api#413)

## Status and resume point

- **State:** done: PR api#415 merged to `staging` 2026-11-23; issue closed and card moved to `Merged at staging` (Luwijiiiiiiii, 2026-12-02)
- **Done so far:** picked api#413 after #365/#366 were closed; board To-Do → `In progress`; branch `fix/stripe-webhook-checkout-intent` from `origin/staging` `c5001df`; early return in `settleSucceededIntent` for intents without `metadata.bookingId`; three new spec cases, spec 12 passed (Luwijiiiiiiii, 2026-11-20). Five checks passed (see QA outcomes); `/code-reviewer` passed, no blockers (comment now also names the booking/event change price-difference intents, which hit the same 400); committed `122d54c`, pushed, opened [PR #415](https://github.com/FORHU/fox-passport-republic-api/pull/415) (`Closes #413`); CI `Lint, Build & Test` passed (4m42s), Vercel passed; board → `Dev - Done` (Luwijiiiiiiii, 2026-11-20)
- **Next steps:**
  1. Review and merge of PR #415 (team lead); then close #413 and move it to `To QA`.
  2. After delivery to `main` (dev deploys from `main`): make a Checkout payment on dev and confirm the delivery shows 200.
- **Working branches:** library: `docs/Luwijiiiiiiii-foxpassport-workspace` (library [PR #167](https://github.com/FORHU/forhu_development_library/pull/167) merged into `staging` 2026-11-20 10:00 UTC); `fox-passport-republic-api`: `fix/stripe-webhook-checkout-intent` (PR #415, open, CI passed), committed and pushed
- **PR mode:** `auto` (visibility: `ready`; project README)
- **Issues:** `fox-passport-republic-api#413` (https://github.com/FORHU/fox-passport-republic-api/issues/413), closed (merged to staging), board `Merged at staging`
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-02

## Objective

Stripe Checkout payment intents have no `metadata.bookingId`, so `payment_intent.succeeded` answered 400 and Stripe retried for 3 days. Acknowledge them with 200 and change nothing; `checkout.session.completed` already settles them.

## Affected repositories

- `fox-passport-republic-api`: `PaymentSvc.settleSucceededIntent` and its spec.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Luwijiiiiiiii/2026-11-20-stripe-webhook-checkout-intent/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Luwijiiiiiiii/2026-11-20-stripe-webhook-checkout-intent/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Luwijiiiiiiii/2026-11-20-stripe-webhook-checkout-intent/diagrams.md)

## Requirements

- **In scope:** the `payment_intent.succeeded` path for intents without `bookingId`.
- **Out of scope:** `checkout.session.completed` handling; Gap 10 (PHP/USD balance).

## Acceptance criteria

See [deliverables.md](../../deliverables/Luwijiiiiiiii/2026-11-20-stripe-webhook-checkout-intent/deliverables.md#acceptance-criteria).

## Testing requirements

`pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`.

## QA outcomes

- `tests/payment/settle-succeeded-intent.spec.ts`: 12 passed (2026-11-20).
- `pnpm validate` passed; `pnpm validate:rbac` passed; `pnpm lint` passed; `pnpm build` passed (2026-11-20).
- `pnpm test`: passed, 209 files, 2869 tests, 5 skipped (2026-11-20). The first two runs failed for local reasons, not this change: Docker was off (no test Postgres/Redis), then the local `foxpassportrepublic_test` was missing two `staging` migrations (`20261119100000_add_line_attention_since`, `20261119120000_add_proposal_delta_payment`), applied with `prisma migrate deploy`.
- PR #415 CI: `Lint, Build & Test` passed, Vercel passed (2026-11-20).

## Known limitations

- The dev Dashboard check needs the fix on `main`.

## Permanent documentation updated

- None yet.
