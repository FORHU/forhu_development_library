---
title: Open packages and applications
status: done
updated: 2026-11-24
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Open packages and applications

## Status and resume point

- **State:** done (in review, not merged). PRs api#467 (`Closes #460`, stacked on api#466) and mobile#505 (`Closes #494`, stacked on mobile#504), both to `staging`; issues on Dev - Done (eyyannnn, 2026-11-24).
- **Done so far:**
  - Branches `feat/open-packages` created in API and mobile from `origin/feat/package-provider-requests` (api#466, mobile#504); design in the deliverables package; issues api#460 and mobile#494 In progress (eyyannnn, 2026-11-24).
  - API built (uncommitted): `PackageApplication` model + migration `20261124120000_add_package_applications` (applied to local dev and test DBs); module `package-application` (service, controller, routes at `/v1/package-applications`): open list and detail (detail returns the caller's live listings with `canApply` / `why`), apply, withdraw, owner list, accept (attach as accepted line, close the others for that spot) and decline with a reason; notifications. RBAC scanner now counts `requirePermissionAny` (ceiling 179 → 173). `tests/package-applications.spec.ts` (15) passing; tsc, lint, validate, rbac clean (eyyannnn, 2026-11-24).
  - Mobile built (uncommitted): Open packages list, package page with spots, apply sheet (blocked choices say why), withdraw; Applications page from the studio's Package step (saved packages), accept, decline via the shared `DeclineReasonSheet` (refactored from the invite decline sheet); More entries in Gear, Services and Venue spaces; `test/features/spaces/open_packages_test.dart` (6) passing; analyze clean (eyyannnn, 2026-11-24).
  - Final checks: API 3075/3075 and the spec 15/15; mobile 1926 passed with 2 Venue More layout failures (a 5th entry broke the 2×2 grid), fixed by moving Open packages to the quick row (61/61 in that file); analyze clean. Committed, pushed, PRs opened (eyyannnn, 2026-11-24).
- **Next steps:**
  1. Wait for review; merge order api#453 → #466 → #467, mobile#500 → #504 → #505.
  2. The Event Foxer's Open packages entry was added in `package-go-live` (mobile#507).
  3. Next in the epic: api#461 (submit when required Suppliers accepted, admin, live), mobile#495 (builder screen), api#462 (swap, expiry, notifications).
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-api` and `fox-passport-republic-mobile`: `feat/open-packages`, pushed, clean.
- **PR mode:** `auto` (visibility: `ready`; inherited from the project README).
- **Issues:** `fox-passport-republic-api#460` (https://github.com/FORHU/fox-passport-republic-api/issues/460), `fox-passport-republic-mobile#494` (https://github.com/FORHU/fox-passport-republic-mobile/issues/494), board `In progress`; parent `fox-passport-republic-api#458`.
- **Blockers and open questions:** None.
- **Last verified:** 2026-11-24

## Objective

Packages being built are open to Providers, Venue Foxers and Event Foxers (never citizens), who apply with one of their listings; a taken spot (one venue, one per category) can't be applied for. The Event Foxer accepts or declines applications. Second slice of api#458.

## Affected repositories

- `fox-passport-republic-api`: applications model, open list, apply and answer.
- `fox-passport-republic-mobile`: Open packages tab, apply sheet, Applications in the studio.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/eyyannnn/2026-11-24-open-packages/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/eyyannnn/2026-11-24-open-packages/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/eyyannnn/2026-11-24-open-packages/diagrams.md)

## Requirements

- **In scope:** api#460 and mobile#494 acceptance criteria (as updated 2026-11-24).
- **Out of scope:** submit and going live (api#461), the full builder screen (mobile#495), expiry, reminders, swaps (api#462).
