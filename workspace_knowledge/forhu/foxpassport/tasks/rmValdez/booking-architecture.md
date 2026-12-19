---
title: Booking architecture proposal (methods, workflows, shared lifecycle)
status: active     # active until State is done, then archived
updated: 2026-12-12
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Booking architecture proposal (methods, workflows, shared lifecycle)

## Status and resume point

- **Non-destructive dependency refresh (2026-12-18):** read-only search across the current staging-based API/Web/Mobile worktrees found `VenuePackage` only in API Prisma schema (`VenuePackage` model and `Venue.packages` relation) and the migration that creates `venue_packages` plus its cascading FK to `venues`. No direct `VenuePackage`/`venue_packages` references were found in API runtime/tests or Web `src` and Mobile `lib`/`test`. This establishes only the current source footprint; it does not establish that the table has no production rows, that no dynamic/legacy client uses it, or that it is safe to remove. No table, data or migration was changed. GitHub/PR #703 live state is unavailable through the current proxy. **Next:** obtain an authorized admin-only aggregate count and historical-use review; keep the model and table intact until then. Migration remains unauthorized.

- **State:** in progress (all 7 open questions answered 2026-12-12 and recorded in ADR 0015; the migration itself is **not** authorized)
- **Done so far:**
  - Revision 1: proposed booking methods and settings compared with API, web and mobile `staging` (API `7b540a87`, web `5c01d95b`, mobile `f19eb3d`); three wrong entries in the first draft corrected after checking the code (rmValdez, 2026-12-08).
  - Revision 2 (rmValdez's review): methods Admission, Reservation, Experience, Package; Request as a workflow; no merging of booking tables; paid admission, Experience, Unlisted, Deposit, legacy `/matches` dependency inventory, impact table (rmValdez, 2026-12-08).
  - Revision 3 (rmValdez's review): current architecture kept as the baseline (event, item and legacy match domains); status meanings verified in code (event "completed" = checked in; item "completed" = delivered; event "disputed" never set); money lifecycle separate; payout categories inventoried: the gear and service categories each point at two tables; dev has 0 payouts (read-only query), production not checked; item refunds after completion don't reverse payouts (gap); compatibility requirements; current, proposed, transition and money-flow diagrams (rmValdez, 2026-12-08).
  - Owner answered the 7 open questions (2026-12-12); recorded in [deliverables.md §4](../../deliverables/rmValdez/2026-12-08-booking-architecture/deliverables.md) and API ADR 0015, [PR api#703](https://github.com/FORHU/fox-passport-republic-api/pull/703) (docs only, to `staging`, unmerged). Payout-reversal gap filed as [api#702](https://github.com/FORHU/fox-passport-republic-api/issues/702) (rmValdez, 2026-12-12).
- **Next steps:**
  1. Review and merge ADR PR api#703 (docs only).
  2. Production payout counts per category and source domain: only an authorized infrastructure/database administrator, read-only, aggregates only (production access unconfirmed).
  3. `VenuePackage` dependency analysis (API, web, mobile, database records, migrations) before any removal.
  4. Only after separate approval: the shared lifecycle contract, then issues per phase. The decisions are not authorization to migrate.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `docs/booking-architecture-decisions` in `active_workspace/_wt-booking-adr` (PR api#703).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** [api#702](https://github.com/FORHU/fox-passport-republic-api/issues/702) (payout reversal). Phase issues wait for migration approval.
- **Blockers and open questions:** production payout counts need an authorized administrator; migration approval pending.
- **Last verified:** 2026-12-12

## Objective

One consistent booking experience across event bookings, item bookings and match requests, without breaking payments, payouts, settlement, stamps, check-in or guest lists.

## Affected repositories

- `fox-passport-republic-api`, `fox-passport-republic-app`, `fox-passport-republic-mobile` (analysis only)

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/rmValdez/2026-12-08-booking-architecture/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/rmValdez/2026-12-08-booking-architecture/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/rmValdez/2026-12-08-booking-architecture/diagrams.md)
