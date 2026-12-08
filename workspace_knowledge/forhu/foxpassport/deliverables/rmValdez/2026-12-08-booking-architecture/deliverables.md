---
title: Booking Architecture (Proposed) Deliverables & Execution Plan
status: active      # active | completed | deprecated
updated: 2026-12-08
created_by: rmValdez
updated_by: []
---

# Booking Architecture (Proposed) Deliverables & Implementation Plan

**Proposal only, revision 3.** No development issues or tasks are created until rmValdez approves.

## 1. Deliverables Breakdown

- The proposal and its comparison with today ([architecture.md](architecture.md)).
- After approval: the shared lifecycle contract, then issues per phase.

## 2. Step-by-Step Implementation Process

- [x] Phase 0: proposal compared with API, web and mobile `staging` (2026-12-08); three wrong entries in the first draft corrected.
- [x] Phase 0b: revision 2 after rmValdez's review: four methods; Request as a workflow; no table merge; lifecycle mapping, paid admission, Experience, Unlisted, Deposit, legacy `/matches` inventory, impact on existing areas.
- [x] Phase 0c: revision 3: current architecture kept as the verified baseline (three domains); status meanings checked in code; money lifecycle documented separately; payout categories inventoried (dev: 0 payouts); compatibility requirements; current, proposed, transition and money-flow diagrams.
- [ ] Phase 1: rmValdez reviews revision 3 and answers §4.
- [ ] Phase 2: shared lifecycle contract (states, transitions) with the per-domain mapping, no schema change.
- [ ] Phase 3: legacy `/matches` migration (§7 of the architecture), web and mobile first, API last.
- [ ] Phase 4+: methods and settings in the order rmValdez sets (launch priorities decided separately).

## 3. Acceptance Criteria (for the proposal)

- [x] Every current flow mapped to a method and a workflow, with sources.
- [x] Dimensions separated: methods, workflows, visibility, payment terms, capacity and availability, lifecycle.
- [x] Impact on payments, payouts, settlement, stamps, attendance and permissions.
- [x] Legacy `/matches` dependency inventory with migration requirements and regression risks.
- [x] Status meanings verified before mapping (architecture §4.1); money lifecycle separate (§4.3); payout categories and data (§4.4); compatibility requirements (§12); four diagrams (§11).
- [ ] Approved by rmValdez.

## 4. Direction so far and open questions

Direction from rmValdez's review (2026-12-08), proposal still unapproved:

1. Methods: Admission, Reservation, Experience, Package (provisionally); Request becomes a workflow.
2. Don't merge booking tables; standardise the lifecycle first.
3. Paid admission in the target architecture; launch priority decided separately.
4. Experience stays a distinct method; not implemented yet.
5. Unlisted and Deposit stay proposed; rules documented before deciding launch need.
6. Legacy `/matches` not removed until dependencies are migrated and verified.

Open questions (revisions 2 and 3):

1. Revision 3 recommends disputes and refunds live in the money lifecycle, not as booking states, and "completed" splits into Attended (event bookings) and Fulfilled (item bookings) (§4.1–4.2). Agree?
2. Paid admission: is an attendee name required per ticket; who may create ticketed events and set prices; platform fee on tickets (§5)?
3. Experience at a Place: allowed only for sessions not open to strangers (§6)?
4. Existing open legacy matches: answer, expire or migrate (§7)?
5. `VenuePackage`: build it as Reservation of a Venue's own packages, or remove it (§10)?
6. Production payout data: counts per category and source domain are needed before any payout-category change (dev has none; production not checked) (§4.4).
7. Item bookings refunded after completion: their payout isn't reversed by the current refund path (§4.3). Investigate as its own issue?
