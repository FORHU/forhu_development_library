---
title: Service image not displaying in the Services list (app#437), deliverables and execution plan
status: active
updated: 2026-11-26
created_by: Luwijiiiiiiii
updated_by: []
---

# Service image not displaying in the Services list (app#437)

## 1. Deliverables breakdown

1. **Services tab mapping:** `src/app/creator-dashboard/services/page.tsx` maps services with `mapBackendServiceToServiceItem` before passing them to `HostServicesClient`.
2. **Performers tab mapping:** the same in `src/app/creator-dashboard/performers/page.tsx`.
3. **Tests:** page-level tests that mock the session and `getServicesByHostId` and check that the props carry `img`, `icon`, `color` and `priceUnit` (picture, placeholder tile and price unit).

## 2. Step-by-step implementation process

- [ ] **Phase 1: Contracts and data:** none. `ServiceItem` and the mapper already exist.
- [ ] **Phase 2: Server:** map in both server pages; keep `getServicesByHostId` raw.
- [ ] **Phase 3: Client:** no component change. `ServicesSection`, `PerformersSection` and `ListingImage` already render the mapped fields.
- [ ] **Phase 4: Verification (mirror CI):** `pnpm validate`, `lint`, `type-check`, `test`, `build`; browser check of the Services and Performers tabs as `servicefoxer@example.com` (with and without a picture, refresh, Overview → View All).
- [ ] **Phase 5: Delivery:** commit, push, open PR to `staging` (`Closes #437`, PR mode `auto`); CI green → board `Dev - Done`. Never merge.

## 3. Acceptance criteria (from app#437)

- [ ] AC-1: The Services list shows the uploaded service image.
- [ ] AC-2: The image source is read and mapped from the service data (`images[0].url`), the same way as the Overview.
- [ ] AC-3: The Overview and the Services list show the same picture for each service.
- [ ] AC-4: A service with no picture, or one that fails to load, shows its category placeholder tile.
- [ ] AC-5: Images still show after a refresh and after navigating between pages.
- [ ] AC-6: Rendering checked at desktop and mobile widths.
