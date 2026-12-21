---
title: UI/UX Implementation Roadmap
status: active
updated: 2026-12-18
created_by: rmValdez
updated_by: [rmValdez]
---

# Implementation Roadmap

> **Phase:** Day 5 — Phase 5 (`Planned`)

Sequenced delivery plan mapping prioritized UI/UX improvements into trackable GitHub issues and cross-repo milestones across API, Web, and Mobile.

## Claude Code handoff: draft Web UI issues

These are issue-ready scopes, not filed GitHub issues. Create/claim each issue tomorrow before implementation per Claim-Before-Code. All preserve existing Web routes, page structure, navigation destinations, authorization, and business behavior. No Mobile visual redesign is included.

### WUIX-07 — Provider-first discovery and complete offering visibility (P1)

**Evidence:** Owner-confirmed business direction (2026-12-18): Providers are a primary discovery category; Services/Talents and Gear are offerings organized under Providers. Current `/search` renders Providers, Gear, and Talent as peer tabs. `src/features/match/components/FoxerProfile.tsx` shows Gear instead of Services whenever a Provider has at least one Gear listing. See [current Web experience audit](../02-foxpassport-ux-audit/current-web-experience.md) and booking architecture §2.1.1.

**Scope:** Present Provider as the primary Web discovery category and organize its Services/Talents and Gear under it within the existing `/search` and `/foxer/[id]` routes. Show both offering types when a Provider has both. Keep current page structure, route paths, navigation destinations, API listing IDs, item booking routes, and role permissions. This is Web UX implementation only; standalone item booking-history and Mobile cancellation gaps are separate Codex/API-Mobile work.

**Acceptance criteria:**

- Citizens can discover a Provider and distinguish the Provider from the Services/Talents and Gear they offer.
- Providers with only Services, only Gear, or both show all published bookable offerings; no offering is hidden because another category is present.
- Selecting a Service or Gear offering still reaches its existing standalone route (`/booking/service/[id]` or `/booking/asset/[id]`) without requiring an Event, Venue, or Package.
- Search filters continue to apply only where supported; unsupported filters are not silently treated as applying to a different offering type.
- Existing routes, navigation destinations, authorization, availability checks, server pricing, payment, and booking behavior remain intact.
- Component tests cover all three Provider inventory combinations and direct offering links; before/after screenshots cover desktop and narrow Web layouts with synthetic data.

**Dependencies:** API browse contract and item booking paths are verified at source level. A separate claimed technical task must address direct item booking history and Mobile item cancellation before cross-platform journey acceptance.

### WUIX-01 — Align shared Web shell and menu presentation (P1)

**Evidence:** source has `LandingHeader`, role-aware `DashboardHeader`/`CreatorNavMoreSheet`, a Passport section Sheet, and a compact `/scanner` shell. These serve different roles and tasks; the inconsistency is component/style duplication, while user impact awaits screenshots.

**Scope:** define shared Web shell tokens and menu presentation/accessibility patterns; preserve the role-specific link models and current destinations. Audit the Scanner exception separately within this issue.

**Acceptance criteria:**
- Existing routes and authorized role destinations remain unchanged.
- Anonymous, Citizen, Foxer, and multi-role users can reach the same links as before.
- Current route is indicated consistently, including nested routes and `/packages` behavior as explicitly decided.
- Menus have accessible names, keyboard-operable open/close, visible focus, and no clipped content at 390px and 1440px.
- Add/update component tests for role variants and active states; provide before/after screenshots for the listed roles and widths.

**Dependencies:** owner decision on whether `/packages` belongs under active Foxers; synthetic role accounts for visual acceptance.

### WUIX-02 — Clarify Packages vs Foxers discovery (P1)

**Evidence:** `/packages` is package discovery; `/search` is the Foxers destination. They are distinct routes; `APP_NAV` keeps the Foxers link visible on Packages but it is not active there. Selected browse dates currently display without filtering package results; copy says availability is confirmed during reservation.

**Scope:** make route purpose, search/filter context, no-results recovery, and availability caveat clear within current pages. Keep both routes and existing result/detail routes.

**Acceptance criteria:**
- No route or navigation destination is removed or renamed.
- Package and Foxer searches have distinct page titles/labels and filters that match their supported query behavior.
- A selected date is not presented as proof that all results are available; the reservation-time confirmation is visible before booking.
- Empty results offer a clear way to revise supported filters without losing unrelated booking state.
- Tests cover query parameters, filter clearing, and relevant result/detail links; screenshots cover 390px and 1440px.

