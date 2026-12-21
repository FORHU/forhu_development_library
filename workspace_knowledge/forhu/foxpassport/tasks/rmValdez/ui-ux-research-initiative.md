---
title: FoxPassport UI/UX Research and Design Improvement Initiative
status: active
updated: 2026-12-18
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# FoxPassport UI/UX Research and Design Improvement Initiative

## Status and resume point

### Standalone Provider booking direction and verification (2026-12-18)

- **Owner direction:** Providers are a primary discovery category. Services/Talents and Gear are Provider offerings. A Citizen can book these offerings directly without an Event, Venue, or Package. Keep the existing Web routes, page structure, and navigation destinations; Mobile visual redesign remains out of scope.
- **Source classification:** partially implemented end to end. API direct Service/Gear creation, availability, server price preview, payment settlement, and item-specific cancellation exist. Web direct checkout and an individual fulfillment pass exist. Mobile can create/pay for standalone items.
- **Confirmed gaps:** Web `/search` presents Providers, Gear, and Talent as sibling categories; Web Provider profiles hide Services when the same Provider has Gear; the Web Citizen booking list and Mobile Tickets list use event-only booking reads; Mobile's generic ticket cancellation does not use the item-specific cancellation endpoints. Web item management is reachable from the checkout's fulfillment pass but is not integrated into the Citizen booking list.
- **Quotation meaning:** current direct item checkout provides a server-calculated price preview, not a negotiated standalone Provider quotation. Match-request quotes are a separate Event/Match workflow.
- **Evidence and handoff:** detailed route/source matrix and acceptance criteria are in booking architecture §2.1.1 and the [current Web experience audit](../../ui-ux-research/02-foxpassport-ux-audit/current-web-experience.md). The Web-first information-architecture and mixed-profile issue is added to the [Claude Code roadmap](../../ui-ux-research/05-evaluation-and-implementation/implementation-roadmap.md). API/Web/Mobile booking-history and Mobile cancellation gaps are technical follow-up, not a redesign task.
- **Verification limit:** source-level review only; no authorized synthetic browser/device sessions or real/test-mode Stripe checkout was run for this audit. No application code or booking architecture was changed.

### Latest continuation (2026-12-18)

- **Design scope:** The current visual/navigation proposal is Web-only. Preserve existing Web routes, page structure, and navigation. Mobile UI redesign is out of scope; shared business-rule fixes may still span API, Web, and Mobile.
- **Documentation advanced:** Added Web navigation principles, a concept-level information architecture, and discovery/booking hypotheses to the existing Phase 3–4 documents. These are explicitly proposals, not runtime-verified findings.
- **Evidence:** Availability/conflict API suites passed 88/88; focused Web availability/status UI suites passed 35/35. D5 price-review behavior is local and unreleased. A complete browser journey still needs an authorized synthetic Citizen session.
- **Remaining design gates:** Confirm Truffle reference pages/screens; map the existing Web routes and role navigation; reproduce reported UX items in an authorized session. No Web code changes were made.
- **Execution boundary:** The overarching UX audit still has no issue/claim, so do not edit app code or create another code worktree. Documentation and source-grounded proposals can continue.

### Source audit and Claude handoff (2026-12-18)

- Completed a source-level map of Web routes and shell components in `current-web-experience.md`; filled the UX-01–UX-16 evidence register with status, concrete source/test evidence, and acceptance evidence still needed.
- Prepared six unfiled Web issue drafts in `implementation-roadmap.md`, prioritized and technically assessed them. These preserve current routes, page structure, navigation, authorization, and business behavior; Mobile visual redesign stays out of scope.
- A localized D5 Web correction now disables booking and names any withdrawn required item. This is a business-rule presentation fix, not a Web visual redesign.
- **Still not captured:** synthetic role screenshots and runtime reproductions. No authorized Web session/device was available. No GitHub issues were filed from the drafts and no agent ownership was changed.

