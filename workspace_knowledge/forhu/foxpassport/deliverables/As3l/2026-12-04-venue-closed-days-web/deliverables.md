---
title: Closed days while creating a venue on the web Deliverables
status: active
updated: 2026-12-04
created_by: As3l
updated_by: []
---

# Closed days while creating a venue on the web Deliverables

## 1. Steps

1. [x] Confirmed the web create flow doesn't have closed days and that the API supports it; see architecture §2 (As3l, 2026-12-04).
2. [x] Created branch `feat/venue-closed-days-web` from the latest `origin/staging` (`40f09cb7`) (As3l, 2026-12-04).
3. [x] Move the calendar helpers to `features/venue/helpers/calendar.ts` and use them in `VenueAvailabilitySection`.
4. [x] Store: add `closedDays` and `toggleClosedDay`.
5. [x] Add `VenueClosedDaysPicker` and render it in `VenueCreationClient`.
6. [x] `useVenueBuilder`: send `blockedDates` (from today on, always, even empty) in the draft and publish payloads (As3l, 2026-12-04).
7. [x] Tests. Then run `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test` and `pnpm build` (As3l, 2026-12-04; see the task record's QA outcomes).
8. [ ] Manual browser check (§4).
9. [x] Commit, push, and open the PR to `staging`: [app#479](https://github.com/FORHU/fox-passport-republic-app/pull/479) (As3l, 2026-12-04).

## 2. Files

- `src/features/venue/helpers/calendar.ts` (new)
- `src/features/venue/components/VenueAvailabilitySection.tsx`
- `src/features/venue/store/useVenueBuilderStore.ts`
- `src/features/venue/components/venue-builder/VenueClosedDaysPicker.tsx` (new), `index.ts`
- `src/features/venue/components/VenueCreationClient.tsx`
- `src/features/venue/hooks/useVenueBuilder.ts`
- Tests in `hooks/__tests__/useVenueBuilder.test.ts` and `venue-builder/__tests__/VenueClosedDaysPicker.test.tsx` (new)

## 3. Acceptance criteria

- [ ] Venue creation shows an **Availability** calendar that matches mobile: the hint, month navigation that can't go before the current month, **Closed by you** and **Open** days, and the count.
- [ ] Clicking an open future day closes it, and clicking it again opens it. Past days can't be clicked.
- [ ] Save draft and Publish send `blockedDates` as `YYYY-MM-DD`. Opening every day and saving the draft again clears them.
- [ ] After saving, the edit page's Availability calendar shows those days as **Blocked by you**.
- [ ] Booking a closed day is refused.
- [ ] The edit page's calendar behaves as before.

## 4. Manual browser test

Run this from a clone checked out on `feat/venue-closed-days-web`.

### Before you start

1. In the app clone, check you're on the branch: `git -C active_workspace/fox-passport-republic-app branch --show-current` should print `feat/venue-closed-days-web`.
2. Start the web app: `pnpm dev` in `active_workspace/fox-passport-republic-app`, then open http://localhost:6001.
3. Sign in as a **Venue Foxer**, an account that can create venues.
4. Keep the browser's DevTools open on the **Network** tab, filtered to `venues`.
5. Have a photo ready to upload, because Submit for Review needs one.

### Test 1: The calendar looks and behaves like mobile

1. Go to http://localhost:6001/venue-foxer/create-venue.
2. Scroll the middle column down past **Venue Policies**. Check:
   - You see an **Availability** card with the hint "Tap a day to close it, and again to open it. Citizens can't book closed days."
   - The month shown is the current month.
   - The **‹** (previous month) button is greyed out and does nothing.
   - Days before today are faint and can't be clicked.
   - Today has a thin ring around it.
   - Under the grid you see **No days closed**.
3. Click **›** and check that the next month shows and **‹** now works. Go back to the current month.
4. Click a future day, for example the 20th. It turns grey (filled), and the count reads **1 day closed**.
5. Click the same day again. It opens again, and the count reads **No days closed**.
6. Narrow the browser window, or use DevTools device mode. On the **Details & Map** tab the calendar still fits without scrolling sideways.

### Test 2: Save draft sends the days

1. Fill in **Venue Name**.
2. Go to next month and close **2 days**, for example the 10th and the 11th. The count reads **2 days closed**.
3. Click **Save Draft**. You see the "Draft saved" toast.
4. In Network, click the `create` request (`POST /venues/create`) and open **Payload**. It contains `blockedDates: ["YYYY-MM-DD", "YYYY-MM-DD"]` with the two days, and `status: "draft"`.
5. Reopen one of the two days, then click **Save Draft** again. This time the request is `PUT /venues/<id>`, and `blockedDates` has only the one remaining day.
6. Reopen the last day and save again. The `PUT` payload has `blockedDates: []`.

### Test 3: The edit page shows the saved days

1. Close 2 days again and **Save Draft**.
2. Go to **Creator Dashboard → My Venues**, open the draft, and choose **Edit** (`/creator-dashboard/venues/<id>/edit`).
3. In its **Availability** section, go to the same month. Both days show as **Blocked by you**, and their tooltip reads "Blocked by you — click to unblock".
4. This section works as before:
   - Click one of the blocked days and it unblocks.
   - The **Block or unblock a range** form still works.

### Test 4: Booking refuses a closed day

1. Start a **new** venue at `/venue-foxer/create-venue` and fill every required field: name, category, description, address, city and country, plus Province and Barangay for the Philippines. Add capacity, a price and **one photo**.
2. Close **1 future day**, then click **Submit for Review**. You see the "Venue submitted for review!" toast. In Network, the `create` payload has `blockedDates` and `status: "pending"`.
3. Sign in as an **admin**. Go to http://localhost:6001/admin/venues, find the venue and click **Approve**.
4. Sign in as a **citizen**. Open the venue at `/venues/<id>`, click **Book**, and you land on `/booking/venue/<id>`. Go to the month of the closed day. That day is greyed out and can't be picked.

### Test 5: Nothing chosen means nothing breaks

1. Create another venue, close **no** days, and click **Save Draft**.
2. In Network, the payload has `blockedDates: []`.
3. The draft saves normally.

### Pass

All five tests behave as described.