**Dependencies:** API calendar endpoint limitations are documented; do not add a new availability guarantee in Web copy.

### WUIX-03 — Make Venue Map purpose and recovery states clear (P2)

**Evidence:** `/venues/map` obtains venue data and renders `VenuesMapPageClient`; source route is venue-only. Runtime map/list behavior and empty/error states were not reviewed.

**Scope:** improve map/list labels, selected-venue context, loading/empty/error recovery and route-consistent detail links, without adding other inventory types or changing the route.

**Acceptance criteria:**
- Map renders venues only and each selected result links to the existing venue detail route.
- List/map selection stays synchronized and keyboard-accessible.
- Loading, zero-result, denied-location, and data-error states explain a safe next step.
- Existing filters/query behavior and back navigation are preserved; tests and screenshots cover desktop/narrow layouts.

**Dependencies:** synthetic venue fixtures and browser/device verification of map provider behavior.

### WUIX-04 — Scanner shell and task recovery (P1)

**Evidence:** Web `/scanner` uses a role-aware BackButton, QRScannerClient, and MobileBottomNav; Creator `/creator-dashboard/check-in` wraps the same scanner client in DashboardHeader. Mobile image selection/upload report is separate and still needs device reproduction.

**Scope:** unify Web scanner entry/recovery affordances while keeping the existing QR flow and authorization. Do not implement Mobile visual changes under this issue.

**Acceptance criteria:**
- Existing Citizen and Creator check-in routes and permission checks remain unchanged.
- Permission denied, invalid code, network failure, successful scan, cancel, and return-to-origin states are explicit and recoverable.
- Top navigation/back action remains available without obscuring camera or scan result controls at supported sizes.
- Component tests cover recoverable outcomes; synthetic browser screenshots demonstrate Citizen and Creator paths.

**Dependencies:** synthetic accounts/QR fixtures; camera access in a safe test environment.

### WUIX-05 — Establish Web responsive visual tokens and component usage (P2)

**Evidence:** shell source uses distinct surfaces and scattered utility classes; fresh screenshots and comparative visual evidence are not yet available.

**Scope:** after capturing baselines, define a Web-specific token set and apply it incrementally to shared shell, discovery, map, and scanner surfaces. Preserve page structure/routes and existing functionality. Do not copy Mobile visual styling.

**Acceptance criteria:**
- Token proposal documents color, typography, spacing, radius, elevation, focus, and breakpoint use with Web screenshots.
- Existing content hierarchy, API behavior, route paths, and navigation destinations are preserved.
- No text/control clipping at 390px, 768px, and 1440px; keyboard focus and contrast are checked.
- Scope is limited to named shared surfaces; no broad rewrite or unrelated page changes.
- Regression tests and screenshots are attached to the PR.

**Dependencies:** approved screenshot baseline and owner agreement on visual direction.

### WUIX-06 — Validate “My Places” against saved public places (P3 / research first)

**Evidence:** `/user/places` is private; its page explains that addresses are private user-owned event locations. Public saved places use a different concept. Confusion is reported but not reproduced.

**Scope:** run a small comprehension check before changing terminology or navigation.

**Acceptance criteria:**
- Record participant task, wording, and whether users can distinguish a private owned place from a saved public venue/place.
- No route, API contract, privacy behavior, or saved-items behavior changes without a separate approved issue.
- If confusion is not reproduced, retain current wording and close as no change.

**Dependencies:** owner-approved synthetic usability participants; no real personal addresses.

**Status (2026-12-19):** simulated five-task check run with owner-approved synthetic participants ([results](wuix-06-my-places-research.md#simulated-comprehension-check-2026-12-19)); not real-user research. "My places" kept. Venue heart wording fix: app#601 / PR app#602. Follow-up proposals await owner approval.

### Cross-cutting business-rule constraints

- D5 W1/W2: unresolved required suppliers block; optional withdrawal reprices only affected unpaid bookings; paid/confirmed commitments remain protected. API is authoritative. Use the actual D5 accepted API contract and do not invent client-side totals.
- Calendar: API conflict validation is authoritative; Citizen overlap policy remains an owner decision. UI may communicate availability but must not promise it from a browse date alone.
- Payment/refund: never label unpaid as paid/confirmed; ambiguous Stripe outcomes remain pending for reconciliation. Financial copy needs independent review.
- No GitHub issue is filed by this document. Tomorrow's implementer must claim an issue before editing code and must use an isolated Web worktree.
