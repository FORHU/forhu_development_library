---
title: Listing photo carries over, and loading outlines instead of spinners
status: done
created: 2026-12-23
updated: 2026-12-28
created_by: eyyannnn
owner: eyyannnn
updated_by: [eyyannnn]
repositories: [fox-passport-republic-mobile]
---

# Listing photo carries over, and loading outlines instead of spinners

**Issues:** FORHU/fox-passport-republic-mobile#785 (in progress). No board status: the `gh` token lacks the `project` scope.
**PR mode:** auto
**Deliverables & Architecture Reference:** [2026-12-23-photo-carry-and-outlines](../../../../deliverables/eyyannnn/2026-12-23-photo-carry-and-outlines/deliverables.md)

## Objective

From the citizen-side rating (2026-12-23), the owner asked for two of the cheap wins: the listing photo carries over from its card into its page, and outlines instead of spinners while screens load.

## Status and resume point

- **Update (2026-12-28):** done. Every PR for this task is merged into `staging` (by rmValdez, 2026-12-23); linked issues closed. Nothing left to do.
- **State:** in progress, waiting for CI and review. [FORHU/fox-passport-republic-mobile#786](https://github.com/FORHU/fox-passport-republic-mobile/pull/786) to `staging` (Closes #785), branch `feat/photo-carry-and-outlines` at c738a803 (worktree `scratchpad/mobile-hero`, clean).
- **Done (2026-12-23):** `ListingHero` (`lib/shared/widgets/listing_hero.dart`, tag `listing-photo:<kind>:<id>`, the first copy per route holds the tag) on Search cards, Home package rows and Foxer profile offers, landing on the venue gallery, event header and gear and service summary card. `DetailLoading`, `ListLoading`, `CardsLoading` (`lib/shared/widgets/loading_outlines.dart`) replace spinners on Search, venue and event details (real photo at once, back button), public event, the gear and service pass, the wallet and Messages. An earlier claim that Home and Bookings used spinners was wrong: they already had outlines.
- **Checks (2026-12-23):** format, `gen-l10n`, analyze, feature isolation clean; 12 new tests; full suite 2,909 passed.
- **Phone build:** merged into `local/preview-demo` (61a0b4e3; import conflict with #770 resolved by keeping both). 1,122 related tests passed on it with Flutter 3.47.7.
- **Next:**
  1. CI on #786, then review and merge (not ours to merge). Overlaps #769, #770, #781, #784 in the item pages; whichever merges second merges `staging` in.
  2. After it merges into `staging`, the checkpoint closes #785 and marks this `done`.
- **Last verified:** 2026-12-23.
