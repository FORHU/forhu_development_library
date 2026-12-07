---
title: Door team guest list at check-in Deliverables
status: active
updated: 2026-12-04
created_by: As3l
updated_by: []
---

# Door team guest list at check-in Deliverables

## 1. Steps

1. [x] Confirm the web lacks it and the API supports it (see architecture §2) (As3l, 2026-12-04).
2. [x] Branch `feat/door-guest-check-in` from the latest `origin/staging` (`40f09cb7`) (As3l, 2026-12-04).
3. [x] `checkInGuest`, `useCheckInGuest`, friendly door errors (As3l, 2026-12-04).
4. [x] `HostGuestList` door view, `DoorGuestCheckIn` panel, scanner wiring (As3l, 2026-12-04).
5. [x] Tests; `pnpm validate`, `pnpm type-check`, ESLint, `pnpm test`, `pnpm build` (As3l, 2026-12-04).
6. [ ] Manual browser check (see §3).
7. [x] Commit, push, and open the PR to `staging`: [app#473](https://github.com/FORHU/fox-passport-republic-app/pull/473) (As3l, 2026-12-04).

## 2. Files

- `src/features/booking/api/bookings.ts`
- `src/features/booking/hooks/useBookingGuests.ts`
- `src/features/booking/lib/doorErrors.ts` (new)
- `src/features/booking/components/guests/HostGuestList.tsx`
- `src/features/booking/components/guests/DoorGuestCheckIn.tsx` (new)
- `src/app/creator-dashboard/_components/QRScannerClient.tsx`
- `src/app/creator-dashboard/_components/scanner/{useQRScanner.ts,types.ts,ScanResultFeedback.tsx}`
- Tests: `src/features/booking/lib/__tests__/doorErrors.test.ts`, `src/features/booking/components/guests/__tests__/{DoorGuestCheckIn,HostGuestList}.test.tsx`, `src/__tests__/ui/qrScannerCheckIn.test.ts`

## 3. Acceptance criteria

- [ ] After a successful booking scan, the booking's guests show under the result: name, answer, and checked in or not.
- [ ] A guest is checked in by typing or scanning their own code; tapping a name does nothing.
- [ ] A repeat guest scan says "This guest is already checked in."; an unknown code says it isn't recognised.
- [ ] An open list says there is nothing to show yet, with no code field.
- [ ] No email or phone number appears anywhere on the page.
- [ ] Someone not allowed sees a friendly refusal (booking scan, guest scan, and the list).
- [ ] A guest code from another booking at the same event says "They're on a different booking."
- [ ] Works on `/creator-dashboard/check-in` and `/scanner`, as the event owner, a Check-in Helper, and venue staff on the day.
