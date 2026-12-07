---
title: Match Requests with Venue, Place and Quotations on Mobile Deliverables & Execution Plan
status: active      # active | completed | deprecated
updated: 2026-12-07
created_by: rmValdez
updated_by: []
---

# Match Requests with Venue, Place and Quotations on Mobile Deliverables & Implementation Plan

---

## 1. Deliverables Breakdown

- `lib/shared/matches/match_request.dart`: models, states, viewer and allowed steps.
- `lib/shared/matches/match_requests_repository.dart`: every call, the pay flow, providers.
- `lib/features/match_requests/`: list page, request page, quotation sheet.
- `MatchRequestPage` sends to `/v1/match-requests` with a Place picker.
- Entry points: Bookings → Requests, Event and Venue "More" pages, notification link, routes.
- Copy in `lib/l10n/app_en.arb`; tests.

---

## 2. Step-by-Step Implementation Process

- **Phase 1: Contracts.** Models parsed from the API's responses (web types as reference); request body builder (future start, whole days, one location).
- **Phase 2: Data.** Repository and providers; pay = `/pay` → gateway → `/bookings/:id/confirm`.
- **Phase 3: UI.** Send page; list; request page with actions; quotation sheet; entry points; notification link.
- **Phase 4: Verification.** `flutter gen-l10n`, `dart format`, `flutter analyze`, feature isolation scan, `flutter test`.
- **Phase 5: Delivery.** PR to `staging` (`Closes #534`), owner review.

---

## 3. Acceptance Criteria

From mobile#534:

- [ ] Match flow with package id, Venue or Place; own idea with a Place; quotation accept/decline; pay after acceptance.
- [ ] Foxer inbox states: waiting for the Mayor, quotation sent, expired.

Also: only Event Foxers can be asked; gear and services are not offered; legacy requests stay visible.
