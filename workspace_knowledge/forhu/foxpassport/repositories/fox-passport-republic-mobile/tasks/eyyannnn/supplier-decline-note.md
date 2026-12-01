---
title: Send a Supplier's decline reason and note, and show them to the Event Foxer (mobile#513)
status: done
updated: 2026-11-25
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Send a Supplier's decline reason and note, and show them to the Event Foxer (mobile#513)

## Status and resume point

- **State:** done (merged to `staging` 2026-11-25, card in Merged at staging)
- **Done so far:**
  - Issue mobile#513 (board In progress); branch `feat/supplier-decline-note` from `feat/venue-decline-reasons` (#512 not merged yet) (eyyannnn, 2026-11-25)
  - Reason API spelling and `needsNote`; `BookingDecline.note` and `body`; note field in the decline sheet (required for Something else); both decline paths send `reason`/`note`; `BookedSupplier.declineReason`/`declineNote`; booked event shows them (eyyannnn, 2026-11-25)
  - PR [mobile#515](https://github.com/FORHU/fox-passport-republic-mobile/pull/515) → `staging`, linked to #513, card in Dev - Done (eyyannnn, 2026-11-25)
- **Next steps:**
  1. Review of mobile#515, after #512. **Merge only once api#488 is deployed**: the current API rejects `reason`/`note` on review.
  2. On merge, move #513 to To QA.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-mobile`: `feat/supplier-decline-note` (pushed, 227e44f), clean
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-mobile#513` (https://github.com/FORHU/fox-passport-republic-mobile/issues/513), board status `Merged at staging`, closed (merged to staging)
- **Blockers and open questions:** none; merge order recorded above.
- **Last verified:** 2026-11-25

## Objective

Let the venue or Provider add a note when declining, send the reason and note to the API (api#476), and show them to the Event Foxer on the booked event.

## Affected repositories

- `fox-passport-republic-mobile`: spaces models, repository, decline sheet, requests page, booked-event page.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-11-25-supplier-decline-note/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-11-25-supplier-decline-note/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-11-25-supplier-decline-note/diagrams.md)

## Requirements

- **In scope:** note field, sending reason and note, showing them on the booked event.
- **Out of scope:** the Overview needs-attention wording; web.

## Acceptance criteria

See the execution plan.

## Testing requirements

`flutter gen-l10n`, `dart format`, `flutter analyze`, `tools/check_feature_isolation.sh`, `flutter test`.

## QA outcomes

Run 2026-11-25 on `feat/supplier-decline-note`:

- gen-l10n, format: done
- `flutter analyze`: no issues
- Feature isolation: no new cross-feature imports
- `flutter test`: 1943 passed (new: model, sheet note, booked-event reason and note; updated expectations for the reason in the decline body)
- CI `build_and_test` on mobile#515: passed
- Not tested on a phone
