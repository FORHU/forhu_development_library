---
title: Event Foxer package status on the web, private packages owner-only
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Event Foxer package status on the web, private packages owner-only

## Status and resume point

- **State:** done (PRs `fox-passport-republic-api#617` and `fox-passport-republic-app#486` merged into `staging` 2026-12-09; archived by rmValdez, 2026-12-10)
- **Done so far:**
  - Confirmed the web has none of mobile#509 (no status line, status page or "Packages waiting" card) and that the API already sends every field it needs. Found that any signed-in user can read anyone's draft packages. Plan approved, with the read fix in this task (As3l, 2026-12-04).
  - Created the branches and the deliverables package (As3l, 2026-12-04).
  - **API implemented, uncommitted** (As3l, 2026-12-04): `template-access.ts` (`canReadTemplate`, `redactForViewer`); `getTemplatesForViewer` / `getTemplateForViewer` in the service; a `status` filter in the repository; the controller uses them. Tests in `tests/event-template.read-access.http.spec.ts`.
  - **Web implemented, uncommitted** (As3l, 2026-12-04): `src/shared/lib/packageStanding.ts`; status line and See status on `EventsSection`; `/creator-dashboard/events/[id]/status` (`PackageStatusClient`, `usePackageStatus`); `PackagesWaitingCard` on the desktop and mobile home. Tests added.
  - Checks run; see QA outcomes. Code review: no blockers (As3l, 2026-12-04).
- **Next steps:**
  1. Browser check (deliverables.md §4).
  2. Commit, push and open PRs to `staging` (PR mode `auto`), api before app. Never merged by the agent.
- **Working branches:**
  - library: `docs/As3l-foxpassport-workspace` (pull request: none)
  - `fox-passport-republic-api`: `feat/package-status-web` (from `origin/staging` `f21840f`), clean
  - `fox-passport-republic-app`: `feat/package-status-web` (from `origin/staging` `efb5f65f`), clean
- **PR mode:** `auto` (visibility: `ready`), inherited from the project README
- **Issues:** none; the developer chose not to create one. Web parity for mobile#509.
- **Blockers and open questions:** the mobile issue called the website out of scope. Confirm with the team that the creator dashboard should get this (not blocking).
- **Last verified:** 2026-12-10

## Objective

Event Foxers on the website see where each package stands, as on mobile (mobile#509). Draft packages, and Suppliers' decline reasons, are no longer readable by every signed-in user.

## Affected repositories

- `fox-passport-republic-api`: who can read `GET /event-templates` and `GET /event-templates/:id`, and which line fields they see.
- `fox-passport-republic-app`: events card status line, status page and dashboard home card.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/As3l/2026-12-04-package-status-web/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/As3l/2026-12-04-package-status-web/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/As3l/2026-12-04-package-status-web/diagrams.md)

## Requirements

- **In scope:** status line, status page, home card, owner-only reads of unpublished packages, tests.
- **Out of scope:** editing a live package ("change waiting"), offering a new price, new API endpoints.

## Acceptance criteria

See the [execution plan](../../deliverables/As3l/2026-12-04-package-status-web/deliverables.md) §3.

## Testing requirements

- API: `pnpm validate`, `validate:rbac`, `lint`, `test`, `build`.
- App: `pnpm validate`, `lint`, `type-check`, `test` (from an uppercase `C:\` path), `build`.
- Browser check.

## Dependencies and open questions

- Mobile parity source: `lib/features/spaces/domain/package_standing.dart` and `package_invite.dart` on mobile `staging`.

## Implementation notes

- `packageStanding.ts` lives in `src/shared/lib/`: the dashboard feature may not import the event feature (`pnpm validate`). The status page composes `dashboard` and `gamification` (decline reason labels) in the app layer.
- The API check is in the service, as the repo's RBAC rule asks for routes guarded only by sign-in. Redaction runs after the cache and copies the lines, so cached rows are never changed.

## QA outcomes

Run 2026-12-04 on `feat/package-status-web` (uncommitted).

**API**
- `pnpm validate`: passed. `pnpm validate:rbac`: passed.
- `pnpm lint`: 109 errors, all "Delete ␍" in `src/modules/cancellation-policy/cancellation-policy.controller.ts`, not touched by this task: LF in git, CRLF in this local checkout only (pre-existing, local). The touched files lint clean.
- `pnpm test`: 3949 passed, 39 failed in 5 DB-backed specs (`booking.visibility`, `booking.cancel-tells-guests`, `public-events*`). Cause: the local test database lacks the `public_event_departures` table from api#601's migration. Blocked (local database); none of them calls the changed endpoints. The new `event-template.read-access.http.spec.ts`: 10 passed.
- `pnpm build`: passed.

**Web**
- `pnpm validate`, `type-check`, `test` (224 files, 1638 tests), `build`: passed. `pnpm lint`: 0 errors, 86 warnings, none in the touched files.

**Not yet:** browser check.

## Known limitations

- The 3-day answer window is copied from the API (`REQUEST_TTL_MS`), which doesn't send it.
- The events list can lag up to 120 s behind a Supplier's answer (API cache); the status page reads the detail endpoint.
- The home card reads up to 50 packages.
- Days left are worked out when the page renders; they don't tick while it stays open.

## Permanent documentation updated
