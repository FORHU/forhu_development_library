---
title: Tokens, Paws and Citizen milestones in the API
status: active
updated: 2026-11-11
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Tokens, Paws and Citizen milestones in the API

## Status and resume point

- **State:** planned. Design done; the API has not been inspected for this task, no branch, no issue.
- **Done so far:**
  - Design blueprint and screens: https://claude.ai/artifact/QxymgADs2Tq6eB9noKkRgd. Mobile counterpart: [tokens-paws-milestones](../../../fox-passport-republic-mobile/tasks/eyyannnn/tokens-paws-milestones.md). (eyyannnn, 2026-11-11)
- **Next steps:**
  1. Read the existing XP and Coins code (gamification module, wallet, leaderboard, reviews and ratings) and list what must change. Mark the findings here.
  2. Get the open decisions answered (below), then `/start-task` from `staging`.
  3. Slice 1: stop awarding XP to Citizens and Coins/Tokens to Foxers; keep old fields readable so the shipped app does not break.
  4. Slice 2: Foxer card fields and Paws. Slice 3: milestones and challenges with claim. Slice 4: Foxer leaderboard.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; API: none yet (clone is on `feat/booking-event-coordinates`, committed `f93edba`, not pushed).
- **PR mode:** inherits from the project README.
- **Issues:** none yet.
- **Blockers and open questions:** see Dependencies.
- **Last verified:** 2026-11-11 (design only; nothing run).

## Objective

Serve the data the new reward model needs: Tokens for Citizens, XP and Paws for Foxers, and Citizen milestones and challenges.

## Affected repositories

- `fox-passport-republic-api`: this task.
- `fox-passport-republic-mobile`: consumer, in its own task record.

## Requirements

- **In scope (pending a read of the code):**
  - Role-aware awarding: Citizen actions earn Tokens only; Foxer actions earn XP only.
  - Rename Coins to Tokens in responses. Decide first whether to keep the old field names as aliases for older app builds.
  - Foxer card data: joined date, average Paws, review count, booking count.
  - Milestones: three tracks (booked events, spendings, attended events with distinct cities), steps at 1, 5, 10 and beyond, each step with a badge and a perk; progress and claim endpoints, claim idempotent.
  - Challenges: daily login (15 Tokens, once per day), first booking badge, profile verification, referrals, bookings per day/week/month, review, Big Spender badges.
  - Leaderboard for Foxers only, sortable by XP or Paws.
- **Out of scope:** the perk catalogue and redemption rules (product decision), web app.

## Acceptance criteria

- A Citizen action never changes XP; a Foxer action never changes Tokens.
- Each milestone step is claimable once, only after its threshold, and survives a retry.
- Daily login pays 15 Tokens once per calendar day.
- Existing app builds keep working during the rename (or the break is agreed).

## Testing requirements

`pnpm validate`, `validate:rbac`, `lint`, `build`, `pnpm test` with new specs for awarding by role, milestone thresholds and claim idempotency, and daily-login limits. Note: `pnpm test` already has 9 failures on a clean `origin/staging` (auth and DB integration); compare against that baseline.

## Dependencies and open questions

1. Token amounts per challenge (except daily login), spending steps, perk catalogue.
2. Leaderboard ranking: XP, Paws or both.
3. Paws scale and inputs (reviews only, or also bookings and experience).
4. Existing Citizen XP and Tokens: convert, keep or drop; migration plan for existing Foxer coin balances.
5. Alias or break for the Coins field names.
6. Timezone for "once per day" on daily login.

## Implementation notes

Pending: not yet inspected. A migration is likely (milestone progress and claims, daily login log); deploy order must be API before mobile.

## QA outcomes

None yet.

## Known limitations

None yet.

## Permanent documentation updated

None yet.
