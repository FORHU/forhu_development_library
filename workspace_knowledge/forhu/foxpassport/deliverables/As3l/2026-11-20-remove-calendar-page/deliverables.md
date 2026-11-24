---
title: Remove the Calendar page (api#418) — deliverables
status: active
updated: 2026-11-20
created_by: As3l
updated_by: []
---

# Remove the Calendar page (api#418) — deliverables

1. **Route:** delete `src/app/calendar/page.tsx` and `layout.tsx`. Add the `/calendar` → `/booking` redirect to `next.config.mjs` (`permanent: false`). Remove `/calendar` from `robots.ts`.
2. **Navigation:** remove the Calendar item and the unused `CalendarDays` import from `UserMenuNavLinks.tsx`.
3. **User dashboard:** delete `UserCalendarWidget.tsx`. In `UserDashboardClient.tsx`, remove the import, the `user-calendar` tour step and "your calendar" from the welcome step, and let `UserNextUp` span the row.
4. **Test:** a user-menu test asserts there's no Calendar link and that the neighbouring items still render.
5. **Verification:** `pnpm type-check`, `pnpm lint`, `pnpm validate`, `pnpm test` (uppercase `C:\` cwd), `pnpm build` (a route and a redirect change).
6. **Delivery:** PR to app `staging`, linked to api#418 (PR mode `auto`). Then a browser check.

## Acceptance criteria

- [ ] The user menu has no Calendar item.
- [ ] `/calendar` redirects to `/booking`. My bookings and Received both load.
- [ ] The `/user` dashboard has no calendar widget. Next up spans the row, and the tour has no calendar step.
- [ ] Booking flows and `/booking` are unchanged.
- [ ] `/creator-dashboard/calendar` still works.
