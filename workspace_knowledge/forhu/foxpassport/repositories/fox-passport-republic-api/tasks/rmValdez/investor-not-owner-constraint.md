---
title: Investor can't be a Venue or Event Foxer, in the database (api#628)
status: archived     # active until State is done, then archived
updated: 2026-12-09
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Investor can't be a Venue or Event Foxer, in the database (api#628)

## Status and resume point

- **State:** done (api#629 merged into `staging` 2026-12-09; api#628 closed, board Dev - Done; reaches dev with the next release)
- **Done so far:**
  - Audit: 3 Investors on local and dev; only `admin@example.com` and `partner@example.com` mixed (rmValdez, 2026-12-09).
  - Seeders, migration `20261209120000_investor_not_owner`, rule 2 exemption removed, rules comment and ADR 0013 updated, tests added (rmValdez, 2026-12-09).
  - Migration applied to the local and local test databases; both seed accounts settled; `migrate diff` empty (rmValdez, 2026-12-09).
  - Checks: validate and validate:rbac passed; lint 0 errors (6 warnings); `pnpm test` 298 files / 4,085 tests passed; build passed. PR api#629 opened (rmValdez, 2026-12-09).
- **Next steps:**
  1. After the next release: check the constraint and the two seed accounts on dev.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `fix/investor-not-owner-constraint`.
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#628` (https://github.com/FORHU/fox-passport-republic-api/issues/628), closed (merged to staging), board `Dev - Done`. Part of `api#537`.
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-09

## Objective

The database itself refuses an account that is an Investor and a Venue Foxer or Event Foxer (ADR 0013 rule 2), as it already does for rule 1. Step 1 of [api-flow-suggestions-followups](api-flow-suggestions-followups.md).

## Affected repositories

- `fox-passport-republic-api`: seeders, migration, role assignment, tests, ADR 0013.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/rmValdez/2026-12-09-investor-not-owner-constraint/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/rmValdez/2026-12-09-investor-not-owner-constraint/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/rmValdez/2026-12-09-investor-not-owner-constraint/diagrams.md)

## Requirements

- **In scope:** api#628 checklist: seeders, migration with settling step and CHECK, comment, tests, local verification.
- **Out of scope:** the other api#537 follow-ups (Investor application fields, revenue share revocation, Coordinator restriction, Partners app screens).
