---
title: Free events row in Search's Recommended list
status: done
created: 2026-12-23
updated: 2026-12-23
created_by: eyyannnn
owner: eyyannnn
updated_by: []
repositories: [fox-passport-republic-mobile]
---

# Free events row in Search's Recommended list

**Issues:** FORHU/fox-passport-republic-mobile#792: closed (merged to staging). No board status: the `gh` token lacks the `project` scope.
**PR mode:** auto
**Deliverables & Architecture Reference:** [2026-12-23-search-free-events](../../../../deliverables/eyyannnn/2026-12-23-search-free-events/deliverables.md)

## Objective

The owner asked where a citizen finds free events. Nowhere from the main screens: Home's "Free events to join" row went with the Home video grid redesign (2026-12-10, a teammate's change), and `/free-events` was only linked from inside a free event. The owner chose the Search Recommended row that `HANDOFF.md` describes, over bringing back the Home row.

## Status and resume point

- **State:** done. [FORHU/fox-passport-republic-mobile#793](https://github.com/FORHU/fox-passport-republic-mobile/pull/793) (Closes #792) merged into `staging` by rmValdez on 2026-12-23; #792 closed (merged to staging). Branch `feat/search-free-events` at c888d702 (worktree `scratchpad/mobile-free`, clean).
- **Done (2026-12-23):** `SearchSuggestion.route` (a page opened instead of a search, not kept under Recent); `searchRecommendations(l10n, freeEvents:)` adds "Free events to join" · "Free entry" (`searchSuggestFreeEvents`, `searchSuggestFreeEntry`) while `publicEventsEnabledProvider` is on. Not "near you": the list opens on "Any city".
- **Checks (2026-12-23):** format, `gen-l10n`, analyze, feature isolation clean; 2 new tests; full suite 2,898 passed, 1 failed (`voice_recorder_bar_test.dart` under load; 3 of 3 alone; untouched by this branch; same file flaked on #773 today).
- **Phone build:** merged into `local/preview-demo` (802137b3, clean).
- **Next:** none.
- **Last verified:** 2026-12-23.
