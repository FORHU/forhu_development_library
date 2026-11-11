---
title: Tokens, Paws and Citizen milestones on mobile
status: active
updated: 2026-11-11
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Tokens, Paws and Citizen milestones on mobile

## Status and resume point

- **State:** planned. Design done; no code started, no branch, no issue.
- **Done so far:**
  - Design blueprint and six phone screens made from the whiteboard: https://claude.ai/artifact/QxymgADs2Tq6eB9noKkRgd (Citizen Milestones, Booked events track, Challenges, Foxer profile, Foxer Leaderboard, grouped Settings). (eyyannnn, 2026-11-11)
- **Next steps:**
  1. Settle the open decisions below with the product owner (token amounts, spending steps, leaderboard ranking, existing Citizen XP).
  2. `/start-task` for mobile and the API task ([tokens-paws-milestones-api](../../../fox-passport-republic-api/tasks/eyyannnn/tokens-paws-milestones.md)); the API contract comes first.
  3. Smallest first slice, no API needed: rename Coins to Tokens in user-facing text, hide XP and level on Citizen screens and Tokens on Foxer screens, regroup Settings.
  4. Then Foxer Paws display, then Milestones and Challenges once the API serves them.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; mobile: none yet (clone on `fix/remove-wallet-placeholder`, merged).
- **PR mode:** inherits from the project README.
- **Issues:** none yet (create on request with `/create-issue`).
- **Blockers and open questions:** see Dependencies. Token amounts and spending steps are `[AMOUNT]` placeholders in the design.
- **Last verified:** 2026-11-11 (design only; nothing run).

## Objective

Give each kind of user one clear reward system. Citizens earn Tokens (the renamed Coins) through challenges and milestones and spend them on perks. Foxers earn XP only, have no wallet, and are rated in Paws instead of stars.

## Affected repositories

- `fox-passport-republic-mobile`: all screens and copy below.
- `fox-passport-republic-api`: data and endpoints, in its own task record.

## Requirements

- **In scope:**
  - Citizen: Tokens only. Remove XP and level everywhere a Citizen sees them (Home, Wallet, Rewards, Passport, Leaderboard).
  - Foxer: XP only. Remove the Coins chip, wallet and Tokens from Foxer spaces.
  - Rename Coins to Tokens in all user-facing text, with a no-"coin" test (Foxer-facing screens must show neither).
  - Paws replace stars wherever a rating is shown (Foxer cards, profile, reviews, lists): same 1 to 5 scale, paw icon.
  - Foxer card and profile: joined date, Paws, number of bookings, reviews.
  - Citizen Milestones: tracks Booked events, Spendings, Attended events (with a city count), steps at 1, 5, 10 and beyond, each step a badge and a perk; track detail as a vertical timeline.
  - Citizen Challenges: daily login (15 Tokens), first booking badge, profile verification, referrals, bookings per day/week/month, review, Big Spender badges.
  - Foxer Leaderboard: Foxers only, toggle Ranked by XP / Ranked by Paws, own row pinned.
  - Settings regrouped into Account, Social, Spaces and roles, Help, one card per group; help row reads "How Tokens work" for Citizens and "How XP and Paws work" for Foxers.
- **Out of scope:** Token amounts and perk catalogue (product decision), web app changes, the QA build address.

## Acceptance criteria

- No Citizen screen shows XP or level; no Foxer screen shows Tokens or Coins; the word "coin" appears nowhere users read.
- Paws show wherever stars did, and no star icon remains.
- Milestones and Challenges screens match the design and read their data from the API (no hard-coded steps).
- Layout holds at 320 and 360 px and 2x text (the existing stress-test pattern).

## Testing requirements

`flutter analyze` clean, full `flutter test`, a no-"coin" copy test, layout stress tests for each new screen, and a check on a real phone (none of this has been seen on a phone yet).

## Dependencies and open questions

1. Token amounts for each challenge except daily login (15).
2. Spending steps for the Spendings track, and the perk catalogue (discounts, vouchers).
3. Leaderboard: ranked by XP, Paws, or both (design shows a toggle).
4. Paws scale (design assumes 1 to 5) and whether Paws also depend on bookings and experience, as the whiteboard says.
5. What happens to existing Citizen XP and levels (convert to Tokens, or drop).
6. Whether the Foxer XP is visible to guests (design shows it only to the Foxer).

## Implementation notes

Design tokens and rules: the FoxPassport Mobile design system (one lime action per screen, flat surfaces, 48 px targets). Existing code to inspect first: the rewards wallet, Foxer passport and rank display tasks in this folder. Pending: not yet read for this task.

## QA outcomes

None yet.

## Known limitations

Design uses sample names and values, and `[AMOUNT]` placeholders.

## Permanent documentation updated

None yet. Once decided, record the Tokens/XP/Paws rules in the project requirements.
