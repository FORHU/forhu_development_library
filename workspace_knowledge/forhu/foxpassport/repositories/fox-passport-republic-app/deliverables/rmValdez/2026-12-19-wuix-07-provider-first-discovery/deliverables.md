---
title: WUIX-07 Provider-first discovery Deliverables & Execution Plan
status: active      # active | completed | deprecated
updated: 2026-12-19
created_by: rmValdez
updated_by: []
---

# WUIX-07 Provider-first discovery Deliverables & Implementation Plan

Issue: [app#586](https://github.com/FORHU/fox-passport-republic-app/issues/586). No code until the
owner approves this plan and decisions D1–D3.

---

## 1. Deliverables Breakdown

| # | Deliverable | Files |
|---|---|---|
| 1 | Profile shows every offering | `src/features/match/components/FoxerProfile.tsx` (+ test) |
| 2 | Provider card shows both offering types | `src/features/search/components/EventFoxersSection.tsx` (+ test) |
| 3 | Offering rows name their Provider and book directly | `src/features/search/components/ProviderList.tsx` (+ test); `src/features/search/api/search.ts` mapping if D2 |
| 4 | Provider-first `/search` with offering views, old links kept | `src/app/search/_components/SearchClient.tsx` (+ test) |
| 5 | Evidence | Before/after screenshots, desktop and narrow, synthetic data |

Decisions for the owner:
- **D1 Tabs:** (A, recommended) tabs All · Event Foxers · Providers; inside Providers an offering
  switch "All · Services & Talent · Gear"; `?type=service` / `?type=gear` open those views.
  (B) keep five tabs, only fix cards, rows and profile.
- **D2 Data mapping:** allow Claude a two-field addition to `ProviderRow` in
  `src/features/search/api/search.ts` (presentation mapping, no API change), or hand it to Codex
  as a contract request first.
- **D3 Names:** "Services & Talent" and "Gear" under Providers, matching Mobile #725's
  Provider categories.

## 2. Step-by-Step Implementation Process

1. **Profile (FoxerProfile).** Replace the Gear-or-Services switch with offering sections that
   render whenever present; combine tags, portfolio and counts; label "Offerings". Tests: services
   only, gear only, both; each card links to its booking route.
2. **Offering rows.** With D2: add `id`/`kind` to rows; each row links to its booking page and
   shows "by <Provider>" linking to the profile. Tests for both kinds.
3. **Provider card.** Portfolio, tags, description and an offering count from services and assets.
   Tests for the three combinations.
4. **Search tabs (D1-A).** Fold Gear and Talent into Providers as offering views; keep every
   `type` value, filter notes (specialty applies to Providers only; kind-of-event doesn't apply to
   offerings), pagination, totals and keyboard tab behaviour. Tests: URL to view mapping, notes,
   back/forward.
5. **Screenshots.** Web on 6011, API on 6012 started directly (not `pnpm dev`, which kills port
   6002 until api#837), database `foxpassportrepublic_claude`, Redis `/1`, synthetic Providers
   covering the three combinations. Desktop and narrow, before and after.
6. **Verification (all five, routing-adjacent change):** `pnpm validate`, `pnpm lint`,
   `pnpm type-check`, `pnpm test`, `pnpm build`.
7. **Hand-off:** completion report; PR to `staging` only when the owner asks (PR mode manual).

## 3. Acceptance Criteria

As in app#586: Provider distinguishable from its offerings; all published offerings shown for
the three inventory combinations; offerings reach `/booking/service/[id]` or `/booking/asset/[id]`
directly; filters apply only where supported; routes, navigation, authorization and booking
behaviour unchanged; tests and screenshots as listed.
