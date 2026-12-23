---
title: Waitlist holds an opened spot for 2 hours
status: done
updated: 2026-12-23
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Waitlist holds an opened spot for 2 hours

## Status and resume point

- **State:** done. API PR #866 and mobile PR #747 merged into `staging` on 2026-12-22; issues api#865 and mobile#744 closed on 2026-12-23. The phone check (fill a package, join its waitlist from a second account, cancel a booking, see the hold) was not done.
- **Done so far:** API: `Waitlist.offerExpiresAt` (migration `20261221100000_waitlist_offer_hold`); `WaitlistSvc.offerOpenSpots` holds free spots for the next people in line under a per-package advisory lock; a held spot counts as taken except for its holder; booking clears the entry; a 5-minute sweep releases lapsed holds (`waitlist_hold_ended`) and offers spots freed in any way; status endpoints return `offerExpiresAt`; the package page now sends `currentAttendees` (bookings + holds), which the app needed and never got. Full suite 4872 passed on the local `_test` database. Mobile: hold shown on the package page (bookable while held) and in Bookings › Waitlist, 2-hour wording, released-hold notification opens the package; 2780 tests, analyze and format clean on Flutter 3.47.7 (eyyannnn, 2026-12-21).
- **Next steps:** merge API #866 first (migration and fields), then mobile #747; check on the phone: fill a package, join its waitlist from a second account, cancel a booking, see the hold.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace` (checkpoint 2026-12-21: PR https://github.com/FORHU/forhu_development_library/pull/217, merged into staging); `fox-passport-republic-api`: `feat/waitlist-hold` (worktree `scratchpad/api-waitlist`), PR https://github.com/FORHU/fox-passport-republic-api/pull/866; `fox-passport-republic-mobile`: `feat/waitlist-hold` (worktree `scratchpad/mobile-waitlist`), PR https://github.com/FORHU/fox-passport-republic-mobile/pull/747
- **PR mode:** `auto` (visibility: `ready`)
- **Issues:** `fox-passport-republic-api#865`, `fox-passport-republic-mobile#744`; board status not set (token lacks the `project` scope)
- **Blockers and open questions:** decided without asking: a hold that runs out removes that person from the waitlist (they can join again at the back). The package capacity check before booking is not inside the booking transaction (as before this change), so two bookings at the same instant can still both pass.
- **Last verified:** 2026-12-21

## Deliverables & Architecture Reference

- [architecture.md](../../deliverables/eyyannnn/2026-12-21-waitlist-hold/architecture.md)
- [deliverables.md](../../deliverables/eyyannnn/2026-12-21-waitlist-hold/deliverables.md)
- [diagrams.md](../../deliverables/eyyannnn/2026-12-21-waitlist-hold/diagrams.md)
