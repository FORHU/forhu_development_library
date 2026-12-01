---
title: Match page View Details dead on Provider cards Deliverables
status: active
updated: 2026-12-01
created_by: As3l
updated_by: []
---

# Match page View Details dead on Provider cards Deliverables

## 1. Steps

1. [x] Find the cause: `openPackageDetails` returns early for services (As3l, 2026-12-01).
2. [x] Service details popup, gear fallback for Providers, empty state for nothing listed (As3l, 2026-12-01).
3. [x] **See full details** link and the Package / Service / Gear / Venue labels (As3l, 2026-12-01).
4. [x] Test `src/__tests__/match/matchConfigDetails.test.tsx`; `pnpm type-check`, ESLint, and the related tests (As3l, 2026-12-01).
5. [ ] Manual browser check (see §3).
6. [x] Commit, push, and open the PR to `staging`: [app#451](https://github.com/FORHU/fox-passport-republic-app/pull/451) (As3l, 2026-12-01).

## 2. Files

- `src/features/match/components/MatchConfig.tsx`
- `src/__tests__/match/matchConfigDetails.test.tsx` (new)

## 3. Acceptance criteria

- [ ] Provider with services (Ana Reyes): clicking a card opens a popup with the service, its price and a link to `/booking/service/<id>`.
- [ ] Event Foxer (Rafael Gonzales): the popup links to `/event/<templateId>`.
- [ ] Foxer with nothing listed (Jahziel): no card shows **View Details** that does nothing.
- [ ] No card or popup says "Past Creation" for a Provider's service.
