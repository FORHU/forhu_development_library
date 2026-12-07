---
title: Provider application category tags and suggestions
status: done
updated: 2026-11-23
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Provider application category tags and suggestions

## Status and resume point

- **State:** done. [mobile#490](https://github.com/FORHU/fox-passport-republic-mobile/pull/490) and [api#446](https://github.com/FORHU/fox-passport-republic-api/pull/446) merged into staging (2026-11-23).
- **Done so far (eyyannnn, 2026-11-23):**
  - API: category suggestions (`POST /categories/provider-specialties/suggestions` for any signed-in user, allow-listed in `validate-rbac-guards.mjs`; `GET` queue, `approve` and `reject` behind `categories:manage`; approve creates the listing subcategory and closes every open request for the slug in one transaction, audited). Provider application details: `basedIn`, `basedInLat`/`basedInLng`, `travelRange`, `mainSpecialty`, and `specialtyDetails` (a line and up to 6 private image uploads per specialty). Two additive migrations.
  - Mobile: Provider application as the 4-step wizard from the canvas designs (intro, business with a use-my-location button, categories with a starred main one and "Suggest a category", a line and photos per category, documents, review, sent). Venue Foxer, Event Foxer and Event Coordinator moved to the same layout (shared widgets in `widgets/apply_wizard.dart`, page `role_wizard_page.dart`). Built on rmValdez's roles catalog (mobile#488, merged into our branch, then into staging). The Provider draft resets when the signed-in user changes.
  - Canvas: "Pick your categories" artboard updated (star for main, suggest states).
  - Code review run; one blocker (draft survived sign-out) fixed.
- **Next steps:**
  1. Watch CI on [mobile#490](https://github.com/FORHU/fox-passport-republic-mobile/pull/490) and [api#446](https://github.com/FORHU/fox-passport-republic-api/pull/446); fix anything that fails. Repository owners review and merge.
  2. Apply both migrations to the dev database (`prisma migrate diff` first) and try the wizards on a real phone against the API.
  3. Follow-ups to raise: admin web screens for the new application fields and the suggestion queue (app issue); removing the old single-page form `role_application_page.dart` once rmValdez agrees; approval per category ("Your categories (later)" screen).
- **Working branches:**
  - Library: `docs/eyyannnn-foxpassport-workspace` (PR: see the checkpoint report).
  - Mobile: `feat/provider-application-tags` in the main clone `active_workspace/fox-passport-republic-mobile`, clean, pushed; [mobile#490](https://github.com/FORHU/fox-passport-republic-mobile/pull/490). The old worktree `active_workspace/fox-passport-republic-mobile-provider-tags` is on a detached HEAD with a stale duplicate copy; safe to remove.
  - API: `feat/provider-application-tags` in the worktree `active_workspace/fox-passport-republic-api-provider-tags`, clean, pushed; [api#446](https://github.com/FORHU/fox-passport-republic-api/pull/446). The main API clone stays on `feat/partner-replacement-no-confirm`.
- **PR mode:** `auto` (visibility: `ready`; inherited from the project README).
- **Issues:** `fox-passport-republic-mobile#487` and `fox-passport-republic-api#440`: closed (merged to staging), both in Merged at staging.
- **Blockers and open questions:** None blocking. Open: Venue/Event/Event Coordinator now require at least one category (old form allowed none); Provider applications no longer send the free-text `assetTypes`/`serviceTypes` (stored as empty lists); NBI and TIN number fields dropped from the Provider wizard to match the design.
- **Last verified:** 2026-11-23. Mobile: `flutter gen-l10n`, `dart format` check, `flutter analyze` (no issues), isolation scan, `flutter test` 1,910 passed. API: `validate`, `validate:rbac`, `lint`, `build` passed; `pnpm test` 2,996/2,998 in a full run alongside the mobile suite, the 2 failures (`better-auth.brute.spec.ts`, `bidding.http.spec.ts`) pass on re-run on this branch and on staging (27/27).

## Objective

Let providers select active specialties from the shared catalog and propose a
missing specialty for review. A suggestion must never behave as an active
specialty until an authorized reviewer approves it and publishes it to the
catalog. Extended during the work to the full Provider application wizard from
the canvas designs, and the same layout for the other role applications.

## Affected repositories

- `fox-passport-republic-mobile`: the role application wizards, category tags,
  suggestions, location button.
- `fox-passport-republic-api`: suggestion review queue and the Provider
  application detail fields.

## Deliverables & Architecture Reference

- **Architecture:** [architecture.md](../../deliverables/eyyannnn/2026-11-23-provider-application-tags/architecture.md)
- **Execution Plan:** [deliverables.md](../../deliverables/eyyannnn/2026-11-23-provider-application-tags/deliverables.md)
- **Visual Diagrams & Guide:** [diagrams.md](../../deliverables/eyyannnn/2026-11-23-provider-application-tags/diagrams.md)
- **Designs:** "Supplier Booking Requests" canvas, Provider page ("Become a Provider" to "Application sent").

## Requirements

- **In scope:** live catalog selection; missing-category suggestion; pending
  suggestions; authorized approval or rejection; the Provider wizard with based-in
  (and coordinates), travel range, main category, per-category lines and photos;
  the wizard layout for Venue Foxer, Event Foxer and Event Coordinator.
- **Out of scope:** approval per category and the "Your categories (later)"
  screen; Gear/Services groups in the catalog (waits for the team's category
  list); admin web screens.

## Acceptance criteria

All met; see [deliverables.md](../../deliverables/eyyannnn/2026-11-23-provider-application-tags/deliverables.md).

## QA outcomes

See the resume point's **Last verified**. Not yet tried on a real phone; the
migrations are not yet applied to a database.

## Known limitations

- Answers in the Provider wizard last only while the app is open.
- Work photos are private: reviewers see them, the public profile does not yet.
- Approval is still for the whole application, not per category.

## Permanent documentation updated

- FoxPassport architecture deliverables index.
