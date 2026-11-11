---
title: RR-1 Tokens-only grants (retire XP, levels and ranks on the reward side)
status: active
updated: 2026-11-11
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# RR-1 Tokens-only grants (retire XP, levels and ranks on the reward side)

## Status and resume point

- **State:** in progress
- **Done so far:**
  - Branch created from `origin/staging` `9f742f3`. api#298 moved to `In progress` on board #29. (rmValdez, 2026-11-11)
  - D0: contract note posted on api#298. (rmValdez, 2026-11-11)
  - D1 and D3, uncommitted: `RewardService.grant` and `reverse` pay and reverse Tokens only, and ledger rows record `xp: 0`. `GrantRewardResult` is `{ coinsAwarded, isIdempotentReplay? }`. The wallet drops `level`, `rank` and `history[].xp`; the catalog drops `minLevel` and `levelQualified`; redeem has no level check. Every direct `awardXP` and `OrganizerXpService` call is removed (achievement, admin approvals, asset, service and venue bookings, event completion, check-ins, investment, venue upload). Badges and specialization checks next to those calls are kept. Helpful votes and Foxer posts paid XP only, so their grant calls were removed. `awardXP` and `organizer-xp.service.ts` are left uncalled (`@deprecated`), to be deleted with Ian's rank removal. (rmValdez, 2026-11-11)
    - Checks: validate, validate:rbac, lint, build pass; test 146 files, 1906 passed, against a throwaway Postgres 16 (`postgres:16` on port 55432, `prisma migrate deploy`). Without it, about 30 database specs fail on `foxpassport_dev_test does not exist`.
    - Side effects of stopping `awardXP`: no more level-based perks, rank badges, rank-up Coins, or the Venue "District Champion" and "Grand Mayor" level badges. The perks question is open with the owner.
- **Next steps:**
  1. D2: a migration setting the Foxer-only `RewardRule` rows inactive (review the SQL first).
  2. D4 and D5: `VOUCHER_RETURN` plus `src/jobs/voucher-return.job.ts`; Token history endpoint; confirm there is no manual grant path.
  3. D9: rerun the five checks, then `/code-reviewer`, commit, and open the PR to `staging` (`Part of #298`).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace` (PRs [#134](https://github.com/FORHU/forhu_development_library/pull/134) and [#135](https://github.com/FORHU/forhu_development_library/pull/135) merged to `staging` 2026-11-11); `fox-passport-republic-api`: `feat/rr-1-tokens-only-grants` (no upstream yet), uncommitted D1 and D3 changes (22 files)
- **PR mode:** `auto` (none recorded; default) (visibility: `ready`). The PR to `staging` says `Part of #298`, or `Closes #298` if it merges after Ian's `feat/rr-1-retire-xp-reads`.
- **Issues:** `fox-passport-republic-api#298` (https://github.com/FORHU/fox-passport-republic-api/issues/298), board status `In progress`
- **Blockers and open questions:** none. Ian (eyyannnn) takes D6 to D8 on his own branch. Both branches edit `passport.service.ts`: this branch owns `awardXP` and its callers, and this PR merges first.
- **Last verified:** 2026-11-11

`done` means the acceptance criteria are met and the required verification was performed. If
implementation is finished but checks remain, the task stays `in progress` or `blocked`.

## Objective

Implement the reward side of RR-1 from the canonical rewards spec [xp-and-coins.md](../../../../requirements/xp-and-coins.md) (sections 2, 3, 3.4 and 10): Tokens are the only thing `RewardService.grant` pays, Foxers earn only as citizens, rewards have no level lock, and vouchers that expire unused return their Tokens. The split with Ian and the due dates are in the [rewards revision deliverables](../../../../deliverables/2026-11-11-rewards-revision/deliverables.md).

## Affected repositories

- `fox-passport-republic-api`: reward service, ledger, action endpoints, a migration and a nightly job

## Requirements

- **In scope:** D0 to D5 and D9 from the RR-1 deliverables: the contract note, Tokens-only grants and action responses, Foxer-only rules set inactive, no `minLevel` check, `VOUCHER_RETURN` with the nightly return job, the Token history endpoint, and the no-manual-grant check.
- **Out of scope:** passport, profile and feed read responses, the citizen leaderboard removal and Foxer Score Trust (Ian, D6 to D8); Paws (RR-2); specialties (RR-3); milestones and challenges (RR-6). `PassportPath` XP and level data stays in the database.

## Acceptance criteria

From api#298, the parts this branch owns:

- No action grants XP; no action response exposes XP, level or rank.
- Rewards redeem without a level check.
- Foxer-only actions pay no Tokens; citizen actions by a Foxer still do.
- A voucher that expired unused returns its Tokens once; re-running the job pays nothing more.
- Existing XP data is untouched in the database.

## Testing requirements

`pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test` and `pnpm build`, each reported as passed, failed, pre-existing failure or blocked. Unit tests for: grant results without XP, inactive Foxer rules, redeem without `minLevel`, and the voucher return job's idempotency. Review the generated migration SQL before applying it.
