---
title: Prioritized UI/UX Improvements
status: active
updated: 2026-12-18
created_by: rmValdez
updated_by: [rmValdez]
---

# Prioritized Improvements

> **Phase:** Day 5 — Phase 5 (`Planned`)

Impact-vs-effort ranking of validated UX improvements (Quick Wins, Strategic Bets, and Deferred Items).

| Priority | Improvement | User Impact | Effort | Target Surfaces |
|---|---|---|---|---|
| P1 | D5 supplier-withdrawal booking and payment integrity | High: prevents wrong supplier commitments, stale unpaid totals, and payment before required review | Medium (cross-repo; locally implemented, full Mobile gate unresolved) | API, Web, Mobile |
| P1 | Booking, payment, and availability state clarity (WUIX-02; UX-01/07/09) | High: aligns displayed date/price/state with server-authoritative booking eligibility | Medium; API contract already tested, browser acceptance pending | Web first; business rules shared |
| P1 | Shared Web shell/menu and scanner recovery (WUIX-01/04) | Medium-high: reduces route confusion while preserving role permissions and scanner tasks | Medium | Web |
| P2 | Venue Map empty/error/selection states (WUIX-03) | Medium: supports predictable venue discovery and recovery | Small-medium | Web |
| P2 | Web responsive tokens and component consistency (WUIX-05) | Medium: improves consistency after screenshot baseline and owner direction | Medium-large, incremental | Web |
| P3 | My Places terminology comprehension (WUIX-06) | Unknown until research; protects private-address understanding | Small research task | Web |

Ranking is provisional: UI items are issue-ready drafts, not verified visual defects. Route, role, viewport, source evidence, dependencies, and acceptance criteria are in the [implementation roadmap](implementation-roadmap.md). Do not begin WUIX visual implementation until the issue is claimed and synthetic screenshot baseline/owner direction are available.