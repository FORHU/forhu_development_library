---
title: Experiences at a Venue or a Place (epic api#517)
status: active     # active until State is done, then archived
updated: 2026-11-27
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Experiences at a Venue or a Place (epic api#517)

## Status and resume point

- **State:** in progress (phases 0–2 merged to `staging`; phase 3 ready for implementation, paused while the Android release has priority; branch only, no code yet)
- **Done so far:**
  - Product decisions recorded and architecture approved (rmValdez, 2026-11-26): [requirements](../../requirements/places-match-requests-stamps.md), [architecture](../../deliverables/rmValdez/2026-11-26-places-and-match-requests/architecture.md).
  - Phase 0: `CONTEXT.md` (api#513, corrected by api#516); venue deletion protection (api#509 merged; api#515 makes the stamp venue optional again); both migrations applied to the local and shared staging databases; epic api#517 and 14 issues created (rmValdez, 2026-11-26).
- **Next steps:**
  1. Phase 3, ready to implement once the Android release is out: api#522 stamps, api#523 milestones, api#524 seed marker. Requirements approved in [places-match-requests-stamps.md](../../requirements/places-match-requests-stamps.md) (2026-11-26); api#522 carries the acceptance criteria. Paused 2026-11-27 for priority, not for open questions (phases 1–2 merged 2026-11-26: api#528, #530, #531; #518–#521 closed).
  2. Phases 4–7 ([plan](../../deliverables/rmValdez/2026-11-26-places-and-match-requests/deliverables.md)).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `feat/place-stamps` from `staging` `eb22d0b` for api#522 (no commits; also on origin at the same commit). The API clone is now on `docs/partners-role-model` (PR #534); switch back to `feat/place-stamps` to continue.
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** epic `fox-passport-republic-api#517` (https://github.com/FORHU/fox-passport-republic-api/issues/517) and children api#518–#521 closed (merged to staging, `Merged at staging`); api#522 `In progress`; api#523–#527, app#444–#445, mobile#533–#534 `To-Do`.
- **Blockers and open questions:** none.
- **Last verified:** 2026-11-27

## Objective

Every experience happens at a Venue or a Place; stamps are experience-based; match requests need acceptance before payment; Event Coordinator is a Provider specialty; seeded activity never earns rewards.

## Affected repositories

- `fox-passport-republic-api`, `fox-passport-republic-app`, `fox-passport-republic-mobile`

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/rmValdez/2026-11-26-places-and-match-requests/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/rmValdez/2026-11-26-places-and-match-requests/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/rmValdez/2026-11-26-places-and-match-requests/diagrams.md)
