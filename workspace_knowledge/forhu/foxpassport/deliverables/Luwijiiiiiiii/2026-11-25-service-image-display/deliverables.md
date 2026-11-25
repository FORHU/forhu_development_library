---
title: Service Images Not Displaying Deliverables & Execution Plan
status: active
updated: 2026-11-25
created_by: Luwijiiiiiiii
updated_by: []
---

# Service Images Not Displaying Deliverables & Implementation Plan

Issue `fox-passport-republic-api#443`. Branch `fix/service-image-display` in `fox-passport-republic-app` and `fox-passport-republic-api`.

---

## 1. Deliverables Breakdown

1. **App fallback:** a service image that fails to load shows the category-icon placeholder, in the dashboard Services list and the mobile My Listings view.
2. **Root-cause fix:** depends on the stored URL (see [architecture.md](architecture.md) section 4). May be API-only, app-only, or data repair.
3. **Tests:** component test for the fallback; API spec if the URL builder changes.

---

## 2. Step-by-Step Implementation Process

- [ ] **Phase 1: Confirm the cause** (read-only)
  - [x] Trace upload, URL building, linking and rendering on `staging` (2026-11-25).
  - [ ] Get the broken image's URL (right-click, Copy image address) or the service id from QA.
  - [ ] Classify the URL and pick the backend fix; owner confirms the approach.

- [ ] **Phase 2: API (`fox-passport-republic-api`)**, only if the cause is server-side
  - [ ] Fix where the URL is built or stored.
  - [ ] Repair affected rows if needed (reviewed SQL, no schema change).
  - [ ] Spec for the change.

- [ ] **Phase 3: App (`fox-passport-republic-app`)**
  - [ ] `onError` fallback in `ServicesSection` (`InventoryServicesSection.tsx`) and `MobileMyListingsView.tsx`.
  - [ ] Any client-side root-cause fix.
  - [ ] Component tests.

- [ ] **Phase 4: Verification**
  - [ ] App: `pnpm validate`, `lint`, `type-check`, `test`, `build`.
  - [ ] API (if touched): `pnpm validate`, `validate:rbac`, `lint`, `test`, `build`.
  - [ ] Browser: create a service with an image, see it in the overview, refresh, reopen, edit and replace the image.

- [ ] **Phase 5: Delivery**
  - [ ] PR per touched repo to `staging` (`Closes FORHU/fox-passport-republic-api#443` on the API PR, `Refs` on the app PR); never merged by us.
  - [ ] CI green, then the ticket goes to `Dev - Done`.

---

## 3. Acceptance Criteria

- [ ] AC-1: An image uploaded on Service creation shows in the dashboard Services overview.
- [ ] AC-2: It still shows after a refresh and after reopening the service.
- [ ] AC-3: Replacing the image on edit shows the new one.
- [ ] AC-4: A missing or failing image shows the placeholder, never a broken-image icon.
- [ ] AC-5: All required checks pass, or are reported as failed, pre-existing or blocked, never as passed.
