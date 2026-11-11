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
- **Next steps:**
  1. D0: draft the note listing every response field and endpoint RR-1 removes, from `reward.types.ts` (`GrantResult`), the action responses, `/passport/*` and `/leaderboard/citizens`. Post it on api#298 once rmValdez approves.
  2. D1: `RewardService.grant` pays Tokens only; remove `PassportSvc.awardXP` (`passport.service.ts:164`) and its callers; drop XP, level and rank from `GrantResult` and the action responses.
  3. D2 and D3: a migration setting the Foxer-only `RewardRule` rows inactive; drop the `minLevel` check.
  4. D4 and D5: `VOUCHER_RETURN` plus `src/jobs/voucher-return.job.ts`; Token history endpoint; confirm there is no manual grant path.
  5. D9: run `pnpm validate`, `validate:rbac`, `lint`, `test` and `build`, then `/code-reviewer`.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace` (no PR); `fox-passport-republic-api`: `feat/rr-1-tokens-only-grants` (no upstream yet), clean
- **PR mode:** `auto` (none recorded; default) (visibility: `ready`). The PR to `staging` says `Part of #298`, or `Closes #298` if it merges after Ian's `feat/rr-1-retire-xp-reads`.
- **Issues:** `fox-passport-republic-api#298` (https://github.com/FORHU/fox-passport-republic-api/issues/298), board status `In progress`
- **Blockers and open questions:** none. Ian (eyyannnn) takes D6 to D8 on his own branch. Both branches edit `passport.service.ts`: this branch owns `awardXP` and its callers, and this PR merges first.
- **Last verified:** 2026-11-11

`done` means the acceptance criteria are met and the required verification was performed. If
implementation is finished but checks remain, the task stays `in progress` or `blocked`.

## Objective

Implement the reward side of RR-1 from the canonical rewards spec [xp-and-coins.md](../../../../requirements/xp-and-coins.md) (sections 2, 3, 3.4 and 10): Tokens are the only thing `RewardService.grant` pays, Foxers earn only as citizens, rewards have no level lock, and vouchers that expire unused return their Tokens. The split with Ian and the due dates are in the [rewards-revision task](../../../../tasks/rmValdez/rewards-revision.md) under **RR-1 deliverables**.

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
