---
title: Venue declines a booking with a reason and can block the day (mobile#511)
status: done
updated: 2026-11-25
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Venue declines a booking with a reason and can block the day (mobile#511)

## Status and resume point

- **State:** done (merged to `staging` 2026-11-25, card in To QA)
- **Done so far:**
  - Issue mobile#511; branch; plan (eyyannnn, 2026-11-25)
  - `BookingDeclineReason` (cause, block default), `BookingDecline`, `VenueRequest.venueId`; `BookingDeclineSheet`; both decline paths on the requests page use it and block the day after (eyyannnn, 2026-11-25)
  - Decided while building: no note field until the API can store one, so nothing typed is thrown away; the issue was updated to say so (eyyannnn, 2026-11-25)
  - PR [mobile#512](https://github.com/FORHU/fox-passport-republic-mobile/pull/512) → `staging`, linked to #511, card in Dev - Done (eyyannnn, 2026-11-25)
- **Next steps:**
  1. Wait for review of mobile#512; when it merges, move #511 to To QA.
  2. Offer the API follow-up: store the reason and a note on decline and show them to the Event Foxer; then add the note field.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-mobile`: `feat/venue-decline-reasons` (pushed, c3ff7ef), clean
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-mobile#511` (https://github.com/FORHU/fox-passport-republic-mobile/issues/511), board status `Merged at staging`, closed (merged to staging)
- **Blockers and open questions:** the reason isn't sent: the API's review endpoint takes only `cause: busy | other`.
- **Last verified:** 2026-11-25

## Objective

A venue (or a Provider) declining a booking request, or leaving a booked event, picks a reason and can block that day on its calendar in the same step, following the design canvas's Venue Foxer page (VenueDecline, VenueDetail).

## Affected repositories

- `fox-passport-republic-mobile`: all of it.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-11-25-venue-decline-reasons/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-11-25-venue-decline-reasons/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-11-25-venue-decline-reasons/diagrams.md)

## Requirements

- **In scope:** reason sheet, block the day, cause mapping, copy, tests.
- **Out of scope:** storing the reason and note (API), showing them to the Event Foxer, the website.

## Acceptance criteria

See the execution plan.

## Testing requirements

`flutter gen-l10n`, `dart format`, `flutter analyze`, feature isolation scan, `flutter test`.

## QA outcomes

Run 2026-11-25 on `feat/venue-decline-reasons`:

- `flutter gen-l10n`: passed
- `dart format --set-exit-if-changed lib test`: passed
- `flutter analyze`: no issues
- Feature isolation: the new sheet imports only `spaces` and shared code
- `flutter test`: 1937 passed (full suite)
- PR CI (`build_and_test`) on mobile#512: passed
- Not tested on a real phone

## Known limitations

- The Event Foxer doesn't see the reason yet (API).
- Only the event's start day is blocked; a multi-day event's other days aren't.
