---
title: Performers page lists non-performer services (app#325) — deliverables
status: active
updated: 2026-11-19
created_by: As3l
updated_by: []
---

# Performers page lists non-performer services (app#325) — deliverables

1. **Component:** `HostPerformersClient` imports `isPerformerService` from `@/features/dashboard/components` and creates its state as `initialServices.filter(isPerformerService)`.
2. **Test:** `src/__tests__/dashboard/hostPerformersClient.test.tsx` renders photography, live-band and catering services. It checks that only the two gigs render and that Total Gigs is 2.
3. **Verification:** `pnpm type-check`, `pnpm lint`, `pnpm validate`, targeted and full `pnpm test` (uppercase `C:\` cwd). `pnpm build` is skipped because only one component changes.
4. **Delivery:** PR to `staging` with `Closes #325` (PR mode `auto`). Then a browser check as `servicefoxer@example.com`.

## Acceptance criteria

- [ ] `/creator-dashboard/performers` lists only performer-category services (DJ, live band, photography, videography, MC, entertainment): the same set as the Services page's Performer Gigs tab.
- [ ] "Metro Manila Premium Catering" is not on the Performers page and is still on the Services page (Operational Services).
- [ ] Total Gigs, Available, Pending and Paused count performer services only.
