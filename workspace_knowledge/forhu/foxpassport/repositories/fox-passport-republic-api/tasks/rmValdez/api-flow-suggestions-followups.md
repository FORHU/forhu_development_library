---
title: API Flow Suggestions follow-ups (api#537)
status: active
updated: 2026-12-09
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# API Flow Suggestions follow-ups (api#537)

## Status and resume point

- **State:** in progress (taken over from `Luwijiiiiiiii` on 2026-12-08; Phases 1–4 merged in `staging`)
- **Done so far:**
  - Phases 1, 2, 3 (`api#527`), and 4 implemented and merged to `staging` in [api#564](https://github.com/FORHU/fox-passport-republic-api/pull/564) (`f0ccee9b`), [app#454](https://github.com/FORHU/fox-passport-republic-app/pull/454) (`caae7927`), and [mobile#567](https://github.com/FORHU/fox-passport-republic-mobile/pull/567). Full implementation history in [Luwijiiiiiiii/api-flow-suggestions.md](../Luwijiiiiiiii/api-flow-suggestions.md). (Luwijiiiiiiii, 2026-12-02)
  - Remaining follow-ups on epic `api#537` taken over by `rmValdez`. (rmValdez, 2026-12-08)
  - Step 1 done: audit found only the seed accounts `admin@example.com` and `partner@example.com` mixed (local and dev); rule 2 now a database CHECK in [investor-not-owner-constraint](investor-not-owner-constraint.md), api#629 merged to `staging` (rmValdez, 2026-12-09)
  - Step 2 decided by the owner (2026-12-09), recorded in ADR 0014 (`docs/adr/0014-partner-follow-up-decisions.md`, [api#631](https://github.com/FORHU/fox-passport-republic-api/pull/631), merged to `staging`): Investor application fields unchanged (1a); owners may withdraw an accepted revenue share with 30 days' notice, effective end = withdrawal + 30 days, bookings paid before it keep the share, paid splits untouched, investor notified (2b, to build in [api#630](https://github.com/FORHU/fox-passport-republic-api/issues/630), board To-Do); only Providers apply as Event Coordinator, already enforced (3) (rmValdez, 2026-12-09)
- **Next steps:**
  1. Done 2026-12-09: api#630 merged to staging (api#633, app#512): [revenue-share-withdrawal](../../../../tasks/rmValdez/revenue-share-withdrawal.md).
  2. Coordinate owner-consent (accept, decline, and withdraw) and funding-request screens inside the Partners app ([partners-app-epic.md](../../../fox-passport-republic-partners-app/tasks/rmValdez/partners-app-epic.md)).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `docs/adr-0014-partner-follow-ups` (pushed, PR api#631).
- **PR mode:** `auto` (visibility: `ready`, from project README)
- **Issues:** `fox-passport-republic-api#537` (https://github.com/FORHU/fox-passport-republic-api/issues/537), board status `Dev - Done`, open for follow-ups; `fox-passport-republic-api#630` (https://github.com/FORHU/fox-passport-republic-api/issues/630), closed (merged to staging), board `Dev - Done`.
- **Blockers and open questions:** Existing revenue shares pause until owners accept, and owners have no UI screen yet (tracked in Partners app epic).
- **Last verified:** 2026-12-09

## Objective

Close out the remaining database constraint, product-decision, and UI follow-ups from epic `api#537` after Phases 1–4 merged.

## Affected repositories

- `fox-passport-republic-api`: rule 2 `CHECK` constraint migration and Investor application validation.
- `fox-passport-republic-partners-app`: owner-consent and funding-request screens.

## Deliverables & Architecture Reference

- **Prior Task Record:** [Luwijiiiiiiii/api-flow-suggestions.md](../Luwijiiiiiiii/api-flow-suggestions.md)
- **Partners App Epic:** [partners-app-epic.md](../../../fox-passport-republic-partners-app/tasks/rmValdez/partners-app-epic.md)

## Requirements

- **In scope:** Follow-ups listed on `api#537` after `api#564`.
- **Out of scope:** Core Phases 1–4 already merged in `api#564`.

## Acceptance criteria

Mixed Investor + Venue/Event Foxer accounts resolved and constrained, open product questions answered, and owner-consent / funding-request UIs tracked and delivered.

## Testing requirements

API `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build` for any follow-up PR.
