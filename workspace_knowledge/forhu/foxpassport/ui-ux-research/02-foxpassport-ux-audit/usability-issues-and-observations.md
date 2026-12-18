---
title: FoxPassport Usability Issues and Observations
status: active
updated: 2026-12-18
created_by: rmValdez
updated_by: [rmValdez]
---

# Usability Issues and Observations

> **Phase:** Day 2 — Phase 2 (`Planned`)

Consolidated register of usability issues, unnecessary steps, and web/mobile inconsistencies observed during the Phase 2 audit.

## Severity Scale

- **P0 (Critical):** Blocks task completion or causes user drop-off.
- **P1 (High):** Major friction, confusing IA, or broken expectation.
- **P2 (Medium):** Noticeable inconsistency, extra taps/clicks, or visual clutter.
- **P3 (Low):** Polish or micro-copy improvement.

## Evidence register (2026-12-18)

Status labels: **Reported** = owner observation not reproduced here; **Source-confirmed** = static source or automated tests establish the specific behavior; **Unverified** = needs runtime/device evidence. Static evidence does not establish visual impact or user comprehension. Severity remains unassigned until reproducible impact is established.

| ID | Surface | Evidence / current disposition | Status | Next acceptance evidence |
|---|---|---|---|---|
| UX-01 | Web + API | Package browse date is displayed but does not filter the result set; UI says availability is confirmed during reservation. API conflict/availability suites passed 88/88 for the reviewed UX-01/02/09 paths. This is a discovery expectation gap; booking eligibility remains server-validated. | Source-confirmed behavior; impact unverified | In synthetic Web session, select dates with known available/unavailable packages; confirm labels and final booking response agree, and no unavailable booking is accepted. |
| UX-02 | API + Web + Mobile | API locks relevant venue/provider/resource records and tests conflict paths. Citizen event overlap is informational; product intent to prohibit it is unresolved. | Source-confirmed rules; policy decision pending | Test overlapping venue, service/provider, gear, and talent bookings; capture calendar and API responses. Owner must decide Citizen overlap policy before changing it. |
| UX-03 | Web | Owner confirmed Providers as the primary discovery category, with Services/Talents and Gear organized under Providers. Source shows `/search` currently renders Providers, Gear, and Talent as sibling tabs. Search rows lead to `/foxer/[id]`; `FoxerProfile.tsx` hides Services when a Provider has any Gear listing. | Business direction confirmed; IA and mixed-inventory visibility gaps source-confirmed; runtime impact unverified | Using existing `/search` and `/foxer/[id]` routes, show a Provider's complete published offerings grouped under Providers. Test Providers with Services only, Gear only, and both; verify each item retains its existing direct booking route and supported filters. Capture synthetic 390px and 1440px states. |
| UX-04 | Web | `/packages` serves event-package discovery; `/search` serves Foxer discovery. They are different tasks and should not be consolidated solely because both browse inventory. | Source-confirmed route purpose; preference unresolved | Verify entry links, filters, deep links, and analytics in a synthetic session; retain both routes and document any duplicated controls. |
| UX-05 | Web | Shared `APP_NAV` keeps Foxers (`/search`) visible on Packages. Segment-safe active-state logic does not mark `/packages` as Foxers, so the link is present but inactive. | Source-confirmed active-state behavior; expected state unverified | At desktop/tablet widths, navigate `/search` → `/packages` and back; confirm persistent link, active label, keyboard focus, and intended active-section rule. |
| UX-06 | Web | `/venues/map` passes venue data to `VenuesMapPageClient`; source indicates a venue-only map route. | Source-confirmed route data; interaction unverified | With synthetic data, verify only venues appear and map/list selection opens the existing venue detail route; capture empty/error states. |
| UX-07 | API + Web + Mobile | Paid bookings stay pending until payment confirmation; required supplier approval blocks payment. D5 W2 price review is implemented locally but not released. No reproduced unpaid-confirmed defect is established. | Source-confirmed state rules; UI perception unverified | Exercise paid, free, supplier-pending, payment-pending, and failure paths; UI label must match API state and never call an unpaid booking confirmed. |
| UX-08 | Web + API | No reproducible calendar defect captured. Existing booking visibility when changing dates needs a controlled account and known bookings. | Reported; unverified | Load two synthetic bookings on separate dates, switch calendar dates/months, and verify existing bookings remain discoverable and correctly linked. |
| UX-09 | API + Web + Mobile | Five API availability/calendar suites passed 88/88, covering selected provider, venue, asset, and overlap paths. This does not prove every client calendar displays the same conflicts. | API paths verified; clients unverified | Repeat conflict matrix through each supported client; assert API rejects resource overlaps and UI recovers with a clear message without losing selections. |
| UX-10 | Web | `APP_NAV` defines Foxers, Map, Republic, Bookings, and Passport. Landing header uses this for authenticated desktop navigation; Creator dashboard has role-specific links. | Source-confirmed structure; usability unverified | Capture anonymous, Citizen, Foxer, and multi-role menus at desktop and narrow widths; confirm routes/labels and active destination without losing role access. |
| UX-11 | Mobile | Scanner implementation is shared by `/scanner` and Creator check-in; no current authorized device reproduction of image picker/upload failures. | Reported; unverified | On supported iOS/Android devices, test camera and gallery permissions, selected image, upload, retry, denial, and recovery. Record OS/device and sanitized screenshots. |
| UX-12 | Web + Mobile | Web `/scanner` derives a role-aware back destination and renders `QRScannerClient` with bottom navigation; this alone does not establish redirect traps in the scanner flow. | Reported; source review partial | Enter from Citizen and Foxer check-in, test success/failure/back/cancel, and confirm a safe return route and available navigation at each step. |
| UX-13 | Web | Main pages commonly render `LandingHeader`; `/scanner` instead renders a compact BackButton + version label + bottom nav. Creator pages use `DashboardHeader`. | Source-confirmed shell exceptions; user preference recorded | Confirm which full-screen task pages require persistent top navigation; acceptance should retain the requested top nav without hiding scanner controls or changing route behavior. |
| UX-14 | Web | Shells are intentionally role-specific: `LandingHeader` (desktop app nav; signed-out mobile sheet or signed-in bottom nav), `DashboardHeader` (creator tabs + More sheet), and a small Passport section sheet. They do not share one hamburger component. | Source-confirmed component split; consistency goal pending | Inventory menu destinations by role; unify only shared structure/spacing/labels while preserving auth gates and role-specific links. Validate keyboard and screen-reader names. |
| UX-15 | Web | `/user/places` is private and titled “My places”; copy explains these are the user's own event locations and addresses are private. | Source-confirmed copy; reported confusion unverified | Test whether Citizens distinguish owned/private venues from saved public venues; preserve privacy wording and avoid merging this with wishlists without owner direction. |
| UX-16 | Web | Source shows separate shell styles (glass LandingHeader, dark DashboardHeader, compact scanner header) and significant page-level styling. No comparable runtime screenshots were captured in this session. | Source-level variation; visual inconsistency unverified | Capture representative pages in one theme and viewport; compare tokens, type scale, spacing, surfaces, controls, focus, and responsive behavior before proposing a design-system change. |

### Evidence limitations

- No authorized synthetic Web account/browser session or Mobile device session was available for fresh runtime reproduction or screenshots.
- Existing focused test results are recorded in the stabilization plan and daily report; they are regression evidence, not visual acceptance.
- Keep reported observations separate from confirmed defects. Do not change routes, navigation hierarchy, or booking policy based on this table alone.
