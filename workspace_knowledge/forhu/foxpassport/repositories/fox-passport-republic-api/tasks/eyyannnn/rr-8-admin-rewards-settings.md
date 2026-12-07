---
title: RR-8 Admin settings endpoints and audit log for rewards
status: archived
updated: 2026-12-03
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# RR-8 Admin settings endpoints and audit log for rewards

## Status and resume point

- **Closed 2026-12-03 (eyyannnn):** done: slices A (api#370) and B (api#404) are merged into `staging`; the board card for #303 is Merged at staging. Not built: slices C (rewards freeze), D and E.
- **Checked 2026-12-01 (eyyannnn):** board card for #303 is `Merged at staging`; the issue itself is still open. Slices A (api#370) and B (api#404) are on `staging`. A search of `src/modules` on `staging` finds no freeze code, so slice C is not built; D and E are not built as far as this record shows. Whether they are dropped or become a new issue is the developer's decision. Task left `active` until then.
- **Checked 2026-11-27 (eyyannnn): slice A and slice B are both on `staging`.** api#370 (slice A) merged 2026-11-17. api#373 (slice B) merged into the slice A branch 6 seconds after that branch had merged, so its own commit `716a30d` never reached `staging`. The same work went in as api#404 (commit `f774158`, merged 2026-11-18); its `reward-admin` files and tests are identical to `716a30d`. Slices C to E are still to do.

- **Update 2026-11-16 (slice B):** built and verified locally, uncommitted, on branch `feat/rr-8-admin-rewards-content` (cut from the slice A branch). Admin routes at `/v1/admin/rewards` (rules, milestones and tiers, challenges, catalogue, history), all `rewards:manage`, all audited. Keys, a milestone counter, a challenge window and a reward type are immutable; tier targets must grow; a tier that has paid cannot be deleted; nothing is deleted (switch off). 26 tests in `tests/reward-admin.integration.test.ts`; `tsc`, validate, validate:rbac, lint, build and the full `pnpm test` (171 files, 2320 passed) are clean. Pushed in PR #373. Note for the owner: lowering a tier target after launch can pay existing citizens newly eligible for it.
- **State:** in progress. Slice A is in review: [api#370](https://github.com/FORHU/fox-passport-republic-api/pull/370) (commit `7d320b2`, CI passed, clean). Slice B is in review: [api#373](https://github.com/FORHU/fox-passport-republic-api/pull/373) (commit `716a30d`), **stacked on #370**: its base is the slice A branch; retarget it to `staging` after #370 merges. Both are part of #303 and do not close it. Slices C, D and E not started.
- **Done so far:** (2026-11-16) slice A: permission `rewards:manage` (admin only); `RewardSetting` table + migration `20261116110000_add_reward_settings` (new table only, generated with `prisma migrate diff`, applied to the test database only); `src/modules/reward-settings/` (registry, repository, service, controller, routes) mounted at `/v1/admin/reward-settings` with list, set, reset and history; the four settings that had a reader (daily login cap and step, leaderboard Paws prior and minimum bookings) now read the setting with the env value as the default; 30s cache cleared on change; falls back to the default if the table cannot be read. Tests: `tests/reward-settings.spec.ts` (16) and `tests/reward-settings.integration.test.ts` (10, real admin vs citizen vs anonymous, audit row, reset). Checks: build, validate, validate:rbac, lint exit 0. Earlier: [api#303](https://github.com/FORHU/fox-passport-republic-api/issues/303) moved to In progress on board 29; branch `feat/rr-8-admin-rewards-settings` cut from `origin/staging` (RR-6 is merged); existing code mapped (no admin reward endpoints, `AuditLog` and `audit.service.ts` reusable, settings are env vars, **no freeze exists**); deliverables package and slice plan written. (eyyannnn, 2026-11-16)
- **Next steps:** 1) read CI on #373, ask the owner before merging #370 then #373, and retarget #373 to `staging` after #370 merges; 2) slice C (freeze, which does not exist yet; fraud reversal); 3) slice D (reports); 4) slice E (referral settings; api#352 is now merged).
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace` (pull request: none); `fox-passport-republic-api`: `feat/rr-8-admin-rewards-settings` (slice A: `feat/rr-8-admin-rewards-settings`, PR #370; slice B: `feat/rr-8-admin-rewards-content`, PR #373, current branch; both pushed, clean).
- **PR mode:** `auto` (ready; default, not overridden).
- **Issues:** `fox-passport-republic-api#303`, board `In progress`.
- **Blockers and open questions:** the redemption rules the spec lists (Token value, most discount per booking) and the abuse controls do not exist in code, so there is nothing for a setting to control yet; they need an owner decision on what the rule is before they can be added. Default amounts are still owner decisions (spec section 11). Referral amounts wait for api#352. After merge, apply migration `20261116110000_add_reward_settings` (safe in either order: without the table the code uses the defaults).
- **Last verified:** 2026-11-16

## Objective

Admin endpoints (RBAC) to read and change every reward setting in spec section 8, an audit log of every change, freeze and fraud actions, and reports; no endpoint edits a balance.

## Affected repositories

- `fox-passport-republic-api`: all of it. The web admin screens follow in the app repo (stage 3).

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/eyyannnn/2026-11-16-rr-8-admin-rewards-settings/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/eyyannnn/2026-11-16-rr-8-admin-rewards-settings/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/eyyannnn/2026-11-16-rr-8-admin-rewards-settings/diagrams.md)

## Requirements

- **In scope:** spec section 8 and section 10 item 6 (see the issue).
- **Out of scope:** the web admin screens; changing default amounts.

## Acceptance criteria

See the issue and the deliverables plan.

## Testing requirements

`pnpm validate`, `validate:rbac`, `lint`, `test`, `build`, per slice.

## QA outcomes


- Slice A: `tests/reward-settings.spec.ts` 16 passed; `tests/reward-settings.integration.test.ts` 10 passed (isolated `foxpassportrepublic_test` database, new migration applied there only). `pnpm build`, `validate`, `validate:rbac`, `lint`: exit 0. Full `pnpm test`: 170 files, 2206 tests passed.
