---
title: Booking polish from the Events booking canvas
status: archived
updated: 2026-12-18
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Booking polish from the Events booking canvas

## Status and resume point

- **State:** done (PR #695 merged into `staging` 2026-12-18, CI pass)
- **Done so far:** compared the canvas "Events booking" page with the app; most screens exist, app-only gaps narrowed to four (eyyannnn, 2026-12-17). Issue created (eyyannnn, 2026-12-17). Built the four booking changes, plus the Package details fixes folded in at the user's request: share and save on the photo, "Required" label, When/Where sub-lines, "n of n included" count. Moved `favorites_repository.dart` to `lib/shared/favorites/` (isolation baselines shrank by two). Full CI on Flutter 3.47.7: 2548 tests pass; PR #695 CI pass (eyyannnn, 2026-12-17).
- **Next steps:** none for this task. Follow-up: test the booking screens on the iPhone. The API-dependent gaps stay on api#815 and api#816.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-mobile`: `feat/booking-polish` (from `origin/staging` 1a1cb8a), pushed, PR https://github.com/FORHU/fox-passport-republic-mobile/pull/695; uncommitted local-only Xcode team change and swiftpm folders
- **PR mode:** `auto` (visibility: `ready`)
- **Issues:** `fox-passport-republic-mobile#693` (https://github.com/FORHU/fox-passport-republic-mobile/issues/693), board status not set (token lacks the `project` scope) Closed (merged to staging): mobile#693 (eyyannnn, 2026-12-18).
- **Blockers and open questions:** the API-dependent gaps need a separate issue after checking `fox-passport-republic-api`.
- **Last verified:** 2026-12-18

## Objective

Bring the booking screens in line with the canvas where no API change is needed.

## Affected repositories

- `fox-passport-republic-mobile`: booking flow screens and strings.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-12-17-booking-polish/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-12-17-booking-polish/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-12-17-booking-polish/diagrams.md)

## Requirements

- **In scope:** see the architecture table.
- **Out of scope:** everything needing API data; see the architecture's "Checked and left out".

## Acceptance criteria

The four booking changes and the four Package details fixes show in the app, each covered by a test; CI passes.

## Testing requirements

`dart format`, `flutter analyze`, `tools/check_feature_isolation.sh`, `flutter test` on Flutter 3.47.7.

## QA outcomes

Pending.
