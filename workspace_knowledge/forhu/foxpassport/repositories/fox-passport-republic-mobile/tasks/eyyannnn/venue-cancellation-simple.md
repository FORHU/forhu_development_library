---
title: Flexible or Non-refundable cancellation (mobile#502)
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Flexible or Non-refundable cancellation (mobile#502)

## Status and resume point

- **State:** done (code and automated checks; waiting for review and merge)
- **Done so far:**
  - Found the API and web already support `cancellationType` with `flexibleRefundPercent` and `flexibleRefundHours`: mobile only (eyyannnn, 2026-11-27)
  - Venue studio: Flexible (refund 50/75/100%, 24 hours / 48 hours / 7 days) or Non-refundable, with a preview of the guests' wording; read back from the venue's policy (eyyannnn, 2026-11-27)
  - Booking review shows the venue's own terms instead of the fixed "Free cancellation for 48 hours." (eyyannnn, 2026-11-27)
  - Tests; analyze clean, isolation OK, `flutter test` 2021 passed; moved apart from #551 to merge cleanly (eyyannnn, 2026-11-27)
  - PR [mobile#553](https://github.com/FORHU/fox-passport-republic-mobile/pull/553) → `staging` (`Closes #502`), linked, card in Dev - Done; CI `build_and_test` passed (eyyannnn, 2026-11-27)
- **Next steps:**
  1. Review of mobile#553; on merge, card to Merged at staging; remove the worktree.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-mobile`: `feat/venue-cancellation-simple` (pushed, worktree `active_workspace/fox-passport-republic-mobile-cancel`), clean
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-mobile#502` (https://github.com/FORHU/fox-passport-republic-mobile/issues/502), board status `Dev - Done`
- **Blockers and open questions:** none. Not tried on a phone.
- **Last verified:** 2026-11-27

## Objective

Owners pick Flexible (their refund and deadline) or Non-refundable, and citizens read those terms before paying.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-11-27-venue-cancellation-simple/architecture.md)
- **Deliverables:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-11-27-venue-cancellation-simple/deliverables.md)
- **Diagrams:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-11-27-venue-cancellation-simple/diagrams.md)
