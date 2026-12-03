---
title: Switch the level curve to the proposed gentler curve
status: archived
updated: 2026-12-03
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Switch the level curve to the proposed gentler curve

## Status and resume point

- **Closed 2026-12-03 (eyyannnn):** done: the curve is merged into `staging` (api#254, issue #252 closed). Not done: `tools/recompute-levels.ts --apply` was never run, and the rewards revision has since retired XP and levels, so it is not needed.
- **State:** merged into `staging` (PR #254, issue #252 closed 2026-11-06). `--apply` not run anywhere. Mobile PR #342 (the app's copy of the curve) must be merged now, or the citizen Passport disagrees with the server.
- **Done so far (eyyannnn, 2026-11-06):**
  - Pinned the exact rule by computing it against the spec table: the cost of level `i` is `round(250 × 1.12^(min(i,25) − 1))`. It matches levels 2, 3, 5, 10, 15, 20, 30, 40 and 50 exactly; the uncapped formula gives 53,646 at level 30, not the spec's 48,514.
  - `passport.service.ts`: constants `XP_PER_LEVEL = 250`, `XP_MULTIPLIER = 1.12`, `XP_COST_CAP_LEVEL = 25`; `xpRequiredForLevel`, `calculateLevel` and `PERK_THRESHOLDS` exported.
  - `src/modules/passport/level-recompute.ts`: pure `planPathRecompute` (new level and progress, missing perks, never lowers anything).
  - `tools/recompute-levels.ts`: dry run by default, writes only with `--apply`; goes through `PassportRepo`, which retires the passport cache; never calls `RewardService` or `awardXP`, so no Coins and no reward sheets. Dry run on the local dev database: 24 paths, 21 level changes, 19 perks, nothing written.
  - `tests/level-curve.spec.ts`: 18 tests (spec table, cap, boundaries, planner).
  - `validate`, `validate:rbac`, `lint`, `build` pass.
- **Next steps:**
  1. Done 2026-11-06: merged into `staging` as PR #254; the app's copy of the curve is mobile PR #342, also merged.
  2. **Stored levels are still on the old curve** for anyone who has not earned XP since the merge, and the app works the bar out with the new one. Run `pnpm exec tsx tools/recompute-levels.ts` as a dry run on the shared database first (users per level before and after), then `--apply` only with the owner's agreement. I only have the local dev database (dry run there: 24 paths, 21 changes).
  3. Decide whether the recompute should also backfill the level-based venue badges (see Blockers).
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; API: `feat/level-curve` (merged, clean).
- **Issues:** `fox-passport-republic-api#252` (https://github.com/FORHU/fox-passport-republic-api/issues/252), closed (merged to staging).
- **Blockers and open questions:**
  - The recompute does not award the level-based venue badges that `awardXP` gives when a venue Foxer crosses a threshold; the spec only asks for missing perks. Say if badges should be backfilled too.
  - Levels are not capped at 50: with a flat cost after level 25, a user with enough XP passes level 50. Rank code treats 50 and above as Legend, so ranks are fine.
- **Last verified:** 2026-11-06 (validate, validate:rbac, lint, build pass; test 1672/1672 including 18 new).

## Objective

Make the 9-rank ladder reachable: Adventurer (level 20) at 15,860 XP instead of 88,211. Spec: `requirements/xp-and-coins.md` section 4.1.

## Affected repositories

- `fox-passport-republic-api`: curve constants, recompute planner, one-off script, tests.

## Requirements

- **In scope:** the curve and cap, tests, a dry-run-first recompute script, cache retirement.
- **Out of scope:** ranks, rank-up Coins, leaderboards, running the script on a shared database.

## Acceptance criteria

- The spec table values hold exactly.
- Existing users can be recomputed silently, with a dry run first.
- The five API checks pass.

## Testing requirements

`tests/level-curve.spec.ts`; the five API checks; a dry run of the script.
