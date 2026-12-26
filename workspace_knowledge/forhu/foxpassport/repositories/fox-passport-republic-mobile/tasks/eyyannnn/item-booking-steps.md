---
title: Book a Provider's gear or service step by step
status: done
updated: 2026-12-28
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Book a Provider's gear or service step by step

## Status and resume point

- **Update (2026-12-28):** done. Every PR for this task is merged into `staging` (by rmValdez, 2026-12-23); linked issues closed. Nothing left to do.
- **2026-12-23, You're booked leads on (6c2761a3, on #769):** after paying for gear or a service, the screen offers See your booking (the item pass, replacing the steps), Message the Provider (reads the booking for its owner, then opens the chat), and Done; a sample has only Done. The Bookings tab refreshes once it's paid. `staging` merged in first (clean). Format, analyze, feature isolation clean; full suite 2,907 passed (6 new tests in `item_booked_next_test.dart`). PR #769 body updated. On the phone build (`local/preview-demo` e035d993).

- **2026-12-22, delivery address (bb669e2f):** separate outlined boxes (House/Unit & Street, Barangay, City/Municipality, ZIP code, Province; street and city required) and "Use my current location" via a new `shared/location/address_locator.dart` (precise fix; phone geocoder first, Mapbox `address` lookup second). Joined into the one `deliveryAddress` string, so the API is unchanged. Services keep one "Where is it?" box (owner's choice). Full suite 2786 passed. On the phone branch (0 analyzer errors).

- **2026-12-22, days picked like an event (e2220062):** a first tap picks the first day, a later tap the last, and every day in between counts; a tap before the first day, past a booked day, or after a range starts again. The "How many days?" counter is gone. Full suite 2782 passed apart from the voice recorder test, which failed once and then passed 3 of 3 on its own (timing). On the phone branch (0 analyzer errors).

- **State:** in progress. PR #765 merged into `staging` on 2026-12-22 (by rmValdez, at 83ee276f). The three commits pushed after that merge (e2220062 days like an event, bb669e2f delivery address, e9031036 coordinates) are in follow-up PR [#769](https://github.com/FORHU/fox-passport-republic-mobile/pull/769) to `staging` (Closes #764); a test merge into `staging`, together with #770, is clean. CI `build_and_test` passed at e9031036. All of it is on the phone build. Since 2026-12-22 the phone builds from `local/preview-demo` (local only): `staging` e012fae9 plus #769 and #770 merged; `local/preview-auth` is kept as it was.
- **Done so far (2026-12-22):**
  - `ItemBookingPage` is now a step flow:
    1. When (1 of 3)
    2. The details (2 of 3)
    3. Review (3 of 3)
    4. Pay
    5. You're booked
  - It has the event booking's counter and bar. The bottom bar keeps the day and total in view. Back goes one step back, and Review lines open their step.
  - Signed out, Review asks to sign in before Pay.
  - Pricing, the clash check and `_book` are unchanged.
  - Checks (Flutter 3.47.7):
    - format: pass
    - analyze: no issues
    - isolation: pass
    - full suite: 2781 passed
  - Commit `a64e0c2d`; PR #765 opened.
  - Cherry-picked onto the phone branch `local/preview-auth` (`38d68f6a`), with 0 analyzer errors.
- **Blank page fix (owner: "when i click on the details for the provider, nothing is showing", 2026-12-22):** the app theme's buttons are full width (`Size.fromHeight`), so Next beside the day and total could not lay out and the page was blank. The bar button now has `minimumSize: Size(0, 52)`. A new test opens every step with `AppTheme.light`; it failed before the fix. Commit `0d194b37`.
- **Provider name (2026-12-22):** the first step's summary reads "<Provider> · <category>" (`5604a29d`). Full suite 2782 passed; analyze, format, isolation clean. Both applied to `local/preview-auth`.
- **Next steps:**
  1. Owner tries booking gear and a service on the iPhone.
  2. Fix findings.
  3. Team lead merges #765. If #742 lands first, merge the one import line.
  4. Then the provider side: received bookings (option 2).
- **Working branches:**
  - library: `docs/eyyannnn-foxpassport-workspace`
  - `fox-passport-republic-mobile`: `feat/item-booking-steps` (worktree `scratchpad/mobile-itemsteps`), PR https://github.com/FORHU/fox-passport-republic-mobile/pull/765
- **PR mode:** `auto` (visibility: `ready`)
- **Issues:** `fox-passport-republic-mobile#764` (https://github.com/FORHU/fox-passport-republic-mobile/issues/764). Not on the board yet: the `gh` token lacks the `project` scope (`gh auth refresh -s project`).
- **Lock:** `fox-passport-republic-mobile#764` (agent `claude`)
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-22

## Objective

Citizens book a Provider Foxer's gear or service one step at a time, like event booking, instead of on one long page.

## Deliverables & Architecture Reference

[deliverables/eyyannnn/2026-12-22-item-booking-steps/](../../../../deliverables/eyyannnn/2026-12-22-item-booking-steps/)
