---
title: Home as the main search (categories, search, map pins)
status: done
updated: 2026-12-23
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Home as the main search (categories, search, map pins)

## Status and resume point

- **State:** done. API PR #872 and mobile PR #750 merged into `staging` on 2026-12-22; issues api#871 and mobile#748 closed on 2026-12-23. Pin photos were confirmed on the owner's iPhone 13; the rest of the map check (dragging, bubbles) was not reported.
- **Done so far:**
  - **Design:** https://claude.ai/artifact/6FkYnHQziKhK1CQS4k4BUN. The owner asked to keep All and More, make Home the search, leave the bottom nav as is, and have the map pin a category's Foxers.
  - **API (api#871):** `GET /feed?categories=` keeps posts by Foxers with a live listing in those categories, or posts about such a listing. Service and gear browse now return `city`, `lat` and `lng`. 10 new tests; full suite 4874 passed; tsc, lint, validate and rbac pass.
  - **Mobile (#748, branch of PR #750):**
    - Occasion chips and the Search button are gone.
    - Home has a search field, a category row (All, 7 event essentials, More sheet) and a server-filtered grid.
    - The map shares the row and pins that category's listings at their own coordinates.
    - Analyze, format and isolation are clean. The full suite passed except `voice_recorder_bar_test`, which failed once under load; that file is untouched here and passes alone.
- **Later the same day:**
  - Map fix on #750: choosing a category frames its nearest pins, which are sorted nearest the area first.
  - Filter fix on #872: a reel linked to a listing counts for that listing's category only.
  - Both are applied to the local preview branches; the local API was restarted.
  - The local database's seed marker was re-authorized (owner's OK); the Docker container's address had changed.
  - Local only, not committed: 13 test reels (`local-catreel-*`) and 5 test listings (`local-catlisting-*`). The scripts are in the scratchpad `catreels/`.
- **Foxers without reels (owner's request, same day):**
  - API #872: `GET /feed/providers?categories&limit&cursor` lists Foxers with a public listing in the categories and no public video reel, newest first, one listing each (service or gear for Provider Foxers, else a venue), with its photo, city, price and billing rate.
  - Mobile #750: Home mixes them into the grid as 9:16 photo tiles (one after every 3 reels, the rest after the last reel; not while searching). A tile opens the listing.
  - Mobile #750: the More sheet lists every category the row does not cover, under headings (Food, Look, Stage & gear, Talent, Coverage, Event team, plus Other for unknown listed ones), whether or not anyone has listed yet. 27 category labels were added.
  - Checks: API feed tests 7/7 new; full API suite 4880/4882 (two load flakes in rate-limit and payment-sheet tests, both pass alone); mobile analyze clean, full suite 2799 passed; CI passed on both PRs (API 39a31282, mobile 0434e13a). Applied to both local preview branches; the local API was restarted.
- **Map starts from the person (owner's request, same day):** mobile #750 commit 3a7241ac. Opening the map asks for the phone's location; a "You are here" pin marks it, pins are ordered nearest the phone (All too), and the first view frames the phone with its nearest 8 pins. Denied or off: the area is used as before, with no message. Full mobile suite 2802 passed; analyze clean. Applied to `local/preview-auth`.
- **Map redesign (owner: "build all of them", 2026-12-21):** API #872 commit 0b5362ee adds `GET /feed/map` (events, venues, services and gear as pins with their newest reel; `lat`/`lng` widens until it finds enough and sorts nearest first, or a `north`/`south`/`east`/`west` box; `categories` narrows to listings). 6 new integration tests; full API suite 4887/4888, the one failure (`facebook-share.http.spec.ts`) passed alone. Mobile #750 commit d381bfd7: All shows everything around the phone; the nearest card shows from the start with "350 m away"; the count chip says "near you" only within 25 km and carries the area (tap to change it); Search this area after moving the map more than 2 km; pins at one spot are grouped with a count; kind and video badges; Play only with a reel (opens that reel alone); header is just the category row (no bell); a banner points to Settings when location is off or denied. 20 map tests; full suite 2810 passed; analyze, format, isolation clean. Applied to `local/preview-reels` (server restarted; 40 pins around Baguio) and `local/preview-auth` (aba99731, 0 analyzer errors).
- **Map follow-up (owner, 2026-12-21):** mobile #750 commit a5b68b1d. The owner wanted the header kept: HomeHeader (area, bell) is back and the category row is gone from the map; a Category button beside List opens every category (All and the row's first, then the More groups). Pins are now `FoxMapMarker.sticky`: the native map draws them as point annotations (photo, ring, badges painted to PNG, cached by id, diffed rather than redrawn) so they no longer trail while dragging, and annotation taps reach the pin. `FoxMap.onZoom` reports zoom; below zoom 17 pins within 52 points cluster into a bubble with a count, and tapping it fits its pins so they part. Full suite 2813 passed; analyze, format, isolation clean. Applied to `local/preview-auth` (f51c7546, 0 analyzer errors). Not yet seen on a device: the native drawing and taps run only on the phone.
- **Card overflow fix (owner saw "bottom overflowed by 2.0 pixels", 2026-12-21):** mobile #750 commit 3cdfb618. The map card's fixed 196-point height was 2 points short for a two-line name plus place line and price on an iPhone 13 (21 and 39 points at larger text). The place line is now one line and the card height grows with the text scale (`homeMapCardHeight`). Regression test at text x1.0, x1.3 and x2.0 with long names; verified it fails with the old height. CI passed. Applied to `local/preview-auth` (9dc59c79). One full-suite run had `voice_recorder_bar_test` fail once; it passed 3 of 3 alone and the change doesn't touch voice.
- **Pin photos fix (owner: "the pins are not showing photos on the map", 2026-12-22):** mobile #750 commit a0db14a3. The pin URLs were public Unsplash photos (38 of 40) and the cache library's resize falls back safely, so the cause was not found by reading. The `ImageStream` loader was replaced by `homeMapPhotoLoaderProvider` (`lib/features/home/data/home_map_photos.dart`): the file comes through `CachedNetworkImageProvider.defaultCacheManager` (the cache the cards use) and is decoded with `instantiateImageCodec(targetWidth: 180)`. Failures go to the console (`Home map: no photo for a pin`), and a failed URL is retried with the next pins. Tests: the page redraws a pin with its photo (fake loader), and `renderFoxMapMarker` (the native drawing step, now top level for tests) puts the photo's colour in the middle of the circle. Full suite 2818 passed; analyze, format, isolation clean. Applied to `local/preview-auth` (a14123c0). Confirmed on the owner's iPhone 13: the pins show their photos (2026-12-22).
- **Local test data (not committed):** 18 more reels with their own listings for Photo & video, Lights and Host & DJ (`local-catreel-more-*`, `local-catlisting-more-*`), and 12 Foxers without reels in those categories (`local-catlisting-nr-*`, stock photos; one per category has none). Scripts in the scratchpad `catreels/`.
- **Provider pins by name (owner, 2026-12-22):** owner decided there are no "gear"/"services" terms; a Provider's pin uses the Provider's name. API #872 `cd2c2712`: each map pin has `ownerId` (map test asserts it; full API suite 4888 passed; CI passed). Mobile #750 `6210c1c9`: the card's top line is "<Provider> · <category>"; Details opens the Provider's profile (`/foxer/<ownerId>`), I'm in opens the step-by-step booking (mobile #765); events and venues unchanged. Full suite 2821 passed; analyze, format, isolation clean. Applied to `local/preview-auth` and the API's `local/preview-reels`.
- **Next steps:**
  1. Owner checks the map on the iPhone (`local/preview-auth`, local API on `local/preview-reels`): pins stay put while dragging, pin and bubble taps work, bubbles split as the camera comes down, photos show in pins, the Category button and the restored header.
  2. Fix whatever that check finds on `feat/home-category-reels`, then cherry-pick to `local/preview-auth`.
  3. Merge API #872, then mobile #750 (after API #864, #866 and mobile #747).
- **Working branches:**
  - library: `docs/eyyannnn-foxpassport-workspace` (checkpoint 2026-12-21: PR https://github.com/FORHU/forhu_development_library/pull/217, merged into staging)
  - `fox-passport-republic-api`: `feat/feed-provider-categories` (worktree `scratchpad/api-feedcats`), PR https://github.com/FORHU/fox-passport-republic-api/pull/872. The superseded `feat/reel-package-categories` (PR #869) is closed; the branch is kept.
  - `fox-passport-republic-mobile`: `feat/home-category-reels` (worktree `scratchpad/mobile-reelcats`), PR https://github.com/FORHU/fox-passport-republic-mobile/pull/750
- **PR mode:** `auto` (visibility: `ready`)
- **Issues:** `fox-passport-republic-api#871`, `fox-passport-republic-mobile#748`. The old `fox-passport-republic-api#868` and PR #869 are closed as superseded (owner's OK, 2026-12-21). Board status not set (the token lacks the `project` scope).
- **Blockers and open questions:**
  - Pins use exact listing coordinates, as asked; there is no option to blur them.
  - The seven row categories are my pick, in planning order.
- **Last verified:** 2026-12-21

## Deliverables & Architecture Reference

- [architecture.md](../../deliverables/eyyannnn/2026-12-21-home-category-reels/architecture.md)
- [deliverables.md](../../deliverables/eyyannnn/2026-12-21-home-category-reels/deliverables.md)
- [diagrams.md](../../deliverables/eyyannnn/2026-12-21-home-category-reels/diagrams.md)
