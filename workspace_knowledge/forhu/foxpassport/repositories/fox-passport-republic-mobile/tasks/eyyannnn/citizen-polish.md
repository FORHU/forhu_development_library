---
title: Citizen screen polish before the demo
status: in progress
created: 2026-12-22
updated: 2026-12-22
created_by: eyyannnn
owner: eyyannnn
updated_by: []
repositories: [fox-passport-republic-mobile]
---

# Citizen screen polish before the demo

**Issues:** FORHU/fox-passport-republic-mobile#766 (in progress)
**PR mode:** auto
**Deliverables & Architecture Reference:** [2026-12-22-citizen-polish](../../../../deliverables/eyyannnn/2026-12-22-citizen-polish/deliverables.md)

## Objective

Make the citizen screens demo-ready for 2026-12-29: look through each screen and fix what looks broken.

## Status and resume point

- **State:** in progress. PR #767 merged into `staging` on 2026-12-22 (by rmValdez, at ed36757b, CI passed there). The three commits pushed after that merge (a6632262 bottom bar, a5f23ce0 Add place, eec21966 empty chat) are in follow-up PR [#770](https://github.com/FORHU/fox-passport-republic-mobile/pull/770) to `staging` (Closes #766); CI `build_and_test` passed at eec21966. #767's description was corrected to list only what it merged.
- **Done:** held chat message no longer shows a yellow underline; calendar past days are faint, not struck out; search People/Providers chips side by side; search counts singular for 1; no leading dot on "You're booked" without a date; one drag handle on the redeem sheet; Open wallet at the end of the balance card. Each has a test. Full suite 2778 passed; format, analyze, isolation pass (commit ed36757b). Cherry-picked to the phone branch `local/preview-auth` (0 analyzer errors).
- **Bottom bar lowered (a6632262):** 20 from the screen edge over a home indicator or gesture bar (was 40, from #711), 4 above on-screen buttons as before; list room under it 100 (was 120). Owner asked for Instagram-like placement.
- **Add place (a5f23ce0):** "Use my current location" fills Street, Barangay and ZIP, matches Province and City in the PSGC lists ("Tagaytay City" → "City of Tagaytay"), and pins the place with the precise fix; outlined boxes like the booking's delivery address. Street, barangay and ZIP are joined into `addressLine` (API unchanged). Uses `shared/location/address_locator.dart`, identical to the file on `feat/item-booking-steps` (e9031036), so whichever PR merges second adds the same file.
- **Empty chat (eec21966):** an event's group chat with no messages says who joins it ("Everyone going joins here as they accept or join. Send the first voice message."); other chats say "No messages yet." Goes with api#877 (PR #878). Messages tests 90 passed. On the phone build (0 analyzer errors). Since 2026-12-22 the phone builds from `local/preview-demo` (local only): `staging` e012fae9 plus #769 and #770 merged; `local/preview-auth` is kept as it was.
- **Looked fine:** home, map, bookings list, event detail, messages inbox, passport, passport menu, notifications, comments, video, event booking, venue detail, wallet, saved posts, area picker.
- **Left as is:** a faint shadow strip above the area picker sheet (barely visible).
- **Next:** #770 waits for review; the remaining item is the pass page below.
- **Unblocked (2026-12-22):** the item booking pass page (`item_booking_detail_page.dart`) was bare (no photo, Provider or Message button); rmValdez's #749, which rewrites it, merged into `staging` on 2026-12-22. Look at it again on `staging` before polishing.
- **Branch:** `fix/citizen-polish` (worktree `scratchpad/mobile-polish`). Library: `docs/eyyannnn-foxpassport-workspace`.
- **Last verified:** 2026-12-22.
