---
title: Owner fields in public listing responses (api#498)
status: done
completed_at: 2026-11-25
updated: 2026-11-25
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Owner fields in public listing responses (api#498)

## Status and resume point

- **State:** done (checks and CI pass; on the staging site)
- **Done so far:**
  - api#499 merged, delivered by api#497; the staging site returns no owner email on 9 public endpoints (rmValdez, 2026-11-25).
- **Next steps:**
  1. None.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `fix/public-owner-fields` (merged, kept).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#498`, closed, board status `Merged at staging`.
- **Blockers and open questions:** none.
- **Last verified:** 2026-11-25

## Objective

Public listings carry no contact details.

## Affected repositories

- `fox-passport-republic-api`

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/rmValdez/2026-11-25-public-owner-fields/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/rmValdez/2026-11-25-public-owner-fields/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/rmValdez/2026-11-25-public-owner-fields/diagrams.md)

## Acceptance criteria

- No email on any public listing; decision emails still sent; tests per endpoint.

## QA outcomes

`pnpm test`: 237 files, 3246 passed; the other four checks passed.
