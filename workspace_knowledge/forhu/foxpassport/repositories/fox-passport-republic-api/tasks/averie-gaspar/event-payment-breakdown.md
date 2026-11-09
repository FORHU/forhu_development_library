---
title: Event payment breakdown — EventFoxer commission, FoxPassport fee per category, processing fee
status: active
updated: 2026-11-06
created_by: averie-gaspar
updated_by: []
owner: averie-gaspar
---

# Event payment breakdown — EventFoxer commission, FoxPassport fee per category, processing fee

Saved as `workspace_knowledge/forhu/foxpassport/repositories/fox-passport-republic-api/tasks/averie-gaspar/event-payment-breakdown.md`.

## Status and resume point

- **State:** in progress
- **Done so far:**
  - Plan written; commission model confirmed: one rate per EventFoxer, FoxPassport fee per category set by the admin (averie-gaspar, 2026-11-06)
  - Q13 answered: the rate goes on `users`. Q14 answered: the backfill uses the most-used `hostMarkupPct` (averie-gaspar, 2026-11-06)
  - Issue #264 created; branch `feat/event-payment-breakdown` created from `origin/staging` `a1ee281` (averie-gaspar, 2026-11-06)
  - **T1 done in code:** schema, migration `20261106120000_add_event_payment_breakdown`, backfill tool and spec. Not applied to any database (averie-gaspar, 2026-11-06)
  - Shared task list moved to [event-payment-breakdown-tasks.md](../../requirements/event-payment-breakdown-tasks.md) (averie-gaspar, 2026-11-06)
- **Next steps:**
  1. Start Docker (Postgres + Redis), create `foxpassportrepublic_test` and `.env.test.local`, then rerun `pnpm test` so T1's test result isn't blocked.
  2. Apply the migration locally (`prisma migrate deploy`) and run the backfill with `--dry-run`.
  3. Add #264 to board 29 as `In progress` (needs `gh auth refresh -s project`).
  4. T2–T4: config, fee rules, pricing function.
  5. Acknowledge the two library updates from `staging` (per-developer folders; XP & Coins rollout).
- **Working branches:** library: `docs/averie-gaspar-foxpassport-workspace`, merged with `staging` (`7fc9e6a`)
  and already on `staging` through `dfd8dd9` "Sync docs/averie-gaspar-foxpassport-workspace into staging"
  (no pull request);
  `fox-passport-republic-api`: `feat/event-payment-breakdown` (from `staging` `a1ee281`; uncommitted T1 changes, not pushed)
- **Issues:** `fox-passport-republic-api#264` (https://github.com/FORHU/fox-passport-republic-api/issues/264), not on the board yet (gh lacks the `project` scope)
- **Blockers and open questions:** Q1, Q4, Q5, Q6, Q7, Q9, Q11, Q12 (plan §6). `pnpm test` is blocked locally: no Postgres or Redis running.
- **Last verified:** 2026-11-06, on `feat/event-payment-breakdown` (see [QA outcomes](#qa-outcomes))

## Objective

Price every Event as Foxer prices + the EventFoxer's commission + a FoxPassport fee per category +
a 3% processing fee. Show the client every line. Charge the client before the Event, pay Foxers and
the EventFoxer after it, and refund everything on cancellation. This also fixes the places where the
current code disagrees with itself (fee charged on commission, three fee sources, the 1% → 100% unit bug).

## Affected repositories

- `fox-passport-republic-api`: all changes. Web and mobile only consume the new breakdown response;
  their changes belong in separate tasks.

## Requirements

- Plan: [event-payment-breakdown-plan.md](../../requirements/event-payment-breakdown-plan.md)
- Task list, module by module: [event-payment-breakdown-tasks.md](../../requirements/event-payment-breakdown-tasks.md)
- **In scope:** event pricing for template bookings, event requests, Matches and Central Payment event
  checkout; the EventFoxer commission rate; FoxPassport fee per category; processing fee; payouts and
  refunds for Event bookings.
- **Out of scope:** vouchers and discounts (D11); web and mobile UI; direct single-provider asset,
  service and venue bookings (Q12); sponsorship payouts (Q8).

## Acceptance criteria

- The plan's worked example produces exactly 10,000 / 5,000 / 1,500 / 800 / 450 / **17,750** through every event pricing path.
- The FoxPassport fee is never charged on commission, and comes only from `PlatformFeeConfig`.
- A fee configured as 1% is charged as 1%.
- One EventFoxer rate applies to all their Events; a booked Event's price never changes after a rate change.
- The client response shows each line and the total.
- Foxers receive their full price and the EventFoxer their commission, only after the booking is `completed`.
- Cancelling before payout refunds the full client total.
- All 5 repo checks pass.

## Testing requirements

The T15 specs in the task list, plus the 5 repo checks. Database-backed specs need Postgres, Redis, and a
`*_test` database in `.env.test.local`.

## Dependencies and open questions

See the plan §6 and the **Blocked by** column in the task list.

## Implementation notes

- T1's migration was generated with `prisma migrate diff --from-schema <staging schema> --to-schema prisma/schema --script`,
  which needs no database, so `migrate dev` (which can reset the database) was never run.
- `PayoutSvc.createPayoutsForEventBooking` already pays event items at booking completion. On `staging`,
  `allocatePayouts` only settles sponsorships.
- Each booking from a template creates its own Event and its own supplier transactions
  (`booking.service.ts:1438`, `event-transaction.service.ts:57`). This is why Q9 matters.

## QA outcomes

T1, on `feat/event-payment-breakdown` (2026-11-06):

| Check | Result |
|---|---|
| `pnpm validate` | **Passed** (279 files) |
| `pnpm validate:rbac` | **Passed** (no banned guards; the existing list of 178 authenticated routes without `requirePermission` is a warning that predates this task, and no routes were added) |
| `pnpm lint` | **Passed** |
| `pnpm build` | **Passed** (Prisma generate + tsc, including `tools/`) |
| `pnpm test` | **Blocked**: 104 files / 1,547 tests passed, 27 files / 9 tests failed, all on `ECONNREFUSED` (Docker not running, so no Postgres on 5433 or Redis on 6378). No `P2022` (missing column) errors. |
| New + related specs | **Passed**: `backfill-eventfoxer-commission.spec.ts` (7) and `migrations.schema-coverage.spec.ts` (3) |
| Migration applied to a database | **Not run** (no database available) |

## Known limitations

- The T1 migration hasn't been applied to any database yet, and the backfill hasn't been run.

## Permanent documentation updated

- [event-payment-breakdown-plan.md](../../requirements/event-payment-breakdown-plan.md) (created 2026-11-06)
- [event-payment-breakdown-tasks.md](../../requirements/event-payment-breakdown-tasks.md) (created 2026-11-06)
