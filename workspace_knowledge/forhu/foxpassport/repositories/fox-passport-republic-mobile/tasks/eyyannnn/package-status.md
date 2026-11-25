---
title: Event Foxer package status (mobile#509)
status: done
updated: 2026-11-25
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Event Foxer package status (mobile#509)

## Status and resume point

- **State:** done (code and automated checks; waiting for review and merge)
- **Done so far:**
  - Issue mobile#509 created; branch; plan (eyyannnn, 2026-11-25)
  - `PackageStanding` (stage, answers, days left) on `SpaceListing`; Events tab status line and "See status"; Package status screen with Message, Open in builder, Send for review; Event space Home rows for packages waiting on someone (eyyannnn, 2026-11-25)
  - Code review: fixed `ref` use after an await and a wrong Home row fallback (eyyannnn, 2026-11-25)
  - PR [mobile#510](https://github.com/FORHU/fox-passport-republic-mobile/pull/510) → `staging`, linked to #509, card in Dev - Done (eyyannnn, 2026-11-25)
- **Next steps:**
  1. Wait for review of mobile#510; when it merges, move #509 to To QA.
  2. Follow-up task: venue booking decline reasons and "also block that day" (separate issue).
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-mobile`: `feat/package-status` (pushed, 6a5014d), clean
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-mobile#509` (https://github.com/FORHU/fox-passport-republic-mobile/issues/509), board status `Dev - Done`
- **Blockers and open questions:** none
- **Last verified:** 2026-11-25

## Objective

Event Foxers see where each package stands (who has answered, who is waiting, what's next) from the Events tab, a status screen, and Home, following the design canvas's Event Foxer page (PkgStatus, EFHome, EFPackages).

## Affected repositories

- `fox-passport-republic-mobile`: all of it. No API change.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-11-25-package-status/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-11-25-package-status/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-11-25-package-status/diagrams.md)

## Requirements

- **In scope:** status line per package, status screen, Home rows, copy, tests.
- **Out of scope:** editing a live package / "change waiting" (needs API); offering a new price (dropped 2026-11-24, the price stays the listing's own); the website; the Den Coins rename.

## Acceptance criteria

See the execution plan.

## Testing requirements

`flutter gen-l10n`, `dart format`, `flutter analyze`, feature isolation scan, `flutter test`.

## QA outcomes

Run 2026-11-25 on `feat/package-status`:

- `flutter gen-l10n`: passed
- `dart format --set-exit-if-changed lib test`: passed
- `flutter analyze`: no issues
- Feature isolation: new files import only `spaces` and shared code; messaging is passed in from the routes
- `flutter test`: 1944 passed (full suite); after the two review fixes, `test/features/spaces` 541 passed
- PR CI (`build_and_test`) on mobile#510: passed
- Not tested on a real phone

## Known limitations

- "Change waiting" on a live package and offering a new price are not shown (no API for them).
- The Events list is cached by the API for a short time, so a fresh answer can take a moment to show there; the status screen reads fresh.
