---
title: One booking bar on the venue page on phones (app#424)
status: done
completed_at: 2026-11-25
updated: 2026-11-25
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# One booking bar on the venue page on phones (app#424)

## Status and resume point

- **State:** done (checks and CI pass; merged to `staging`)
- **Done so far:**
  - Implemented and checked; `de0de8b4`, [PR #426](https://github.com/FORHU/fox-passport-republic-app/pull/426) (rmValdez, 2026-11-25).
  - CI passed; merged into `staging` 03:08 UTC; #424 closed (rmValdez, 2026-11-25).
- **Next steps:**
  1. Check by hand on dev after `staging` is delivered to `main` (not run): Book Now on a phone, signed in.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-app`: `fix/venue-mobile-booking-bar` from `staging` `16c54774` (merged, kept).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-app#424` (https://github.com/FORHU/fox-passport-republic-app/issues/424), closed, board status `Merged at staging`.
- **Blockers and open questions:** none.
- **Last verified:** 2026-11-25

## Objective

On phones, two Book Now bars sat on top of each other. Now there is one.

## Affected repositories

- `fox-passport-republic-app`

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/rmValdez/2026-11-25-venue-mobile-booking-bar/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/rmValdez/2026-11-25-venue-mobile-booking-bar/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/rmValdez/2026-11-25-venue-mobile-booking-bar/diagrams.md)

## Acceptance criteria

- One booking bar at phone and tablet width, with the price, rating, Custom Experience and Book Now.
- Desktop unchanged.

## QA outcomes

Run 2026-11-25:

- `validate`, `type-check`, `build`: passed. `lint`: 0 errors.
- `test`: 1219/1220. The one failure was already there (`permissions.test.ts`, skipped in CI).
- Browser (local web, dev API): one bar on phone and tablet, none on desktop; Book Now goes to the sign-in prompt signed out, as on dev. Not checked signed in.

## Known limitations

- No automated test: the change only removes markup.
