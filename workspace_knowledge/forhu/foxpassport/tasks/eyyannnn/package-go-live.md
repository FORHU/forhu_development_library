---
title: Package goes live, expiry, swap and the builder
status: done
updated: 2026-11-24
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Package goes live, expiry, swap and the builder

## Status and resume point

- **State:** done (in review, not merged). PRs api#469 (`Closes #461`, `Closes #462`, stacked on api#467) and mobile#507 (`Closes #495`, stacked on mobile#505), both to `staging`; issues on Dev - Done; api#462 commented that "new price" was dropped. Final checks: API 3088/3088, mobile 1930/1930, analyze clean (eyyannnn, 2026-11-24).
- **Done so far:**
  - Branches `feat/package-go-live` in API and mobile from `origin/feat/open-packages`; issues api#461, api#462, mobile#495 In progress; design in the deliverables package. Decision: "Offer a new price" dropped (#264 C6 stays); Swap and Remove instead (eyyannnn, 2026-11-24).
  - API built (uncommitted): migration `20261124130000_package_request_expiry` (`expired`, `requestedAt`, `remindedAt`; applied to local dev and test DBs); requests stamp `requestedAt` and tell the Supplier (`PACKAGE_INVITE`); answers tell the Event Foxer (`tellEventFoxer`); expired can't be answered and frees a spot; hourly `package-request-sweep` (expire after 3 days, remind after 2); `submitTemplate` refuses until required lines accepted (409 `SUPPLIERS_NOT_READY`, names them); `POST /event-templates/matches/:matchId/leave` (live package back to `draft` if the line was required). `tests/package-go-live.spec.ts` (10); tsc, lint, validate, rbac (173) clean (eyyannnn, 2026-11-24).
  - Mobile built (uncommitted): builder counts (`_AnswerCounts`), Required/Optional and days left on each item, Swap (remove + picker on its list) and Remove for declined or expired, `expired` chip; review row "Every required Supplier accepted" + "Waiting on …" (client blocks only on known non-accepted answers; the API decides the rest); Leave on "Packages you're in"; Open packages in the Event Foxer's More. Spaces and routes tests 560 + new tests passing; analyze clean (eyyannnn, 2026-11-24).
- **Next steps:**
  1. Wait for review; merge order api#453 → #466 → #467 → #469, mobile#500 → #504 → #505 → #507. Then the web: show expiry and the submit block in the web builder (not tracked yet).
  2. Pre-existing, not ours: duplicate l10n keys `searchClearFilters` and `homeYourNextNight` in `app_en.arb`.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-api` and `fox-passport-republic-mobile`: `feat/package-go-live` from `origin/feat/open-packages`, uncommitted.
- **PR mode:** `auto` (visibility: `ready`; inherited from the project README).
- **Issues:** `fox-passport-republic-api#461` (https://github.com/FORHU/fox-passport-republic-api/issues/461), `fox-passport-republic-api#462` (https://github.com/FORHU/fox-passport-republic-api/issues/462), `fox-passport-republic-mobile#495` (https://github.com/FORHU/fox-passport-republic-mobile/issues/495), board `In progress`; parent `fox-passport-republic-api#458`.
- **Blockers and open questions:** None.
- **Last verified:** 2026-11-24

## Objective

Finish package team building (api#458): requests expire after 3 days with a reminder, every answer reaches the Event Foxer, a package goes for review only once its required Suppliers accepted (admin approval puts it live), a declined or expired Supplier can be swapped or removed, and a Supplier can leave. The mobile builder shows all of it.

## Affected repositories

- `fox-passport-republic-api`: expiry, notifications, sweep, submit check, leaving.
- `fox-passport-republic-mobile`: builder, Leave package, Event Foxer Open packages entry.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/eyyannnn/2026-11-24-package-go-live/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/eyyannnn/2026-11-24-package-go-live/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/eyyannnn/2026-11-24-package-go-live/diagrams.md)

## Requirements

- **In scope:** api#461, api#462 (without "new price"), mobile#495, Event Foxer Open packages entry.
- **Out of scope:** web changes (the web builder and Passport don't show expiry or the submit block yet).
