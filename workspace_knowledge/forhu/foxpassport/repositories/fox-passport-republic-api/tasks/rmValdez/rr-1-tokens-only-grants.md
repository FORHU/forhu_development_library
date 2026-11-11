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
  - D1 and D3 committed locally (`e2ac24b`); API `origin/staging` merged (`2510854`, clean, including `admin.service.ts`). D2 committed locally (`655c566`): migration `20261111120000_deactivate_foxer_only_reward_rules` sets `five_star_review` inactive (the only rule paid to Foxers; checked on a fresh database), plus a test that an inactive rule pays nothing. (rmValdez, 2026-11-11)
    - Checks after the merge: validate, validate:rbac, lint, build pass; test 149 files, 1920 passed, 3 failed. The 3 (`auth.rate-limit.spec.ts` x2, `better-auth.brute.spec.ts` x1) fail the same way on clean `origin/staging`: pre-existing, most likely from api PR #305 (relaxed login limits, eyyannnn). Not from RR-1.
  - `/code-reviewer`: warn. Merge blocker found: web `RewardsStoreModal.tsx:129-131` (`item.levelQualified ?? userLevel >= item.minLevel`) would lock every reward once the API stops sending those fields; `RewardsWalletView.tsx` would show "Citizen Level undefined". Mobile falls back to defaults and is safe. Pushed and opened [api PR #307](https://github.com/FORHU/fox-passport-republic-api/pull/307) to `staging` (`Part of #298`), marked "don't merge before the web store fix". (rmValdez, 2026-11-11)
    - CI on #307: `Lint, Build & Test` FAILED, on the same 3 tests (`auth.rate-limit.spec.ts` x2, `better-auth.brute.spec.ts` x1). `staging`'s own CI fails identically since api PR #305 (`8c94e49`, relaxed login limits, eyyannnn). Pre-existing, not from RR-1, but it blocks the merge until those tests match the new limits.
    - Fixed in #307 at rmValdez's choice (`f44018c`, test-only): the account-budget tests spend 30 failures and the brute-force run uses 30 bad passwords. Local full suite: 149 files, 1924 passed.
  - [api PR #307](https://github.com/FORHU/fox-passport-republic-api/pull/307) merged to `staging` 2026-11-11 04:51 UTC (CI green; `staging` CI green again at `8ac2413`). app PR #282 merged 05:11, so the order was reversed for 20 minutes; dev deploys only from `main`, so no one saw it. #298 stays open (D4, D5 and Ian's D6 to D8 remain). (rmValdez, 2026-11-11)
  - D4 on branch `feat/rr-1-voucher-return` (from `staging` `8ac2413`), committed locally (`5da958a`): `VOUCHER_RETURN` enum value (migration `20261111130000_add_voucher_return_lifecycle_type`, enum only); `RewardRepo.findExpiredUnusedRedemptions` and `recordVoucherReturn` (claims `CoinRedemption` completed -> returned and writes the return row in one transaction, `reversalOf` = the REDEMPTION row); `RewardService.returnExpiredVouchers`; nightly job `src/jobs/voucher-return.job.ts` (01:30), registered in `server.ts`. Integration test `tests/voucher-return.integration.test.ts` (returned once, re-run pays nothing, used voucher kept). Checks: validate, validate:rbac, lint, build pass; test 150 files, 1927 passed (throwaway Postgres 16). (rmValdez, 2026-11-11)
  - D5, no-manual-grant check: confirmed. The only Token writes are rule grants, achievement tiers, redemption, release, reversal and voucher return; `/rewards/redeem` is the only writing reward route; the rank-up Coins inside `awardXP` are unreachable. (rmValdez, 2026-11-11)
  - D5 history (`49e4608`): `GET /rewards/me` is the Token history; release and reversal rows now carry their grant's `refType`/`refId` (`action` stays on grants only, so clients keep labelling lifecycle rows by reason). Checks: validate, validate:rbac, lint, build pass; test 150 files, 1928 passed. Pushed; [api PR #310](https://github.com/FORHU/fox-passport-republic-api/pull/310) open to `staging` (`Part of #298`). (rmValdez, 2026-11-11)
    - Found for web (RR-4 J2 rest): the wallet's history type union (`EARNED`/`REVERSED`/`REDEMPTION`/`RELEASED`) doesn't match the API's `type: grant | lifecycle` plus `lifecycleType`. It predates RR-1.
- **Next steps:**
  0. Get api PR #310 reviewed and merged. rmValdez's RR-1 part (D0 to D5) is then complete; #298 stays open for Ian's D6 to D8.
  1. (done) Web store fix first (RR-4 J1/J2, app#279): drop the level lock in `RewardsStoreModal.tsx` and the level/rank in `RewardsWalletView.tsx`, PR to app `staging`; it merges before api #307.
  2. D4: `VOUCHER_RETURN` in `RewardLifecycleType` (migration), and `src/jobs/voucher-return.job.ts` returning the Token price of a `CoinRedemption` voucher that expired unused, once per voucher.
  3. D5: Token history endpoint; confirm no manual grant path. D4 and D5 go in a follow-up PR (`Part of #298`).
  4. Tell Ian the 3 auth tests from his PR #305 were fixed in #307 (`f44018c`).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace` (PRs [#134](https://github.com/FORHU/forhu_development_library/pull/134) and [#135](https://github.com/FORHU/forhu_development_library/pull/135) merged to `staging` 2026-11-11); `fox-passport-republic-api`: `feat/rr-1-tokens-only-grants` (no upstream yet), D1 to D3 merged to `staging` (PR #307); D4 and D5 go on a new branch from `staging`
- **PR mode:** `auto` (none recorded; default) (visibility: `ready`). The PR to `staging` says `Part of #298`, or `Closes #298` if it merges after Ian's `feat/rr-1-retire-xp-reads`.
- **Issues:** `fox-passport-republic-api#298` (https://github.com/FORHU/fox-passport-republic-api/issues/298), board status `In progress`; PR #307 (`Part of #298`)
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
