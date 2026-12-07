---
title: Preview a service listing while creating it (mobile#539)
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Preview a service listing while creating it (mobile#539)

## Status and resume point

- **State:** done (code and automated checks; waiting for review and merge)
- **Done so far:**
  - Issue [mobile#539](https://github.com/FORHU/fox-passport-republic-mobile/issues/539) created, assigned and set to `In progress` on board 29. Branch `feat/service-create-preview` created from `origin/staging` (`7bfaca1`) in a worktree at `active_workspace/fox-passport-republic-mobile-service-preview`. Deliverables package written. (eyyannnn, 2026-11-27)
  - Built: `lib/shared/catalog/listing_header.dart` (photo + back, category, title, "city · rate"; now used by `ItemBookingPage`, which looks unchanged); `listing_labels.dart` (the studio's category, rate and condition names, moved out of `listing_studio_page.dart`); `ListingPreviewPage` (banner, header, About, Where, travel, gear condition and count, other photos, disabled Book; Back pops the `Navigator`); Preview action in the `ListingStudioPage` app bar (reads the draft at the tap); 11 ARB strings; 5 tests in `test/features/spaces/listing_preview_test.dart`. (eyyannnn, 2026-11-27)
  - Code review passed; it fixed the preview's category label to match the booking page (the specialty name, not "Group · name"). Checks: gen-l10n, format and analyze clean; full `flutter test` 2012 passed; feature isolation shows no new cross-feature imports. Commit `4224e8b`, pushed; PR [mobile#540](https://github.com/FORHU/fox-passport-republic-mobile/pull/540) to `staging` (`Closes #539`); card moved to `Dev - Done`. (eyyannnn, 2026-11-27)
- **Next steps:**
  1. Review of mobile#540; on merge, close #539 and move it to To QA.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace` (pull request: none); `fox-passport-republic-mobile`: `feat/service-create-preview` (worktree `active_workspace/fox-passport-republic-mobile-service-preview`, clean, pushed; PR #540).
- **PR mode:** `auto` (visibility: `ready`; project default).
- **Issues:** `fox-passport-republic-mobile#539` (https://github.com/FORHU/fox-passport-republic-mobile/issues/539), board status `Dev - Done`.
- **Blockers and open questions:** none.
- **Last verified:** 2026-11-27 (gen-l10n, format, analyze, full flutter test 2012 passed; CI `build_and_test` passed; not tried on a phone).

## Objective

Let a Provider see a service or gear listing the way guests will see it, from the form, before it's submitted. This matches the web's preview in fox-passport-republic-app#405. The acceptance criteria are the checklist on mobile#539.

## Affected repositories

- `fox-passport-republic-mobile`: the shared listing header, the preview page and the Preview action.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-11-27-service-create-preview/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-11-27-service-create-preview/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-11-27-service-create-preview/diagrams.md)

## Requirements

- **In scope:** the Preview action on the service and gear form (new and existing listings); a preview built from the form with no API calls; Back keeps the form; the header is shared with the booking page.
- **Out of scope:** venues (they already preview the saved page), events and packages, and any API change.
