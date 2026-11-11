---
title: RR-1 (Ian's part): retire XP, level and rank from the read APIs
status: active
updated: 2026-11-11
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# RR-1 (Ian's part): retire XP, level and rank from the read APIs

## Status and resume point

- **State:** in review. D6, D7 and D8 are done and pushed on `feat/rr-1-retire-xp-reads`; PR [#308](https://github.com/FORHU/fox-passport-republic-api/pull/308) to `staging` is open (`Part of #298`), waiting on CI and the owner. Local checks: `validate`, `validate:rbac`, `lint`, `build` passed; `pnpm test` pre-existing/blocked (no test database; 9 failed, 1718 passed, 194 skipped, same 9 failures as clean `staging`). `/code-reviewer` run: no blockers, one fix applied (kept the path name on feed and profile reads). (eyyannnn, 2026-11-11)
- **Done so far:**
  - Started the task: read the repo rules (`AGENTS.md`), the issue, rmValdez's D0 contract note, and checked the library-update gate (all three updates acknowledged). `staging` already has rmValdez's RR-1 PR [#307](https://github.com/FORHU/fox-passport-republic-api/pull/307) (grants and rewards: D1 to D5). (eyyannnn, 2026-11-11)
  - **D7 done locally (2026-11-11):** removed `GET /leaderboard/citizens` (route, controller, service, repository methods, types, and the citizen block of `tests/leaderboards.spec.ts`) and `GET /passport/leaderboard` (route, controller, `PassportSvc.getLeaderboard`, `PassportRepo.findAllWithPaths`). The Foxer leaderboard is untouched, including its `rankTitle` (that is rmValdez's RR-2 A2). (eyyannnn, 2026-11-11)
  - **D8 done locally (2026-11-11):** `calculateTrustScore(isIdentityVerified)` returns 5 or 0; `getTrustFactors` returns only `isVerified`; `foxerLevel` removed from the operational metrics; specs updated. (eyyannnn, 2026-11-11)
  - Checked on the branch: `tsc --noEmit` clean, `pnpm validate` and `validate:rbac` pass, `leaderboards`, `foxer-score` and `foxer-reputation-place` specs pass (23 of 23). `lint` and the full `pnpm test` not run yet. (eyyannnn, 2026-11-11)
- **Next steps:**
  1. **D6** (mapped): `PassportSvc.withRanks` and the paths returned by `upsertPassport` (level, currentXP, totalXP, rank) for `GET /passport/me` and `/:userId`; the author select in `modules/feed/feed.repository.ts` (paths: level, totalXP); the profile select in `modules/users/users.repository.ts` (paths: level, currentXP, totalXP); the appointment payload in `modules/appointment/appointment.service.ts` (~line 501, level and totalXP). Then stop using `rank.service.ts` and `level-recompute.ts` in read paths and fix the specs that assert these fields. Perks that unlock by level are an open owner question: leave the perk reads as they are.
  2. Run the five repo checks (`validate`, `validate:rbac`, `lint`, `test`, `build`), `/code-reviewer`, then PR to `staging` saying `Part of #298` (the second RR-1 PR to merge says `Closes #298`).
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; API: `feat/rr-1-retire-xp-reads` (from `origin/staging` `8ac2413`, clean, not pushed).
- **PR mode:** inherits from the project README (`auto`).
- **Issues:** `fox-passport-republic-api#298` (https://github.com/FORHU/fox-passport-republic-api/issues/298), shared with rmValdez, board status `In progress` (already).
- **Blockers and open questions:** none. Due Thu 12 (D6 to D8). Mobile E1 (mobile#373) waits on this contract and I1.
- **Last verified:** 2026-11-11 (branch created; nothing run).

## Objective

Remove level, rank and XP from every read API a client uses: passport, profile, feed authors, leaderboards. The XP data stays in the database, hidden. rmValdez's RR-1 PR covers grants, rewards and the catalog.

## Affected repositories

- `fox-passport-republic-api`: passport, leaderboard, feed, foxer-score modules.

## Requirements

- **In scope:** D6, D7, D8 from the [deliverables plan](../../../../deliverables/2026-11-11-rewards-revision/deliverables.md); the contract in rmValdez's note on api#298 (removed endpoints and fields).
- **Out of scope:** `RewardService` and the catalog (rmValdez, merged), Paws and leaderboard row fields (RR-2, rmValdez), specialties (RR-3, my next task), deleting XP data or columns.

## Acceptance criteria

- No response from passport, profile, feed or the Foxer leaderboard contains `level`, `rank`, `rankTitle`, `totalXP`, `currentXP` or `requiredXP`.
- `GET /leaderboard/citizens` and `GET /passport/leaderboard` are gone; `GET /leaderboard/foxers` works.
- Foxer Score's Trust part comes only from verified identity.
- No remaining caller of `rank.service.ts` or `level-recompute.ts` in a read path.

## Testing requirements

`pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test` (against a real test database; without one about 30 database specs fail, see the plan), `pnpm build`, each reported as passed, failed, pre-existing or blocked. Update or remove the specs that assert the removed fields (`tests/rank.spec.ts` and the leaderboard specs).

## Dependencies and open questions

- rmValdez's RR-2 (Paws and row fields) and my RR-3 (specialties) land separately; the Foxer leaderboard keeps working in between.
- Merge order: rmValdez's RR-1 PR first (done, #307), then this one.

## Implementation notes

Files found so far that mention XP, level or rank: `modules/passport/{passport.service,passport.repository,rank.service,level-recompute}.ts`, `modules/leaderboard/{leaderboard.service,leaderboard.repository,leaderboard.types}.ts`, `modules/feed/feed.repository.ts`, `modules/foxer-score/{foxer-score.service,foxer-score.repository}.ts`, `modules/users/users.repository.ts`, plus appointment and calendar files to check. Pending: not yet read in detail.

## QA outcomes

None yet.

## Known limitations

None yet.

## Permanent documentation updated

None yet.
