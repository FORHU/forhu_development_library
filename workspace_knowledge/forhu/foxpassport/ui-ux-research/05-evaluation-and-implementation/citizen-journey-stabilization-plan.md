---
title: FoxPassport Citizen Journey Stabilization and Unified UI/UX Plan
status: active
updated: 2026-12-18
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# FoxPassport Citizen Journey Stabilization and Unified UI/UX Plan

## Latest continuation update (2026-12-18)

This update supersedes the earlier environment notes below. Browser/device reproduction is still pending, but isolated local checks provide additional source-level evidence: five API availability/calendar suites for UX-01/02/09 passed **88/88**; the API full suite passed 4,697/4,697; D3 profile/history Web tests passed 24/24; D3 Republic Mobile feed/comment/video/saved tests passed 54/54. Mobile profile navigation still hits a separately reproduced `LaunchOverlay` dispose failure. Local Docker test services are accessible; authenticated synthetic browser/device sessions are not. Read-only GitHub status is available through the supported elevated path.

**Design scope clarification:** this initiative's design proposal applies to the Web app only. Preserve Web routes, structure, and navigation while preparing a Web-specific visual/usability proposal. Do not redesign or restyle Mobile as part of this initiative. Shared business rules and their technical fixes remain cross-platform where required.

## Verification status — 2026-12-18

No UX-01–UX-16 owner observation was newly reproduced in a browser or device during this session. Prior API/Web source and focused-test findings remain preliminary; this session adds no runtime acceptance evidence. UX-01 and D5 additionally require the clarified retryable/replaceable invitation rule and consistent optional-supplier pricing. Docker access is denied and no authorized synthetic browser/device session was available. Keep each observation pending until route, role, viewport/device, steps, expected/actual result, and evidence are recorded. Preserve this research workspace; the requested shell, centralized hamburger, navigation, discovery, venue-map, and design-system work remains proposal/research scope, not authorization for a rewrite.

## Purpose

Consolidate the reported Web observations, the requested cross-platform scope, approved business rules, and a verification-first plan for improving the Citizen journey. This is an audit and planning record. Reported observations are not yet confirmed defects, and this document does not authorize a broad redesign or unapproved implementation.

## Evidence status

- **User-reported:** The observations below were reported from manual Web testing by the product owner. Preserve them as authentic user feedback.
- **Source reviewed:** The official API, Web, and Mobile clones were found under `active_workspace/`; staging baselines were fetched and audited source paths were compared. Findings below distinguish existing behavior from runtime-confirmed defects.
- **Runtime verified:** No authorized browser session, running local app, or synthetic Dev account/device session was available for reproducing the reported journeys. Focused automated tests were run; their scope and results are recorded in the current Development Library daily report.
- **Design reference:** Mobile screenshots were supplied and visually reviewed. They show the proposed Mobile palette and flows. The owner clarified that Web keeps its current routes, structure, and navigation; Web should use its own consistent visual styling. Do not copy the Mobile visual design onto Web.

## Current source-audit findings (2026-12-17)

- **UX-01/02/09, resource availability:** The API transaction layer locks relevant asset, service/provider, or venue records and rejects overlapping reservations. Service availability also accounts for provider-wide engagements and travel buffers. Focused API availability/calendar tests passed 38/38. The calendar availability endpoint does not include every asset/service conflict, so a date can appear selectable and then be rejected by authoritative booking validation. Runtime behavior and optional-line impact still need reproduction.
- **UX-01, package search date:** Web package results display the chosen date but explicitly say availability is confirmed on reservation; the browse query does not filter by date. This is a discoverability/usability gap, not evidence that the API accepts an unavailable booking.
- **UX-02/09, Citizen schedule:** API Citizen schedule conflicts are informational. Current source indicates Citizens may book overlapping events; resource/provider conflicts are enforced. Product intent is unresolved, so do not convert this warning into a booking block without an owner decision.
- **UX-07, booking state:** API paid bookings remain pending until payment confirmation; supplier-required bookings also block payment while awaiting approval. Free bookings have a separate confirmation path. A reported unpaid-confirmed defect is not established yet; verify the free path and exact UI state at runtime.
- **UX-03/04/05/06/10/11/12/13/14/15/16:** `/packages` and `/search` serve distinct package-vs-Foxer discovery tasks; `/venues/map` is already venue-only; the Foxers nav remains in the shared header on Packages, although active highlighting may not match. Scanner upload/check-in and navigation tests exist. Menus vary by role shell. More source/runtime review is needed before classifying the reported behavior as a defect.
- **Focused verification:** Web UX tests passed 46/46 across 10 files. API focused availability tests passed 38/38. The API full run reported 2,827 passed, 3 password-policy failures, and 119 suites failing on Stripe import because the isolated test environment supplied no Stripe test key. Mobile selected tests passed 49; the run also had a missing `record` dependency and an invalid test path. `pubspec.lock` does not resolve declared `record: ^7.2.0`; it was not changed.
- **Edit gate:** No code edits were made. The required GitHub issue/Claim-Before-Code lock is not yet available; `gh api user` currently fails through the injected proxy. Owner can restore CLI access with `gh auth refresh -h github.com` in a normal terminal and provide/link an issue for this audit.

