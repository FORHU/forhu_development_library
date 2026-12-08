---
title: Booking architecture proposal (methods, workflows, shared lifecycle)
status: active     # active until State is done, then archived
updated: 2026-12-08
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Booking architecture proposal (methods, workflows, shared lifecycle)

## Status and resume point

- **State:** in progress (proposal revision 3 written; not approved; no issues, tasks or code)
- **Done so far:**
  - Revision 1: proposed booking methods and settings compared with API, web and mobile `staging` (API `7b540a87`, web `5c01d95b`, mobile `f19eb3d`); three wrong entries in the first draft corrected after checking the code (rmValdez, 2026-12-08).
  - Revision 2 (rmValdez's review): methods Admission, Reservation, Experience, Package; Request as a workflow; no merging of booking tables; paid admission, Experience, Unlisted, Deposit, legacy `/matches` dependency inventory, impact table (rmValdez, 2026-12-08).
  - Revision 3 (rmValdez's review): current architecture kept as the baseline (event, item and legacy match domains); status meanings verified in code (event "completed" = checked in; item "completed" = delivered; event "disputed" never set); money lifecycle separate; payout categories inventoried: the gear and service categories each point at two tables; dev has 0 payouts (read-only query), production not checked; item refunds after completion don't reverse payouts (gap); compatibility requirements; current, proposed, transition and money-flow diagrams (rmValdez, 2026-12-08).
- **Next steps:**
  1. rmValdez reviews revision 3 and answers the open questions in [deliverables.md §4](../../deliverables/rmValdez/2026-12-08-booking-architecture/deliverables.md).
  2. Production payout counts per category and source domain (how to check is rmValdez's call).
  3. Only after approval: the shared lifecycle contract, then issues per phase.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; no code repositories.
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** none (by decision, until the proposal is approved).
- **Blockers and open questions:** waiting for rmValdez's review.
- **Last verified:** 2026-12-08

## Objective

One consistent booking experience across event bookings, item bookings and match requests, without breaking payments, payouts, settlement, stamps, check-in or guest lists.

## Affected repositories

- `fox-passport-republic-api`, `fox-passport-republic-app`, `fox-passport-republic-mobile` (analysis only)

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/rmValdez/2026-12-08-booking-architecture/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/rmValdez/2026-12-08-booking-architecture/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/rmValdez/2026-12-08-booking-architecture/diagrams.md)
