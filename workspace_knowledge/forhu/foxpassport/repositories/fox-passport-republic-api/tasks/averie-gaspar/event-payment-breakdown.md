---
title: Event payment breakdown — EventFoxer commission, FoxPassport fee per category, processing fee
status: active
updated: 2026-11-10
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
  - Shared task list moved to [event-payment-breakdown-tasks.md](../../requirements/event-payment-breakdown-tasks.md) (averie-gaspar, 2026-11-06)
  - **T1 done and verified** (averie-gaspar, 2026-11-09):
    - committed and pushed (`4d54b19`, `d0fa100`); `staging` merged in (4 commits, clean);
    - migration renamed to `20261109120000_add_event_payment_breakdown` so it sorts after `staging`'s
      `20261106160000` and `20261107120000`; its SQL re-checked against a schema diff from `staging` (identical);
    - local Postgres + Redis started (`docker compose up -d postgres redis`). This machine had no FoxPassport
      database before, so nothing existed to lose; baseline backup at `C:\Users\USER\foxpassport-backup-2026-11-09-baseline.dump`;
    - `foxpassportrepublic_test` + `.env.test.local` created; all 125 migrations applied to it and to the dev database;
    - dev database seeded (150 users, 20 EventFoxers, 88 templates); backfill dry run: 20 examined, 0 to set
      (seed templates have no `hostMarkupPct`), so the real run would change nothing and wasn't run;
    - backfill refactored to `backfillEventFoxerCommission({ dryRun, onlyUserIds })` with a database
      integration spec for the write path.
  - `gh` given the `project` scope; #264 added to board 29 as `In progress` (averie-gaspar, 2026-11-09)
  - **T2:** T2.1 `PROCESSING_FEE_PERCENT` (validated at startup, `src/utils/percent-env.ts` + spec) and T2.3
    `.env.example` done; T2.2 moved into T6.2/T12.1 with a caller map in the task list; all five checks pass
    (135 files, 1,763 tests). Uncommitted on `feat/event-payment-breakdown` (averie-gaspar, 2026-11-09)
  - **T3 done:** `event_item` fee rules by item type and listing category, default-rule migration
    `20261109130000_add_default_event_item_fee_rule` + seeder, one-query resolver
    `PricingSvc.resolveEventItemFeeRates`; migration applied to test and dev (dev backed up first, data unchanged);
    all five checks pass (136 files, 1,778 tests). Uncommitted (averie-gaspar, 2026-11-09)
  - `/code-review` on T2 + T3: 9 findings; 8 fixed, 1 kept by design (`PROCESSING_FEE_PERCENT` startup check).
    All five checks pass again (136 files, 1,780 tests). Uncommitted (averie-gaspar, 2026-11-09)
  - T1 merged to `staging` via PR #271 (#270 closed); T2 + T3 merged via PR #276. Local `staging` pulled at
    `e32c6fa`; it has the reviewed T3 code, and the local databases are up to date (averie-gaspar, 2026-11-09)
  - **T4 done:** `PricingSvc.calculateEventBreakdown` + pure `event-breakdown.ts`; worked example gives 17,750;
    all five checks pass (140 files, 1,838 tests). Uncommitted on `feat/event-payment-t4-pricing`
    (averie-gaspar, 2026-11-09)
  - `/code-review` on T4: 9 findings, all fixed; all five checks pass again (140 files, 1,847 tests). Uncommitted
    (averie-gaspar, 2026-11-09)
  - T4 merged to `staging` via PR #280 (averie-gaspar, 2026-11-09)
  - **T5 done:** `GET`/`PUT /v1/profile/commission`; booked Events keep their rate (Q11 assumption); audit entry;
    all five checks pass (142 files, 1,873 tests). Uncommitted on `feat/event-payment-t5-commission-rate`
    (averie-gaspar, 2026-11-09)
  - Owner decisions (2026-11-09): T6 ships with T7–T9 + T12.1 as one switch-over, so the price shown always equals
    the price charged; an approved venue affiliation's agreed price counts as the Mayor's own price
  - T5 changes stashed (`git stash list`: "T5 commission rate ...") to keep them in their own PR
  - **Switch-over done:** T6, T7, T8.1/T8.2, T9, T12.1/T12.2 on `feat/event-payment-switchover`; worked example gives
    17,750 end to end on the test database; all five checks pass (141 files, 1,848 tests). Uncommitted
    (averie-gaspar, 2026-11-09)
  - `/code-reviewer` on both (averie-gaspar, 2026-11-09). Switch-over fixes: control characters from PowerShell
    edits removed; checkout no longer charges excluded items (`included: true`); a template that can't be priced
    shows with `price: null` instead of failing the page (`withBreakdownsForDisplay`). T5 fixes: saving the rate
    clears the template cache; the kept-Events list is capped at 100. Both pass all five checks (switch-over 141
    files, 1,851 tests; T5 142 files, 1,874 tests). Ready to commit.
  - T5 now lives in a worktree, `active_workspace/fox-passport-republic-api-t5` (its stash is applied there and kept
    as a backup)
  - Owner chose one branch for T5 + the switch-over: `feat/event-payment-t5-t9`, commit `102d17f`, pushed. All five
    checks pass on the combined code (143 files, 1,878 tests) (averie-gaspar, 2026-11-09)
  - PR #282 (T5–T9, T12.1/T12.2) merged to `staging` (2026-11-09)
  - **T10, T12.3, T13, T14 done** on `feat/event-payment-t10-t14` from `staging` `5a93126`; refunds follow each
    Foxer's policy % on the whole line (owner decision 2026-11-10); all five checks pass (148 files, 1,910 tests).
    Uncommitted (averie-gaspar, 2026-11-10)
  - Teammate migrations `20261109140000`/`20261109140100` (legacy supply roles → providerFoxer; they delete and drop
    data) applied to the test database only. The dev database is waiting on the owner's OK.
