---
title: RR-8 Admin settings endpoints and audit log for rewards
status: active
updated: 2026-11-16
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# RR-8 Admin settings endpoints and audit log for rewards

## Status and resume point

- **State:** in progress. Slice A (settings foundation) is in review: [api#370](https://github.com/FORHU/fox-passport-republic-api/pull/370) open to `staging` (part of #303, does not close it), commit `7d320b2`; verified locally (build, validate, rbac, lint, full `pnpm test` 2206 passed). Slices B to E not started.
- **Done so far:** (2026-11-16) slice A: permission `rewards:manage` (admin only); `RewardSetting` table + migration `20261116110000_add_reward_settings` (new table only, generated with `prisma migrate diff`, applied to the test database only); `src/modules/reward-settings/` (registry, repository, service, controller, routes) mounted at `/v1/admin/reward-settings` with list, set, reset and history; the four settings that had a reader (daily login cap and step, leaderboard Paws prior and minimum bookings) now read the setting with the env value as the default; 30s cache cleared on change; falls back to the default if the table cannot be read. Tests: `tests/reward-settings.spec.ts` (16) and `tests/reward-settings.integration.test.ts` (10, real admin vs citizen vs anonymous, audit row, reset). Checks: build, validate, validate:rbac, lint exit 0. Earlier: [api#303](https://github.com/FORHU/fox-passport-republic-api/issues/303) moved to In progress on board 29; branch `feat/rr-8-admin-rewards-settings` cut from `origin/staging` (RR-6 is merged); existing code mapped (no admin reward endpoints, `AuditLog` and `audit.service.ts` reusable, settings are env vars, **no freeze exists**); deliverables package and slice plan written. (eyyannnn, 2026-11-16)
- **Next steps:** 1) read CI on #370 and ask the owner before merge; 2) slice B (admin CRUD for rules, milestones, challenges, catalogue); 3) slice C (freeze, which does not exist yet; fraud reversal); 4) slice D (reports); 5) slice E (referral settings; api#352 is now merged).
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace` (pull request: none); `fox-passport-republic-api`: `feat/rr-8-admin-rewards-settings` (pushed, PR #370, clean).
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
