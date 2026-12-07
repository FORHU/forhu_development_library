---
title: Notification tap redirect Deliverables & Execution Plan
status: active
updated: 2026-12-03
created_by: Luwijiiiiiiii
updated_by: []
---

# Notification tap redirect Deliverables & Implementation Plan

Saved in `workspace_knowledge/forhu/foxpassport/deliverables/Luwijiiiiiiii/2026-12-03-notification-tap-redirect/deliverables.md`.
Issue [api#600](https://github.com/FORHU/fox-passport-republic-api/issues/600). Design: [architecture.md](architecture.md).

---

## 1. Deliverables

1. **API:** every notification type with a matching page stores `metadata.link`; old rows get one filled in when read.
2. **Mobile:** `notificationRoute()` opens a screen for every linked path that has one.
3. **Web:** confirmed working with the new links (bell and `/notifications`).
4. **Tests** per repo.

---

## 2. Step-by-Step Implementation

- [ ] **Phase 1: Agree the mapping** (architecture.md §3)
  - [ ] Developer approves the type → link table and the open questions (`PUBLIC_EVENT_REMOVED`, `EVENT_ITEM_REQUEST` and affiliation targets on mobile, `submission_*`).
- [ ] **Phase 2: API** (`fix/600-notification-tap-redirect`)
  - [ ] Add builders and `linkForNotification(type, metadata)` to `src/utils/notification-links.ts`.
  - [ ] Add `link` to each linkless `NotificationService.create` call (booking, booking-host-decline, event-template, package-request-sweep, package-application, waitlist, venue-affiliation, role-request, decision-notification, identity-verification).
  - [ ] `NotificationService.getForUser` fills a missing link from `linkForNotification`.
  - [ ] Unit tests: one per type for `linkForNotification`; the read-side fallback; existing notification tests still pass.
- [ ] **Phase 3: Mobile**
  - [ ] Extend `notificationRoute()` (`/event/<id>`, `/user/<id>`, `/kyc`, `/foxer/resubmit/<id>`, `/foxer/apply`, `/creator-dashboard/events/<id>/edit`, plus the agreed role-dependent ones).
  - [ ] Update its doc table and `test/` for each new path and each path that stays null.
- [ ] **Phase 4: Web**
  - [ ] Check the bell and `/notifications` open each new link; add `notificationLink` tests only if code changes.
- [ ] **Phase 5: Verification & delivery**
  - [ ] API: `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`.
  - [ ] Mobile: `dart format --output=none --set-exit-if-changed .`, `flutter analyze`, feature isolation scan, `flutter test`.
  - [ ] Web (if changed): `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test` (uppercase `C:` cwd), `pnpm build`.
  - [ ] Mirror each repo's `.github/workflows/` locally, then open PRs to `staging` (PR mode `auto`, ready). Never merge. Green → api#600 to **Dev - Done**.

---

## 3. Acceptance Criteria

- [ ] Tapping each type in architecture.md §3.1 opens its page on web, and its screen on mobile where one exists.
- [ ] Rows with no destination are not shown as tappable (web cursor, mobile no-op).
- [ ] An old row with no stored link opens the same page as a new one.
- [ ] No link points at a route the web app lacks.
