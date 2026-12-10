---
title: Bookings only for your own event, never confirmed before payment (api#672, audit SEC-01)
status: archived   # active until State is done, then archived
updated: 2026-12-10
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Bookings only for your own event, never confirmed before payment (api#672)

## Status and resume point

- **State:** done (PR api#674 merged into `staging` 2026-12-10 09:18 UTC, `2531c6a`)
- **IDE:** Claude Code (audit fix track, see [ide-work-split](../../../../tasks/rmValdez/ide-work-split.md)).
- **Done so far:**
  - First fix of the security group, after the payments group (owner: "proceed next tasks", 2026-12-10). Issue api#672, board `In progress`. Worktree `_wt-api-sec01`, branch `fix/booking-own-event-only` from `staging` `93c758b` (rmValdez, 2026-12-10).
  - Fix in `BookingSvc.createBooking`, existing-event branch: refuses an event that isn't the caller's (`event.clientId !== userId`, 403), and no longer creates a booking `confirmed` for `priority_access` holders; only payment confirms. App flows are unaffected: `bookFromTemplate` creates the event for the booker; web drafts follow its own event request; mobile books venues directly (rmValdez, 2026-12-10).
  - New `tests/booking.own-event-only.spec.ts` (3; 2 fail on old `staging`). validate, rbac, lint (0 errors), tsc, build passed; 193 related specs passed; DB specs only in CI (local test DB behind on migrations). PR https://github.com/FORHU/fox-passport-republic-api/pull/674 (`Closes #672`) (rmValdez, 2026-12-10).
- **Next steps:**
  1. Done: the owner merged api#674; api#672 closed (merged to staging), board Dev - Done (rmValdez, 2026-12-10).
  - Verified 2026-12-10: branch updated with `staging` after the payment fixes merged (clean, the only shared file `booking.service.ts` merged automatically); tsc and the SEC-01 and payment specs passed on the combined code (43); CI Lint, Build & Test passed on the combined code; diff reviewed: refusal before anything is created, no unpaid confirmed booking, venue and template flows unchanged.
  2. Build the Level 5 window in api#675 when it is scheduled (decided, see below).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `fix/booking-own-event-only` (worktree `_wt-api-sec01`, committed and pushed; PR api#674).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#672` (https://github.com/FORHU/fox-passport-republic-api/issues/672), board `In progress`. From the [audit](../../../../tasks/rmValdez/independent-engineering-audit.md), SEC-01.
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-10

## Product decision: `priority_access` = earliest booking window

**Decided by the owner on 2026-12-10:** Level 5 gets a separate, earliest booking window, set by a date on each eligible package (Level 5, then Early Bird for Levels 1 to 4, then public). Payment, capacity, approval and authorization are unchanged. Tracked in [api#675](https://github.com/FORHU/fox-passport-republic-api/issues/675) (To-Do, not built).

The proposal it came from: Also posted on [api#672](https://github.com/FORHU/fox-passport-republic-api/issues/672#issuecomment-7580859644).

Level 5 members get an exclusive early booking window for eligible experiences before general availability. Early access must not:
- bypass payment;
- bypass host approval;
- override availability or capacity limits;
- confirm unpaid bookings automatically;
- weaken booking authorization or security rules.

**Open point:** Level 1's `early_bird` perk already books a package before its `publicOpenAt`, and Level 5 members hold it too. So the Level 5 window has to open before the Early Bird window (a set time before it, or a separate `priorityOpenAt`) to add anything.

## Investor payout timing, checked against the code (2026-12-10)

Investor revenue shares are **released at booking completion, with the owner's payout, not when the client pays**. `PayoutSvc.createPayoutsForEventBooking` runs when the event booking completes (door check-in or marked completed). For each venue line, and for the Event Foxer's commission, `splitForInvestors` takes the investor's cut out of that payout and sends it as its own `investor_revenue_share` payout in the same run.

- **Which investments qualify:** `active`, accepted by the owner, a share above 0%, and `shareEndsAt` later than the booking's **payment date** (`eventBookingPaidAt`). An investment that ended between payment and completion still earns on that booking.
- **The percent:** the investment's current `revenueSharePercent`, read at completion.
- **Gear and service booked on their own:** no investor split (`createPayoutsForAssetBooking` / `createPayoutsForServiceBooking`).
- **Holds, onboarding and refunds** apply to investor payouts like any other payout: an admin hold, no Stripe payout account (retried later), or a refunded booking (never completes).

This matches the owner's rule: eligibility is fixed by the qualifying payment, and the release waits for the payout milestone. Owner (2026-12-10): no change now, because the percent can't change after acceptance; store it at payment time if changing it is ever supported. One gap: the percent is not fixed at payment. If an investment's percent could change between payment and completion, it should be stored at payment. Today the percent is set when the investment is accepted.

## Objective

A booking on an existing event is the event client's own, and no booking is confirmed before it is paid.

## Affected repositories

- `fox-passport-republic-api`: `src/modules/booking/booking.service.ts`, new spec.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/rmValdez/2026-12-10-booking-own-event-only/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/rmValdez/2026-12-10-booking-own-event-only/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/rmValdez/2026-12-10-booking-own-event-only/diagrams.md)
