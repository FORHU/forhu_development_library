---
title: Events chip on Home, with free events above the reels
status: done
created: 2026-12-23
updated: 2026-12-23
created_by: eyyannnn
owner: eyyannnn
updated_by: []
repositories: [fox-passport-republic-api, fox-passport-republic-mobile]
---

# Events chip on Home, with free events above the reels

**Issues:** FORHU/fox-passport-republic-api#890, FORHU/fox-passport-republic-mobile#794: both closed (merged to staging). No board status: the `gh` token lacks the `project` scope.
**PR mode:** auto
**Deliverables & Architecture Reference:** [2026-12-23-home-events-chip](../../deliverables/eyyannnn/2026-12-23-home-events-chip/deliverables.md)

## Objective

The owner noticed Home's category row is Venues and Provider categories only (the 21 Dec Home rework, mobile#748), so events can't be seen on their own from Home. They asked for an Events chip.

## Status and resume point

- **State:** done. Both PRs merged into `staging` by rmValdez on 2026-12-23; #890 and #794 closed (merged to staging).
  - API: [FORHU/fox-passport-republic-api#891](https://github.com/FORHU/fox-passport-republic-api/pull/891) (Closes #890), branch `feat/events-category` at adfb939a (worktree `scratchpad/api-events`, clean).
  - Mobile: [FORHU/fox-passport-republic-mobile#795](https://github.com/FORHU/fox-passport-republic-mobile/pull/795) (Closes #794), branch `feat/home-events-chip` at d3edfcb5 (worktree `scratchpad/mobile-events`, clean).
- **Done (2026-12-23):**
  - API: `events` in `FEED_CATEGORIES`; `listingFilters` returns `template` (public, published); `categoryWhere` keeps posts about an event made from such a package and posts about nothing by its owner; `mapPinsIn` adds the public packages when `events` is asked. Foxers without reels: none for `events`. New `tests/feed.events-category.integration.test.ts` (7).
  - Mobile: `HomeCategory('events', ['events'])` first in `homeCategories`; label "Events" and a celebration icon; with Events chosen Home shows `FreeEventsRow` (key `home-free-events`) above the reels. Three new Home tests; the row order test and one Sound tap updated.
- **Checks (2026-12-23):**
  - API: prettier, eslint, tsc clean; RBAC 173 (unchanged); feed tests 24 passed. Full suite 5,033 passed, 1 failed: `stripe-connect.accounts-v2.spec.ts` "creates a recipient account… once per user" under load; it passed 8 of 8 alone and the change doesn't touch Stripe Connect.
  - Mobile: format, gen-l10n, analyze, isolation clean; full suite 2,900 passed.
- **Phone build:** mobile merged into `local/preview-demo` (2213db5c); Home, Search and free events tests 111 passed with Flutter 3.47.7. **Still to do:** merge `feat/events-category` into the API's `local/preview-reels` so the running dev server serves `categories=events`. Until then, Home → Events shows the free events strip, but its reels and map stay empty or fail.
- **Local demo data (2026-12-23, owner's OK):** the dev database's seed authorization address was renewed (Docker gave the container a new address); `seed:public-events` and `seed:perks` ran (random seed password, not kept); "(Public Test)" removed from the 9 event names and descriptions; the events moved to 2–8 PM starts. Listed free events: Rooftop Acoustic Night (30 Dec), Board Games Afternoon (31 Dec), Lantern Making Workshop (1 Jan, full). 24 perks.
- **Next:** none for the task. For the demo, the API merge into `local/preview-reels` above, then press ▶ in Xcode.
- **Last verified:** 2026-12-23.
