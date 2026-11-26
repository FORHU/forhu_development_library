---
title: Experiences at a Venue or a Place (epic api#517)
status: active     # active until State is done, then archived
updated: 2026-11-26
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Experiences at a Venue or a Place (epic api#517)

## Status and resume point

- **State:** in progress (phase 0 done except checkpoint; phase 1 next)
- **Done so far:**
  - Product decisions recorded and architecture approved (rmValdez, 2026-11-26): [requirements](../../requirements/places-match-requests-stamps.md), [architecture](../../deliverables/rmValdez/2026-11-26-places-and-match-requests/architecture.md).
  - Phase 0: `CONTEXT.md` (api#513, corrected by api#516); venue deletion protection (api#509 merged; api#515 makes the stamp venue optional again); both migrations applied to the local and shared staging databases; epic api#517 and 14 issues created (rmValdez, 2026-11-26).
- **Next steps:**
  1. Merge api#515 and api#516 (repository owner).
  2. Phase 1: api#518 (Place model) and api#519 (address privacy), with the seed marker part of api#524.
  3. Phases 2–7 in order ([plan](../../deliverables/rmValdez/2026-11-26-places-and-match-requests/deliverables.md)).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `fix/stamp-venue-optional` (PR #515), `docs/context-final-decisions` (PR #516).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** epic `fox-passport-republic-api#517` (https://github.com/FORHU/fox-passport-republic-api/issues/517) and children api#518–#527, app#444–#445, mobile#533–#534, all `To-Do`.
- **Blockers and open questions:** none.
- **Last verified:** 2026-11-26

## Objective

Every experience happens at a Venue or a Place; stamps are experience-based; match requests need acceptance before payment; Event Coordinator is a Provider specialty; seeded activity never earns rewards.

## Affected repositories

- `fox-passport-republic-api`, `fox-passport-republic-app`, `fox-passport-republic-mobile`

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/rmValdez/2026-11-26-places-and-match-requests/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/rmValdez/2026-11-26-places-and-match-requests/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/rmValdez/2026-11-26-places-and-match-requests/diagrams.md)
