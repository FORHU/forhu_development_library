---
title: Listing status picked from the badge isn't saved (app#328) — deliverables
status: active
updated: 2026-11-19
created_by: As3l
updated_by: []
---

# Listing status picked from the badge isn't saved (app#328) — deliverables

1. **Hook:** add `src/features/dashboard/hooks/useSaveListingStatus.ts`. It maps the status, calls `PUT /asset|service/:id`, invalidates the host-data and detail queries, and shows a toast.
2. **Gate:** add `canOwnerSetStatus` to `dashboardData.ts`. The sections pass `onStatusChange` only when it's true, and the prop becomes optional.
3. **List clients:** `HostAssetsClient`, `HostServicesClient` and `HostPerformersClient` save through the hook and update the list only on success. Remove the unused `toTitleCaseStatus`.
4. **Overview:** in `HostDashboardClient`, the gear handler uses the hook, and services and performers save instead of `() => {}`.
5. **Tests:** add `src/__tests__/dashboard/listingStatusBadge.test.tsx` covering the mapped PUT bodies, the badge after success, the badge kept on failure with the toast message, and no menu for draft, pending or rejected listings.
6. **Verification:** `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test` (uppercase `C:\` cwd), `pnpm build`.
7. **Delivery:** PR to `staging` with `Closes #328` (PR mode `auto`), then a browser check as a Provider.

## Acceptance criteria

- [ ] On My Assets, picking Reserved or Unavailable sends `PUT /asset/:id` with `reserved` or `archived`. After a reload the gear still has that status.
- [ ] On Services and Performers, Active, Paused and Unavailable send `available`, `paused` and `archived`. After a reload the listing still has that status.
- [ ] The badge changes only after the save succeeds. On failure it keeps the old status and a toast shows the API's message.
- [ ] Draft, pending and rejected listings show a plain label with no menu.
- [ ] The overview's gear, service and performer badges save the same way.
- [ ] `pnpm validate` passes, with no cross-feature imports.
