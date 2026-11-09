---
title: Mobile UX polish after the XP and Coins rollout (Home, Bookings, space More and top bar)
status: active
updated: 2026-11-09
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Mobile UX polish after the XP and Coins rollout (Home, Bookings, space More and top bar)

## Status and resume point

- **State:** in review. Five PRs are open against `staging` (#354 to #358); #354 to #357 have CI passing, #358 was just opened.
- **Done so far:**
  - Layout stress test (320 and 360 px, 1x to 2x text) found overflows in the reward sheet, rank-up sheet and leaderboard row; fixed. PR [#354](https://github.com/FORHU/fox-passport-republic-mobile/pull/354). (eyyannnn, 2026-11-09)
  - Home: search and chips first, Getting started collapsed to one short card, empty "+ Coins" chip removed. PR [#355](https://github.com/FORHU/fox-passport-republic-mobile/pull/355). (eyyannnn, 2026-11-09)
  - Bookings: Cancel booking is an outlined 48 px button with a gap. PR [#356](https://github.com/FORHU/fox-passport-republic-mobile/pull/356). (eyyannnn, 2026-11-09)
  - Venue More tab grouped (Check-in, Requests, Messages as tiles; Grow, You, Account), a lone tile spans the row, section labels lighter. PR [#357](https://github.com/FORHU/fox-passport-republic-mobile/pull/357). (eyyannnn, 2026-11-09)
  - Local database was behind `staging` (six migrations, sign-in returned 500): dumped it first, then ran `prisma migrate deploy`; sign-in answers 401 for a wrong password again. (eyyannnn, 2026-11-09)
- **Submitted** as PR [#358](https://github.com/FORHU/fox-passport-republic-mobile/pull/358) (branch `feat/space-header-cleanup`, stacked on #357, merge #357 first): Coins chip beside the photo in every space's top bar; the space switcher only on the More pages (Venue, Event, Provider, Organizer); rank and level moved from the Dashboard greeting to the Passport row in More; Leaderboard joins the Grow grid. Analyze clean, full test 1534 pass.
- **Next steps:**
  1. Watch CI on #358; merge #357 first (owner decides), then #358.
  2. Check all five changes on a phone (none has been seen on one).
  3. Request change, Review and Book again on the ticket card are still plain text buttons (same missing gap).
  4. Ask rmValdez or the spaces owner before changing the bottom bar (Check-in and Requests as tabs, Earnings into the Dashboard).
  5. Messages tile has no unread badge: the space screens have no unread count.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; mobile: `feat/space-header-cleanup` (pushed, PR #358, clean), PRs #354 `fix/reward-sheet-narrow-layout`, #355 `fix/home-layout-order`, #356 `fix/ticket-cancel-button`, #357 `feat/space-more-menu`.
- **Issues:** none linked (small polish; no issue created).
- **Blockers and open questions:** bottom bar change needs a product decision; Messages unread count needs API or provider work.
- **Last verified:** 2026-11-09 (analyze clean; full `flutter test` 1531 pass on the four PR branches, 1534 on the uncommitted one; not seen on a phone). Local database dump from before the migration is in the session scratchpad only.

## Objective

Fix the layout and navigation problems found when looking at the citizen and Foxer screens after the XP and Coins work, so the first screens are clear and the main actions are close.

## Affected repositories

- `fox-passport-republic-mobile` only.

## Requirements

- **In scope:** Home, Bookings, the Venue More tab and the space top bar, as above.
- **Out of scope:** the web app, the other spaces' More tabs (they can reuse `more_layout.dart` later), the bottom bar.