## Consolidated observations

| ID | User-reported observation | Audit area | Evidence needed |
|---|---|---|---|
| UX-01 | An event can appear available while its venue may not be available. | Independent event, venue, and supplier availability; booking eligibility | Trace availability sources and reproduce overlapping/unavailable dates across API and clients. |
| UX-02 | Calendar relationships between Foxers need checking. | Resource calendars and schedule conflicts | Verify provider, venue, gear, and talent calendars and conflict rules. |
| UX-03 | Providers, gear, and talents appear in discovery; the reason is unclear. | Foxer discovery and content taxonomy | Trace discovery routes, labels, filters, and intended user tasks. |
| UX-04 | `/packages` and `/search` appear duplicative and should be consolidated. | Discovery information architecture | Compare route behavior, entry points, filters, deep links, and analytics before proposing a canonical flow. |
| UX-05 | The selected Foxers navigation button disappears in Packages. | Persistent navigation state | Reproduce on relevant viewport sizes and navigation paths; inspect shared shell and route state. |
| UX-06 | `/venues/map` should support venue discovery only. | Venue map purpose and interaction | Inspect map data, controls, result cards, and entry/exit navigation. Treat the proposed scope as a direction to assess, not a completed decision. |
| UX-07 | A booking can look booked without payment. | Booking/payment lifecycle and status language | Trace API state transitions, payment contract, and Web/Mobile status presentation; test unpaid and paid paths. |
| UX-08 | Existing bookings are not visible when selecting another date. | Citizen booking calendar | Reproduce date selection and verify whether the calendar filters, hides, or fails to load existing bookings. |
| UX-09 | Booking schedules may overlap. | Cross-resource calendar integrity | Test overlapping bookings against authoritative API conflict checks and client calendar rendering. |
| UX-10 | Foxers, Map, Republic, Bookings, and Passport navigation needs review. | Product information architecture | Map current primary tasks and navigation across Web and Mobile before changing labels or destinations. |
| UX-11 | Scanner image selection and upload have bugs. | Scanner media selection/upload | Reproduce file-picker, permissions, upload, retry, and error states on supported devices. |
| UX-12 | Scanner redirects or traps users. | Scanner navigation and recovery | Reproduce entry, success, failure, back, and exit paths; verify the top navigation remains usable as requested. |
| UX-13 | The top navigation bar should be retained. | Shared application shell | Record as a user constraint for design exploration; verify current behavior and responsive exceptions. |
| UX-14 | Hamburger menus differ between pages; one structure is requested. | Shared navigation consistency | Inventory menus and role-specific items; preserve authorization and role-specific destinations. |
| UX-15 | “My Places” is confusing. | Passport and saved-place terminology | Check current label, destination, empty state, and relationship to Passport and discovery. |
| UX-16 | Overall UI design is inconsistent. | Cross-platform visual system | Capture representative screens and compare typography, spacing, color, components, and responsive behavior. |

The reported observations are retained as reported findings until reproduced. No root cause is inferred from the report alone.

## Product direction and boundaries

- Keep the existing feature freeze while auditing and preparing proposals.
- Preserve authorization, role-specific access, privacy, payment state, and existing business workflows.
- A shared application shell, unified hamburger structure, design system, or large navigation change requires a concrete proposal and applicable approval before implementation.
- This proposal is Web-only: keep current Web routes, structure, and navigation; establish Web-specific visual and interaction consistency. Mobile visual and navigation redesign are outside scope. Business behavior parity remains required where the same workflow exists.
- “Foxers = find something to book; Bookings = manage what was booked” is a proposed information-architecture improvement, not an owner-approved requirement. Validate it with current routes and user tasks before adopting it.
- Review the supplied Mobile design reference before using it as a visual target. Until then, record it as pending and avoid speculative visual matching.
- Prefer small, evidence-backed fixes over a rewrite. Maintain Web/Mobile behavior parity where the same workflow is supported.

## Approved booking and supplier acceptance rules

These W1/W2 rules were explicitly approved by the owner and apply to the D5 supplier availability and withdrawal review:

### W1 — Availability and eligibility

- Declined and expired supplier invitations remain retryable or replaceable; neither permanently blocks the package.
- An unresolved required supplier blocks final booking confirmation and payment for the affected package.
- Withdrawal of a required supplier blocks affected new bookings until replacement or restored availability.
- Withdrawal of an optional supplier does not block the whole booking.
- Existing confirmed bookings and accepted financial commitments are protected.

### W2 — Optional withdrawal and pricing

