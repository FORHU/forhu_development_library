---
title: Technical Feasibility Assessment
status: active
updated: 2026-12-18
created_by: rmValdez
updated_by: [rmValdez]
---

# Technical Feasibility

> **Phase:** Day 5 — Phase 5 (`Planned`)

Engineering assessment of each proposed UX improvement across `fox-passport-republic-api` (Prisma schema/endpoints), `fox-passport-republic-app` (Next.js 16 / React 19 / Tailwind 4), and `fox-passport-republic-mobile` (Flutter / Riverpod / `go_router`).

## Feasibility Matrix

| Proposal | API Changes Needed | Web Effort | Mobile Effort | Risks / Dependencies |
|---|---|---|---|---|
| WUIX-01 shell/menu consistency | None if link contracts stay the same | Medium: reconcile `LandingHeader`, `DashboardHeader`, Passport Sheet, scanner shell | None (visual changes excluded) | Claim issue first; preserve role gates; screenshot runtime variants |
| WUIX-02 Packages/Foxers discovery | No change for labels/states; new date-filter guarantees would require API contract and query review | Medium | None for redesign | Browse date currently does not filter all packages; API conflict validation is authoritative |
| WUIX-03 venue map recovery | None for UI empty/error states; avoid new API data shape | Small-medium | None for redesign | Map provider/browser/device availability and synthetic venue fixtures |
| WUIX-04 Web scanner task shell | No change to scan/check-in API expected | Medium | Functional scanner defects require a separate Mobile issue and device reproduction | Preserve role authorization, camera permissions, and route-specific return path |
| WUIX-05 Web visual tokens | None | Medium-large, incremental | None | Capture baselines and owner direction first; do not apply Mobile palette as Web specification |
| WUIX-06 My Places wording | None | Small (research first) | None | Privacy wording and private owned-place/public saved-place distinction must remain clear |
| D5 W1/W2 cross-platform acceptance | Schema/state and booking/payment authority already locally implemented on D5 branch | Existing local implementation; verify client/API contract | Existing local implementation; full suite currently being rechecked | Mobile full-suite failures; no PR until repository completion gate is green |
| UX-01/02/09 availability/calendar integrity | Existing authoritative checks and test coverage; calendar endpoint may not include all resources | Focused display/error improvements only after route reproduction | Verify platform presentation only; no redesign | Citizen event-overlap policy unresolved; no UI promise may override server checks |
| Refund ambiguous outcomes | API idempotency/reconciliation rules already released to main; no new UI/API scope identified | Show truthful pending/failure states only after acceptance | Match shared state semantics | Independent financial review and authorized Stripe sandbox acceptance still required |