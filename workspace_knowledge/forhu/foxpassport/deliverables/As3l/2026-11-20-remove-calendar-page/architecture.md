---
title: Remove the Calendar page (api#418) — architecture
status: active
updated: 2026-11-20
created_by: As3l
updated_by: []
---

# Remove the Calendar page (api#418) — architecture

The issue is filed in `fox-passport-republic-api` (#418), but the change is app-only.

## How it works today

- `src/app/calendar/page.tsx` (+ `layout.tsx`, `requireAuth`) renders `CalendarView` under `LandingHeader`. The user menu (`UserMenuNavLinks.tsx`, "Calendar") links to it.
- The `/user` dashboard renders `UserCalendarWidget` (month grid, "Open calendar" → `/calendar`) next to `UserNextUp`, and the citizen tour has a `user-calendar` step.
- Both read `useCalendarBookings` → `GET /calendar` (API). QA found it doesn't match the user's bookings, and `/booking` (`BookingListClient`, "mine" / "received" tabs) already lists them.

## Change (app only)

- Delete `src/app/calendar/` and `UserCalendarWidget.tsx`.
- Remove the user-menu item, the dashboard widget column (Next up takes the full row), its tour step, and the "your calendar" in the tour's welcome copy.
- `next.config.mjs`: redirect `/calendar` → `/booking` (`permanent: false`) for old links and bookmarks.
- `robots.ts`: drop the `/calendar` disallow. Update the `realtime.ts` comment.

## Collisions and integration

- **Kept on purpose:** `/creator-dashboard/calendar` (header link, mobile creator bottom nav, `CalendarWidget`, `host-calendar` tour step). It still uses `CalendarView`, `useCalendarBookings`, `shared/api/calendar.ts` and the realtime `["calendar"]` query key, so none of those change.
- **API:** `GET /calendar` stays because the creator dashboard calendar still calls it.
- **Auth and caching:** no change. `/booking` stays dynamic.

```mermaid
flowchart LR
  M[User menu] -. removed .-> C["/calendar"]
  W["/user dashboard widget"] -. removed .-> C
  O["Old link /calendar"] -- redirect --> B["/booking: My bookings / Received"]
  H[Creator dashboard] --> HC["/creator-dashboard/calendar, unchanged"]
```