- For affected unpaid bookings, withdrawn optional lines are excluded from displayed and payable prices, and the Citizen is told which item is unavailable and how the price changed.
- The API remains the authoritative pricing source; Web and Mobile display consistent availability and pricing.
- Revalidate unpaid quotations and checkout sessions where applicable.
- Never silently reprice, cancel, or modify a paid or confirmed booking.
- Paid bookings follow the applicable replacement, cancellation, refund, or resolution process.

The original withdrawal implementation is on the deployed baseline; corrective API follow-up #828 is open and the approved W1/W2 work is local across API/Web/Mobile. Reconcile client contracts and complete required gates before opening code PRs. Do not merge or deploy without required review and authorization.

## Verification and delivery plan

### Phase 1 — Recover evidence and establish the baseline

1. Restore or locate the authorized API, Web, and Mobile working clones without overwriting existing work.
2. Inspect repository instructions and current branches/working trees before editing.
3. Obtain a running authorized Web session and a Flutter development build/test device; otherwise record the exact access blocker.
4. Review the Claude artifact export/screenshots when available; compare against the current Mobile UI and note which guidance is applicable.
5. Reproduce each UX-01–UX-16 observation with route, role, viewport/device, steps, expected result, actual result, and evidence. Separate confirmed defects from design preferences.

### Phase 2 — Cross-layer technical audit

1. Trace event, venue, provider, gear, and talent availability from API source through Web and Mobile presentation.
2. Trace booking lifecycle and payment states, including unpaid checkout, confirmation, payment success/failure, and existing commitments.
3. Inventory `/packages`, `/search`, `/venues/map`, primary navigation, hamburger menus, Passport/My Places, and scanner journeys.
4. Verify calendar conflict detection at the API boundary and date navigation/rendering in both clients.
5. Check image selection/upload, navigation recovery, and responsive shell behavior on supported platforms.
6. Record each finding with evidence, severity, root cause, affected repos, compatibility implications, and the smallest effective fix.

### Phase 3 — Decision and proposal

1. Reconcile findings with current API contracts, booking states, payment contracts, and supplier commitments.
2. Classify items as confirmed defect, usability opportunity, preference, duplicate/existing behavior, or unverified.
3. Prepare an incremental implementation proposal with acceptance criteria and regression coverage.
4. Obtain required approval for major navigation, design-system, or booking/payment architecture changes before implementation.
5. Keep D5 implementation scoped to the approved W1/W2 rules; protect confirmed and paid records.

### Phase 4 — Implementation and verification

For approved changes, use repository branches and PRs targeting `staging`. Run applicable API tests, Web checks, Mobile format/analyze/tests, and cross-platform regression checks. Verify CI and review requirements. Do not merge or deploy without owner authorization. Compare before/after behavior on equivalent synthetic accounts and data.

### Phase 5 — Acceptance and records

Document measured/reproduced outcomes, unresolved blockers, PR links, CI/review/deployment evidence, and owner decisions. Mark tasks done only when their acceptance criteria and required verification are satisfied.

## Immediate blockers and owner inputs

- **Runtime audit:** provide an authorized synthetic Web session/account and a Mobile test build/device to reproduce journeys. Current source review and automated checks continue without these.
- **GitHub status/reviews and task claim:** `gh api user` fails through the injected proxy (`127.0.0.1:9`). In a normal terminal run `gh auth refresh -h github.com` and complete sign-in; also provide or approve a GitHub issue for this audit so the required claim can be acquired before code edits/new worktrees.
- **Full API verification:** provide/use a synthetic Stripe test-mode key in the isolated local test environment, never a live key, then rerun the full suite and triage the 3 password-policy failures.
- **Mobile verification:** resolve the declared `record: ^7.2.0` lockfile mismatch on an issue-claimed branch, then rerun the selected navigation/booking tests, analysis, and format checks.
- **Design scope:** Mobile screenshots are available. Web structure and navigation remain; align Web styles with a Web-specific system and do not port Mobile layouts/palette into Web.

## Completion criteria

- All UX-01–UX-16 have a documented evidence-based disposition.
- API, Web, and Mobile availability, booking/payment, calendar, discovery, navigation, and scanner behavior have been reconciled.
- Any implementation proposal has explicit scope, acceptance criteria, risks, and review requirements.
- Approved changes pass applicable CI and regression verification; release/deployment evidence is recorded separately.
- The Mobile design reference has been reviewed or remains clearly marked pending.

## Related records

- [UI/UX task](../../tasks/rmValdez/ui-ux-research-initiative.md)
- [Usability observations register](../02-foxpassport-ux-audit/usability-issues-and-observations.md)
- [Citizen journey](../02-foxpassport-ux-audit/citizen-user-journey.md)
- [Information architecture](../03-design-principles-and-strategy/information-architecture.md)
- [D5 supplier withdrawal task](../../tasks/rmValdez/d5-supplier-withdrawal.md)
