---
title: Onboarding endpoint for XP and Coins (POST /onboarding/:step)
status: active
updated: 2026-11-06
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Onboarding endpoint for XP and Coins (POST /onboarding/:step)

## Status and resume point

- **State:** merged into `staging` (PR #253, issue #251 closed 2026-11-06). Two decisions left (see Blockers); the mobile apps do not call the endpoint yet.
- **Done so far:**
  - Issue created and put on board 29 as In progress. (eyyannnn, 2026-11-06)
  - Read the reward module. The `UserOnboarding` model, its migration and the `finish_intro` rule (50 XP, 20 Coins, once only) already exist from the foundation (#238), so no migration is needed. No code uses `UserOnboarding` yet. (eyyannnn, 2026-11-06)
- **Next steps:**
  1. Done 2026-11-06: module, routes, RBAC allow-list entries and tests, merged into `staging` as PR #253.
  2. Mobile: call `POST /onboarding/:step` from the citizen tour and the Foxer tour, and check the server on sign-in so a new device does not replay a finished tour (not started).
  3. API: grant the server-detected checklist steps (profile complete, ID verified, first booking); only `finish_intro` is granted from code today (not started).
  4. Decide whether `foxer_tour` pays its own rule (50 XP, 20 Coins) and whether the one-time Coins are held Pending (see Blockers).
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; API: `feat/onboarding-endpoint` (merged, clean).
- **Issues:** `fox-passport-republic-api#251` (https://github.com/FORHU/fox-passport-republic-api/issues/251), closed (merged to staging).
- **Blockers and open questions:**
  - The spec says the one-time Coins are held Pending until the first attended paid booking, but `RewardService.grant()` never sets `isPending` (the repository supports it). Today the Coins would be released at once. Not part of this task; needs the owner of the foundation (rmValdez).
  - `finish_intro` is once only per user, not per path. Mapping both `intro` and `foxer_tour` to it pays once in total for someone with both. The spec table says each tour pays 50 XP and 20 Coins; a separate rule for `foxer_tour` would need its own seeded row. Decision needed; until then `foxer_tour` is recorded and pays nothing extra.
- **Last verified:** 2026-11-06 (checked on `staging`: `foxer_tour` still pays nothing, `isPending` is still never set by a grant, and no code grants the profile, ID or first-booking steps).

## Objective

Store completion of the first-run tours on the server and pay the one-time reward once, so a reinstall does not replay a tour and nobody can collect it twice. Unblocks the citizen tour and Getting started rewards on mobile. Spec: `requirements/xp-and-coins.md` section 3.4.

## Affected repositories

- `fox-passport-republic-api`: the endpoints, service and tests.

## Requirements

- **In scope:** `POST /onboarding/:step`, `GET /onboarding`, tests.
- **Out of scope:** the checklist steps the server detects itself (profile, ID, first booking); the mobile and web changes; the Pending hold on Coins.

## Acceptance criteria

- The first `POST` for a step grants through `RewardService`; a repeat grants nothing and answers the same.
- An unknown step is refused with a 400.
- `GET` lists only the caller's finished steps.
- The five API checks pass.

## Testing requirements

Unit tests for the service (first call, repeat, unknown step) and a route test for both endpoints; the five API checks.
