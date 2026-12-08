---
title: API Flow Suggestions follow-ups (api#537)
status: active
updated: 2026-12-08
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# API Flow Suggestions follow-ups (api#537)

## Status and resume point

- **State:** in progress (taken over from `Luwijiiiiiiii` on 2026-12-08; Phases 1–4 merged in `staging`)
- **Done so far:**
  - Phases 1, 2, 3 (`api#527`), and 4 implemented and merged to `staging` in [api#564](https://github.com/FORHU/fox-passport-republic-api/pull/564) (`f0ccee9b`), [app#454](https://github.com/FORHU/fox-passport-republic-app/pull/454) (`caae7927`), and [mobile#567](https://github.com/FORHU/fox-passport-republic-mobile/pull/567). Full implementation history in [Luwijiiiiiiii/api-flow-suggestions.md](../Luwijiiiiiiii/api-flow-suggestions.md). (Luwijiiiiiiii, 2026-12-02)
  - Remaining follow-ups on epic `api#537` taken over by `rmValdez`. (rmValdez, 2026-12-08)
- **Next steps:**
  1. Audit and settle any existing mixed Investor + Venue/Event Foxer accounts so rule 2's DB `CHECK` constraint can be enforced.
  2. Decide required fields for Investor applications and resolve open product questions (revoking an accepted revenue share; Coordinator application restricted to existing Providers).
  3. Coordinate owner-consent (`GET /v1/investments/incoming`, `PATCH /:id/accept|decline`) and funding-request screens inside the Partners app ([partners-app-epic.md](../../../fox-passport-republic-partners-app/tasks/rmValdez/partners-app-epic.md)).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: clean on `staging` (contains `api#564` at `f0ccee9b`).
- **PR mode:** `auto` (visibility: `ready`, from project README)
- **Issues:** `fox-passport-republic-api#537` (https://github.com/FORHU/fox-passport-republic-api/issues/537), board status `Dev - Done`, open for follow-ups.
- **Blockers and open questions:** Existing revenue shares pause until owners accept, and owners have no UI screen yet (tracked in Partners app epic).
- **Last verified:** 2026-12-08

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
