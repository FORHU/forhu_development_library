---
title: RR-8 Admin settings endpoints and audit log for rewards Architecture
status: active
updated: 2026-11-16
created_by: eyyannnn
updated_by: []
---

# RR-8: admin settings and audit log for rewards, architecture

Issue: [api#303](https://github.com/FORHU/fox-passport-republic-api/issues/303). Branch `feat/rr-8-admin-rewards-settings`, from `staging` after RR-6 merged. Spec: `requirements/rewards-revision-2026-11.md` sections 8 and 10 (#6).

## What exists today (checked 2026-11-16)

- **Admin reward endpoints: none.** `reward.routes.ts` only has the citizen wallet, catalog, redeem and daily-login routes.
- **Models:** `RewardRule`, `CoinReward`, `Milestone`, `MilestoneTier`, `Challenge` (all editable by row, no endpoint yet).
- **Audit:** `AuditLog` and `src/modules/audit/audit.service.ts` (`recordAudit`, `recordChange`, `recordChangeBy`) already record previous and current snapshots and never fail the request. Reuse them.
- **RBAC pattern:** `platform-fee-config` (`requirePermission("fees:manage")`, a `/:id/history` route). Permissions are defined in `src/types/permissions.ts`.
- **Settings that are not editable:** the Paws prior, leaderboard minimum bookings, daily login monthly cap and step are env vars in `src/config.ts`. Redemption rules (Token value, most discount per booking) and abuse controls need a home.
- **Freeze: does not exist.** No frozen flag or enforcement anywhere, so "a frozen account neither earns nor redeems" (RR-7 acceptance) is not built yet.

## Design

1. **Permission** `rewards:manage` (new), on every route; nobody else can change anything.
2. **Settings store.** A small `RewardSetting` table (key, JSON value, updatedBy, updatedAt) with a typed registry of known keys, their validation and their current env or code default. Readers use the setting if set, else the default, so nothing changes until an admin edits it.
3. **CRUD endpoints** for `RewardRule`, `Milestone` and tiers, `Challenge`, `CoinReward`, each writing an audit row with before and after.
4. **No balance edit.** No endpoint writes a Token balance or ledger amount directly; Tokens stay system-generated.
5. **Admin actions.** Freeze or unfreeze an account's Tokens (needs new storage and a check in the earn and redeem paths); mark a booking or referral as fraud (reverses its Tokens through the existing reversal path), both audited.
6. **Reports.** Outstanding Tokens in pesos by month, accounts earning mostly from daily login or referrals, repeated book-and-cancel, shortfalls above a set amount.

## Collisions and risks

- Freeze touches the earn and redeem paths (`reward`, `daily-login`, `milestone`), which are live; test it against all three.
- Moving env settings into the database must keep behaviour identical until edited.
- Referral amounts and cap need api#352 (referral tables) merged first.
- Several defaults are still owner decisions (spec section 11).
- RBAC baseline: new routes must use `requirePermission` so `pnpm validate:rbac` stays clean.

```mermaid
flowchart LR
  A[Admin, rewards:manage] --> B[Settings and CRUD endpoints]
  B --> C[(RewardSetting, RewardRule, Milestone, Challenge, CoinReward)]
  B --> D[recordChange: who, when, before, after]
  A --> E[Freeze or fraud action]
  E --> F[Earn and redeem paths check the freeze]
  C --> G[Readers use the setting, else the default]
```
