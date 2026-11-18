---
title: RR-6 Milestones and challenges in the database, Big Spender
status: archived
updated: 2026-11-16
created_by: rmValdez
updated_by: [rmValdez]
owner: eyyannnn
---

# RR-6 Milestones and challenges in the database, Big Spender

## Status and resume point

- **State:** archived (superseded by eyyannnn's record and api#350; archived by its creator rmValdez 2026-11-16)
- **Handed over to eyyannnn (Ian), 2026-11-12:** rmValdez decided that all remaining rewards-revision work (RR-6, RR-7, RR-8) is Ian's. api#301, #302 and #303 reassigned to eyyannnn; api#301 back to `To-Do`; findings posted on [api#301](https://github.com/FORHU/fox-passport-republic-api/issues/301#issuecomment-6812527422). No RR-6 code was written. This record stays in rmValdez's folder; Ian can keep it here (as `owner`) or start his own in `tasks/eyyannnn/`. (rmValdez, 2026-11-12)
- **Done so far:**
  - Branch `feat/rr-6-milestones-challenges` from API `origin/staging` `3014263`, pushed to `origin` with no commits of its own. Ian can reuse it (merge `origin/staging` first) or start his own. (rmValdez, 2026-11-12)
  - Read the current code and wrote the design below. Findings that shape it (rmValdez, 2026-11-12):
    - `AchievementSvc.getUserAchievements` **pays on read**: any `GET /achievements/me` or the public `GET /achievements/user/:userId` grants tiers through `RewardRepo.recordGrant` directly. That skips `RewardService.grant`, so there's no Pending, no budget cap and no reversal.
    - `RewardRepo.releasePendingGrants` releases **every** held grant a user has on any paid attendance. Pending milestone and challenge Tokens would be released by the wrong booking, so release must be limited to `HELD_ACTIONS` and a per-grant release added.
    - `book_event` is granted at booking **creation** (before payment); `attend_event` from `PassportSvc` on check-in; `RewardService.reverse` on cancellation only (by `refType: booking`). Refund and chargeback paths don't reverse anything.
    - The web reads `GET /achievements/me` (`fox-passport-republic-app` `src/shared/api/achievements.ts`); its shape must stay compatible or change together with the web.
- **Next steps:**
  1. Superseded: Ian built RR-6 in his own record ([tasks/eyyannnn/rr-6-milestones-challenges](../eyyannnn/rr-6-milestones-challenges.md)), PR api#350 (opened 2026-11-13, in review). The empty branch `feat/rr-6-milestones-challenges` wasn't used. Ian can archive this record. (rmValdez, 2026-11-16)
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `feat/rr-6-milestones-challenges` (on `origin`, no commits beyond `staging` `3014263`)
- **PR mode:** `auto` (none recorded; default) (visibility: `ready`)
- **Issues:** `fox-passport-republic-api#301` (https://github.com/FORHU/fox-passport-republic-api/issues/301), assigned eyyannnn, board status `To-Do`
- **Blockers and open questions:** see **Open questions**.
- **Last verified:** 2026-11-12

`done` means the acceptance criteria are met and the required verification was performed.

## Objective

Stage 2 of the rewards revision on the server: milestones (booked, attended, cities, venues, reviews, Big Spender) and booking challenges (day, week, month in Manila time) defined in tables that admins can change, paying Tokens once per tier or window, Pending until the qualifying bookings are attended, and reversed by cancellation, refund or chargeback. Spec: [xp-and-coins.md](../../../../requirements/xp-and-coins.md) sections 3.3, 3.4, 4, 5, 9 and 10.

## Affected repositories

- `fox-passport-republic-api`: schema, migration, engine, endpoints, tests. Web and mobile screens are separate (Ian for mobile; RR-8 for admin screens).

## Design

**One reconcile function, called from a few hooks.** `MilestoneSvc.reconcile(userId)` reads the user's bookings, stamps and reviews, computes every counter and challenge window from the database state, and brings the ledger in line:

- A tier or window newly reached → `RewardService.grant` (idempotency key per tier or window, so it pays once ever). Pending unless all its qualifying bookings are attended.
- A Pending grant whose qualifying bookings are now all attended → release that grant only.
- A grant whose count has dropped below its target (cancel, refund, chargeback) → `RewardService.reverse` that grant. The badge stays (spec section 4).

It is called after: payment confirmed, check-in or attended settlement, cancellation, refund, review created; and from a nightly sweep, so a missed hook never loses a reward. Reconciling from state (not from events) keeps it correct whichever payment path changed the booking.

**Data (new tables):**
- `Milestone` (key, name, description, counter, `counts`: `paid` | `attended`, active).
- `MilestoneTier` (milestoneId, target, tokens, badgeId?, unique per milestone and target).
- `Challenge` (key, name, window `day` | `week` | `month`, target, tokens, active, startsAt?, endsAt?).
- `RewardQualification` (grantEventId, bookingId): which bookings a milestone or challenge grant depends on, for per-booking release and reversal.
- Defaults seeded by migration: section 4 tiers 1/5/10/25/50 with 10/25/50/100/200 Tokens; Big Spender ₱20k to ₱1M; challenges Book today 1, Weekly regular 3, Monthly explorer 5, Monthly champion 10.

**Existing progress:** a one-off backfill gives badges for tiers already passed, and writes their grants with 0 Tokens so they never pay later (no back-pay).

**Slices (one PR each, all `Part of #301`, the last `Closes #301`):**
1. Schema, defaults, `RewardQualification`, the scoped `releasePendingGrants`, and a read-only `GET /achievements/me` from the tables (stop paying on read).
2. Reconcile for the five count milestones, the hooks, the nightly sweep, the backfill.
3. Challenges.
4. Big Spender (paid minus refunds and chargebacks).

## Open questions

1. Do milestone and challenge Tokens count toward the 40%-of-platform-fee budget per booking (section 3.1)? If yes, a ₱20 fee booking can't pay a 200-Token tier.
2. Which bookings count: event bookings (`Booking`) only, or also asset and service item bookings?
3. The old social achievements (Storyteller, Conversationalist, Crowd Favorite) and Foxer achievements: retire them, or keep their badges without Tokens? (Spec section 12 is still open on social rewards.)
4. Badge names per tier for the five milestones and Big Spender (for example "Explorer I to V"), or one badge per milestone that upgrades?

## Acceptance criteria

From api#301:
- [ ] Reaching the 10th booking pays tiers 1, 5 and 10 once each; repeating pays nothing.
- [ ] Book three times and cancel: no Tokens. Book three times and attend: the weekly challenge is paid.
- [ ] A refund that drops the total below a tier reverses that tier's Tokens.
- [ ] Changing a tier target or amount needs no deploy.
- [ ] `pnpm validate`, `validate:rbac`, `lint`, `test` and `build` pass.

## Testing requirements

Integration tests against a real `_test` Postgres (throwaway Postgres 16 as in RR-1) for each acceptance criterion, plus unit tests for the Manila window boundaries.
