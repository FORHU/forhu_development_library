---
title: Static Things to know section on the venue page (api#433)
status: active     # active until State is done, then archived
updated: 2026-11-25
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Static "Things to know" section on the venue page (api#433)

## Status and resume point

- **State:** in progress (app#423 merged; which area QA meant is unconfirmed)
- **Done so far:**
  - Traced QA's "area is static"; `HouseRules` hardcoded safety equipment, rules and a refund promise the API doesn't honor (rmValdez, 2026-11-25).
  - Fixed in `VenueExtras.tsx`; `houseRules.test.tsx` added (rmValdez, 2026-11-25).
  - The owner confirmed the no-refund wording and the PR (rmValdez, 2026-11-25).
  - `af75bff0`, [app#423](https://github.com/FORHU/fox-passport-republic-app/pull/423), CI passing, merged into `staging` 2026-11-25 (rmValdez, 2026-11-25).
  - Asked yzaBellaSP on #433 which area was meant (rmValdez, 2026-11-25).
- **Next steps:**
  1. Read QA's answer on #433: "Things to know" (fixed), the Policies panel, or the Service Area map. Then close #433 and #434, or scope the rest.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-app`: `fix/venue-static-things-to-know` from `staging` `f5480769` (merged, kept).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#433` (https://github.com/FORHU/fox-passport-republic-api/issues/433), open, board status moved from `Rejected` to `In progress`. Epic #434 left at `Rejected`.
- **Blockers and open questions:** which area QA meant.
- **Last verified:** 2026-11-25

## Objective

The venue page shows only what the venue set, and the refund the API really gives.

## Affected repositories

- `fox-passport-republic-app`: venue page.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/rmValdez/2026-11-25-venue-static-things-to-know/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/rmValdez/2026-11-25-venue-static-things-to-know/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/rmValdez/2026-11-25-venue-static-things-to-know/diagrams.md)

## Acceptance criteria

- No invented rules, safety equipment or refund terms.
- Cancellation text matches `RefundSvc.computeRefund`.
- QA accepts #433.

## QA outcomes

Run 2026-11-25:

- `validate`, `type-check`, `build`: passed. `lint`: 0 errors.
- `test`: 1219/1220. The one failure was already there (`permissions.test.ts`, skipped in CI).
- Browser (local web, dev API; 1366px and iPhone 13): "test" (Flexible, two rules) and "Partner Tagaytay Villa" (no policy) render correctly.

## Known limitations

- The non-refundable and no-rules states are covered by tests only.