- **Next steps:**
  1. Commit and push `feat/event-payment-t10-t14`, open its PR to `staging` (`Part of #264`).
  2. Decide whether to apply the two teammate migrations to the dev database (backup first).
  3. Clean up: `git stash drop` and `git worktree remove --force ../fox-passport-republic-api-t5` (T5 is merged in
     #282). Old branches are kept (never delete branches).
  4. Open question from review: checkout charges only `pending` venue rows, so a matched (`approved`) venue is never
     charged but is still paid (predates #264).
  5. T15 leftovers, T16 docs, T17 final PR with `Closes #264`. Blocked: T8.3 (Q9), T11 (Q5).
  6. Acknowledge the two library updates from `staging`.
- **Working branches:** library: `docs/averie-gaspar-foxpassport-workspace` (saved and pushed by the mid-task
  checkpoint of 2026-11-10, no library PR); `fox-passport-republic-api`: `feat/event-payment-t10-t14` (7 source files +
  2 new tests uncommitted, from `staging` `5a93126`)
- **Issues:** `fox-passport-republic-api#264` (https://github.com/FORHU/fox-passport-republic-api/issues/264), open; board 29 (FoxPassport) status `In progress`
- **Blockers and open questions:** Q4, Q5, Q6, Q7, Q9, Q11, Q12 (plan §6). Q1 no longer blocks: T3 supports both answers.
- **Last verified:** 2026-11-10, on `feat/event-payment-t10-t14` (uncommitted, from `staging` `5a93126`): all five
  checks pass, 148 files, 1,910 tests (see [QA outcomes](#qa-outcomes))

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

T1, on `feat/event-payment-breakdown` `d0fa100`, after merging `staging` `f25601a` (2026-11-09):

| Check | Result |
|---|---|
| `pnpm validate` | **Passed** |
| `pnpm validate:rbac` | **Passed** |
| `pnpm lint` | **Passed** |
| `pnpm build` | **Passed** |
| `pnpm test` | **Passed**: 134 files, 1,759 tests (5 skipped), against `foxpassportrepublic_test` via `.env.test.local` (no fallback to the dev database) |
| Migration on the test and dev databases | **Passed**: all 125 applied, `migrate status` up to date; the 22 new columns checked in `information_schema` (types, nullability, defaults) |
| Migration SQL vs schema diff from `staging` | **Identical** |
| Backfill dry run (dev, seeded) | **Passed**: 20 EventFoxers examined, 0 to set, 0 failed; nothing written |
| Backfill write path | **Passed**: `backfill-eventfoxer-commission.integration.test.ts` (3) on the test database, scoped to its own users, cleaned up |
| Dev data afterwards | Unchanged: 150 users, 88 templates, 0 non-zero rates |

## Known limitations

- The seed data never sets `hostMarkupPct`, so on this machine the backfill has nothing to set. Its write
  path is covered by the integration spec, not by real data. On a shared or production database, run
  `--dry-run` first and review the report.

## Permanent documentation updated

- [event-payment-breakdown-plan.md](../../requirements/event-payment-breakdown-plan.md) (created 2026-11-06)
- [event-payment-breakdown-tasks.md](../../requirements/event-payment-breakdown-tasks.md) (created 2026-11-06)