- **State:** in progress (cross-platform source audit and focused verification underway; runtime reproduction and implementation issues still pending)
- **Done so far:**
  - Scaffolded dedicated UI/UX Research workspace at [`ui-ux-research/`](../../ui-ux-research/README.md) with all 5 numbered kebab-case phase folders (`01-reference-product-research` through `05-evaluation-and-implementation`) and structured document templates (rmValdez, 2026-12-07).
  - Established the global cross-project UI/UX standard ([`guidelines/ui-ux-design-guidelines.md`](../../../../../guidelines/ui-ux-design-guidelines.md) + `guidelines/README.md` + updated `AGENTS.md`, `README.md`, `architecture.md`) via `rmValdez/development_library#164` → `rmValdez/development_library_template#87/#88` → merged `template/main` into `FORHU/forhu_development_library` ([PR #197](https://github.com/FORHU/forhu_development_library/pull/197), merged to `staging` at `b25d431`) and linked `ui-ux-research/` to it (rmValdez, 2026-12-07).
  - Consolidated the owner's reported Web observations, evidence labels, approved W1/W2 rules, and verification-first delivery plan in [`citizen-journey-stabilization-plan.md`](../../ui-ux-research/05-evaluation-and-implementation/citizen-journey-stabilization-plan.md) (rmValdez, 2026-12-17).
  - Located all three authorized code clones and fetched `origin/staging` without overwriting existing work. Read-only source review and focused verification were completed for priority booking, availability, navigation, map, and scanner paths.
  - API focused availability/regression tests passed (38/38); Web focused UX tests passed (46/46). The full API run completed with 2,827 passing tests, 3 password-policy failures, and 119 suites failing during import because Stripe was initialized with an empty test key.
  - Mobile selected tests passed 49 cases; the run had two failures (one missing `record` package due to a stale lock/config and one nonexistent test path). An offline enforced `pub get` confirmed `pubspec.lock` does not resolve the declared `record: ^7.2.0`; no lockfile was changed.
  - Reviewed supplied Mobile screenshots. The owner clarified that Web keeps its current routes, page structure, and navigation and receives a Web-specific style-consistency pass; Mobile visuals are not to be copied into Web.
- **Next steps:**
  1. Finish read-only UX-01–UX-16 review and update the evidence register; keep reported observations distinct from reproduced defects.
  2. Obtain a GitHub issue for this audit and complete the required Claim-Before-Code lock/visibility steps before edits or a new worktree.
  3. In the API isolated test environment, rerun the full suite with a synthetic Stripe test key configured; inspect and resolve the 3 password-policy failures if they reproduce.
  4. Reconcile `pubspec.yaml`/`pubspec.lock` through an issue-claimed Mobile task, then rerun Mobile format, analysis, and targeted tests including the actual navigation test path.
  5. Obtain an authorized synthetic Web session/device build to reproduce the remaining runtime observations; do not use real customer data or financial transactions.
  6. Prepare incremental, evidence-backed fixes and obtain any applicable approval; preserve Web routes, structure, and navigation while aligning Web page styles to a Web-specific system.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace` ([PR #197](https://github.com/FORHU/forhu_development_library/pull/197) merged to `staging` at `b25d431`). API root: `fix/draft-no-price` `089cff18`, clean. Web root: `fix/clear-location-filter` `dbf4d1f0`, clean. Mobile root: `fix/place-delete-removes-unused` `859adf7`, clean. Existing API D5 worktree: `fix/d5-unpaid-optional-withdrawal` `082ace3f`, clean. No code files were edited.
- **PR mode:** `auto` (visibility: `ready`, from project README)
- **Issues:** none (research & design initiative; implementation issues will be created from Phase 5 roadmap)
- **Blockers and open questions:** Read-only GitHub access works through the supported elevated path. There is still no issue/claim for the overarching UX audit, so app-code changes/new worktrees remain blocked. No authorized browser/device session or synthetic role accounts were supplied for runtime reproduction/screenshots. Current D5 Mobile lock is consistent for `record`; the full test suite has 60 failures, led by an unrelated LaunchOverlay dispose bug that needs a separate issue/claim. Truffle research still needs confirmed reference URLs/screens. Keep Mobile visual changes out of scope.
- **Last verified:** 2026-12-18 (see latest continuation above; earlier checkpoint notes below retain historical status).

## Objective

Improve FoxPassport's UI/UX planning and design capabilities by studying successful B2C products (starting with Truffle), auditing FoxPassport's existing Web and Mobile experiences, establishing transferable design principles aligned with FoxPassport's identity, exploring prototypes for Discovery / Collections / Booking, and producing a prioritized implementation roadmap.

## Affected repositories

- `fox-passport-republic-app`: Phase 2 UX audit, Phase 3–4 design alignment, Phase 5 feasibility & roadmap
- `fox-passport-republic-mobile`: Phase 2 UX audit, Phase 3–4 design alignment, Phase 5 feasibility & roadmap
- `fox-passport-republic-api`: Phase 5 feasibility assessment for any new data models (e.g., saved Collections/Folders)

## Workspace & Deliverables Reference

- **Central Workspace:** [`ui-ux-research/README.md`](../../ui-ux-research/README.md)
- **Phase 1 (Day 1):** [`01-reference-product-research/`](../../ui-ux-research/01-reference-product-research/README.md)
- **Phase 2 (Day 2):** [`02-foxpassport-ux-audit/`](../../ui-ux-research/02-foxpassport-ux-audit/README.md)
- **Phase 3 (Day 3):** [`03-design-principles-and-strategy/`](../../ui-ux-research/03-design-principles-and-strategy/README.md)
- **Phase 4 (Day 4):** [`04-design-exploration-and-prototypes/`](../../ui-ux-research/04-design-exploration-and-prototypes/README.md)
- **Phase 5 (Day 5):** [`05-evaluation-and-implementation/`](../../ui-ux-research/05-evaluation-and-implementation/README.md)

## Requirements

- **In scope:** 5-day structured UI/UX research, audit, principles, exploration/wireframes/prototypes, and prioritized roadmap documented in the Development Library.
- **Out of scope:** Direct production code edits during the research phases; replicating another product's visual interface.

## Acceptance criteria

- Dedicated `ui-ux-research/` workspace established and linked in the Development Library.
- Phase 1: Truffle UI/UX Reference Analysis completed with verified patterns.
- Phase 2: FoxPassport Web & Mobile UX Audit completed with prioritized usability observations.
- Phase 3: FoxPassport UI/UX Design Principles documented across IA, navigation, interaction, visual, and responsive dimensions.
- Phase 4: User flows, wireframes, and interactive prototypes prepared for Experience Discovery, Collections & Organization, and Booking.
- Phase 5: Evaluated improvement proposal and implementation roadmap ready for engineering execution.

## Permanent documentation updated

- [`guidelines/ui-ux-design-guidelines.md`](../../../../../guidelines/ui-ux-design-guidelines.md)
- [`ui-ux-research/README.md`](../../ui-ux-research/README.md)
- [`README.md`](../../README.md)
- [`citizen-journey-stabilization-plan.md`](../../ui-ux-research/05-evaluation-and-implementation/citizen-journey-stabilization-plan.md)
