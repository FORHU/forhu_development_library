---
title: Owners withdraw an accepted revenue share (api#630)
status: archived     # active until State is done, then archived
updated: 2026-12-09
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Owners withdraw an accepted revenue share (api#630)

## Status and resume point

- **State:** done (merged to staging 2026-12-09: [api#633](https://github.com/FORHU/fox-passport-republic-api/pull/633), [app#512](https://github.com/FORHU/fox-passport-republic-app/pull/512))
- **Done so far:**
  - ADR 0014 written (api#631); no cancelling for v1 (owner, 2026-12-09).
  - API: migration `20261209140000_investment_withdrawal`, `PATCH /v1/investments/:id/withdraw`, payment-time rule in `resolveInvestorSplit`, notifications and hourly end job, tests. validate, validate:rbac, build passed; lint 0 errors (6 warnings) (rmValdez, 2026-12-09).
  - Web: Withdraw button with confirmation and end date in Creator dashboard → Partnerships. type-check, validate passed; lint 0 errors (86 warnings, as staging); `pnpm test` 247 files / 1,829 tests passed; build skipped (UI only, CI runs it) (rmValdez, 2026-12-09).
- **Next steps:**
  1. Done: owner merged api#633 and app#512 to staging (2026-12-09). API full `pnpm test` passed: 299 files / 4,094 tests.
  2. Done on dev 2026-12-09 after release api#639: `investor@example.com` offered Grand Palace Hall a 10% venue_equity share (`2b0cbf42-…`); withdraw before acceptance: investor 403, Mayor 400; Mayor accepted; investor and a Citizen 403; Mayor withdrew 200 (`shareEndsAt` 2027-01-08, withdrawal + 30 days); again 409; investor notified ("Revenue share withdrawn … ends on January 8, 2027: bookings paid before then still pay your share") (rmValdez, 2026-12-09).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api` and `fox-passport-republic-app`: `feat/revenue-share-withdrawal`.
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#630` (https://github.com/FORHU/fox-passport-republic-api/issues/630), closed (merged to staging), board `Dev - Done`. Part of `api#537`.
- **Blockers and open questions:** none. Known approximation: a booking with no Central Payment record counts as paid at completion.
- **Last verified:** 2026-12-09

## Objective

A Venue's Mayor or an Event's Owner can withdraw a revenue share they accepted, with 30 days' notice, enforced by the API (ADR 0014).

## Affected repositories

- `fox-passport-republic-api`: schema, endpoint, payout split, notifications, job, tests.
- `fox-passport-republic-app`: Withdraw button on the Partnerships page.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/rmValdez/2026-12-09-revenue-share-withdrawal/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/rmValdez/2026-12-09-revenue-share-withdrawal/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/rmValdez/2026-12-09-revenue-share-withdrawal/diagrams.md)

## Requirements

- **In scope:** api#630 checklist; owner Withdraw button on web.
- **Out of scope:** cancelling a withdrawal; an Investor-side share status screen; Partners app screens.
