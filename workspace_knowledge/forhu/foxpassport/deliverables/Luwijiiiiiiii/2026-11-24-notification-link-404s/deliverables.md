---
title: Notification Links That 404 Deliverables & Execution Plan
status: active
updated: 2026-11-24
created_by: Luwijiiiiiiii
updated_by: []
---

# Notification Links That 404 Deliverables & Implementation Plan

Saved in `workspace_knowledge/forhu/foxpassport/deliverables/Luwijiiiiiiii/2026-11-24-notification-link-404s/deliverables.md`.
Issue `fox-passport-republic-app#383`. Branch `fix/notification-link-404s` in `fox-passport-republic-api` and `fox-passport-republic-app`.

---

## 1. Deliverables Breakdown

1. **API link helper:** `src/utils/notification-links.ts` (booking, partnerships, invoice refund) and a unit spec.
2. **API emitters:** all 10 link sites switched (6 `/bookings/`, 2 `/host/bookings/`, 1 `/partnerships/`, 1 `/invoices/`) to the helper.
3. **App link repair:** `getNotificationLink` maps legacy `/bookings/`, `/partnerships/`, `/invoices/` links, plus a `/bookings/:id` redirect in `next.config.mjs`.
4. **Tests:** API helper spec and emitter assertions; app `notificationLink` tests.
5. **A route-coverage check** (decided in the task, not extra scope): every link the API can emit is listed in the helper spec, so a future link to a non-existent route is caught in review.

---

## 2. Step-by-Step Implementation Process

- [ ] **Phase 1: Reproduce and confirm** (read-only)
  - [ ] Re-list every `link:` the API writes and every app route (done 2026-11-24, 10 sites).
  - [ ] Check mobile's notification handler for the plural path; note the result on the task.
  - [ ] Grep API specs for assertions on `/bookings/` links.

- [ ] **Phase 2: API (`fox-passport-republic-api`)**
  - [ ] Add `src/utils/notification-links.ts`.
  - [ ] `booking.service.ts` (cancelled, confirmed, host variants), `booking-host-decline.service.ts`, `event-edit.service.ts`, `event-transaction.service.ts`, `refund.service.ts`, `partnership-checkout.service.ts` use the helper.
  - [ ] Unit spec for the helper; update any spec that asserted the old link.

- [ ] **Phase 3: App (`fox-passport-republic-app`)**
  - [ ] `notificationLink.ts` repairs the three legacy shapes.
  - [ ] `next.config.mjs`: `/bookings/:id` redirects to `/booking/:id`.
  - [ ] Tests in `shared/lib/__tests__/notificationLink.test.ts`.

- [ ] **Phase 4: Verification**
  - [ ] API: `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`.
  - [ ] App: `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`, `pnpm build` (routing change, so all five).
  - [ ] Click-through on a local stack: confirm a booking, then open it from the bell and the list.

- [ ] **Phase 5: Delivery**
  - [ ] PR per repo to `staging`, `Closes FORHU/fox-passport-republic-app#383` on the app PR and `Refs` on the API PR (issue lives in app).
  - [ ] CI passes (`gh pr checks`); owner decides the merge.

---

## 3. Acceptance Criteria

- [ ] AC-1: Clicking "Booking confirmed", "Booking cancelled", refund, host-decline and event-edit notifications opens the booking page.
- [ ] AC-2: A sponsorship cancellation opens the partnerships dashboard; a notification with a legacy invoice link opens nothing and does not 404.
- [ ] AC-3: Notifications already in the database with `/bookings/{id}` open the booking page after the app change alone.
- [ ] AC-4: No link written by the API points at a route that does not exist (helper spec lists them).
- [ ] AC-5: All required checks pass, or are reported as failed, pre-existing or blocked, never as passed.
