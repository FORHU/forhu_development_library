---
title: A cancelled paid booking frees its dates (api#545)
status: done
updated: 2026-12-03
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# A cancelled paid booking frees its dates (api#545)

## Status and resume point

- **State:** done (merged into `staging` in api#598, 2026-12-03)
- **Done so far:**
  - Issue api#545 moved to In progress on board 29; branch `fix/cancelled-booking-frees-dates` cut from `origin/staging` (eyyannnn, 2026-12-03)
  - Answered the issue's questions from the code: payouts and the Event Foxer's commission are created only when a booking completes, so cancelling a cancelled booking's lines changes no money; the other paid ending that should free dates is the Event Foxer declining a match (eyyannnn, 2026-12-03)
  - Built: `BookingRepo.cancelAndFreeDates` (lines then booking, one transaction; `active` keeps its lines, `completed` untouched), used by the paid branch of `cancelWithRefunds` and by `MatchSvc.declineMatch`; `tools/free-stuck-cancelled-dates.ts` (dry run by default, `--apply` frees) (eyyannnn, 2026-12-03)
  - New `tests/cancel-paid-frees-dates.integration.test.ts` (6): full, half and no refund each free venue, gear and service dates, refund the policy's amount and pay out nothing; active keeps lines; completed untouched; declined paid match frees dates. Passed (eyyannnn, 2026-12-03)
  - Tool dry run on the local dev database: 7 cancelled bookings still holding 13 lines (7 venue, 2 gear, 4 service) (eyyannnn, 2026-12-03)
  - validate, validate:rbac, build passed; lint 0 errors, 6 older warnings in other files; tsc clean (eyyannnn, 2026-12-03)
  - Full suite: 276 of 278 files passed. `refund.supplier-not-replaced.spec.ts` lacked `cancelAndFreeDates` in its mock (fixed, passes); `better-auth.brute.spec.ts` failed 2 rate-limit tests only inside the full run (passes alone, on this branch and on one without the change) (eyyannnn, 2026-12-03)
  - PR [api#598](https://github.com/FORHU/fox-passport-republic-api/pull/598) → `staging`, `Closes #545`; board card Dev - Done (eyyannnn, 2026-12-03)
- **Next steps:**
  1. CI on api#598; review and merge (manual). api#584, #586 and #591 change other parts of the same booking files.
  2. Run the tool's dry run on staging and production, and agree with the team before `--apply`.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-api`: `fix/cancelled-booking-frees-dates` (main clone `active_workspace/fox-passport-republic-api`, from `origin/staging` `b389bb3`)
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-api#545` (https://github.com/FORHU/fox-passport-republic-api/issues/545), board status `Merged at staging`, closed (merged to staging)
- **Blockers and open questions:** what the policy doesn't refund stays with the platform, as today; whether Suppliers get a share is a separate decision. Production count of stuck dates unknown (no access).
- **Last verified:** 2026-12-03

## Objective

When a paid booking is cancelled, its venue, gear and service dates can be booked again, with refunds and payouts unchanged.

## Deliverables & Architecture Reference

- [deliverables/eyyannnn/2026-12-03-cancelled-booking-frees-dates/](../../../../deliverables/eyyannnn/2026-12-03-cancelled-booking-frees-dates/architecture.md)

## Acceptance criteria (from the issue)

- [x] A cancelled paid booking frees its venue, gear and service dates
- [x] Full, partial and zero refunds keep the right refund and payout amounts
- [x] A booking that is already active or completed keeps its lines
- [ ] Dates already stuck are counted (local: done), and a one-off fix is agreed
- [x] Database tests: rebook after cancelling, for each kind of line and each refund amount
