---
title: Onboarding endpoint for XP and Coins (POST /onboarding/:step)
status: archived
updated: 2026-12-03
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Onboarding endpoint for XP and Coins (POST /onboarding/:step)

## Status and resume point

- **Closed 2026-12-03 (eyyannnn):** done: merged into `staging` (#253, #269, #277, #279). Not done: the `foxer_tour` decision and a phone check.
- **State:** merged into `staging` (#253; server-detected steps #269 and #277, Pending hold #279). Left: the `foxer_tour` decision and a device check.
- **Done so far:**
  - Issue created and put on board 29 as In progress. (eyyannnn, 2026-11-06)
  - Read the reward module. The `UserOnboarding` model, its migration and the `finish_intro` rule (50 XP, 20 Coins, once only) already exist from the foundation (#238), so no migration is needed. No code uses `UserOnboarding` yet. (eyyannnn, 2026-11-06)
- **Next steps:**
  1. Done 2026-11-06: module, routes, RBAC allow-list entries and tests, merged into `staging` as PR #253.
  2. Done 2026-11-09: mobile calls the endpoint from the citizen tour and checks the server on sign-in (mobile #349).
  3. Done 2026-11-09: profile, ID and first-booking steps are granted by the server (API #269, #277).
  4. Decide whether `foxer_tour` pays its own rule (50 XP, 20 Coins) and whether the one-time Coins are held Pending (see Blockers).
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; API clone on `staging`; task branches merged (#253, #269, #277, #279).
- **Issues:** `fox-passport-republic-api#251` (https://github.com/FORHU/fox-passport-republic-api/issues/251), closed (merged to staging); `fox-passport-republic-api#268` (https://github.com/FORHU/fox-passport-republic-api/issues/268) profile and ID rewards, board 29 `In progress`, Size S.
- **Blockers and open questions:**
  - Pending hold built in API #279 (merged): one-time Coins are held until a paid booking is attended; rmValdez should confirm "paid attendance" as the release trigger.
  - `finish_intro` is once only per user, not per path. Mapping both `intro` and `foxer_tour` to it pays once in total for someone with both. The spec table says each tour pays 50 XP and 20 Coins; a separate rule for `foxer_tour` would need its own seeded row. Decision needed; until then `foxer_tour` is recorded and pays nothing extra.
- **Last verified:** 2026-11-09 (PRs merged with CI passing; not checked against a running dev server).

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
