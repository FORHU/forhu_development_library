---
title: Reel events seeder gives each package a price
status: done
updated: 2026-12-21
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Reel events seeder gives each package a price

## Status and resume point

- **State:** done (PR #830 merged into staging on 2026-12-19)
- **Done so far:** the seeded packages had no items (price 0, not bookable); each now gets a venue in its city and two services, agreed. Marked the developer's local database for seeding (#818 marker plus `SEED_DATABASE_TARGET_ID` in the gitignored `.env`), with their approval; ran the seeder; prices ₱15,120 to ₱37,800. PR https://github.com/FORHU/fox-passport-republic-api/pull/830 (eyyannnn, 2026-12-18).
- **Next steps:** check CI on #830; ask the API owner to approve; book a seeded package on the iPhone.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-api`: `fix/seed-reel-event-prices` (from `origin/staging` 49fb7c64), pushed, PR #830 (worktree in the session scratchpad)
- **PR mode:** `auto` (visibility: `ready`); the API's rule: ask the owner before merging
- **Issues:** `fox-passport-republic-api#829` (https://github.com/FORHU/fox-passport-republic-api/issues/829); closed (merged to staging) 2026-12-21; board status not set (token lacks the `project` scope)
- **Blockers and open questions:** how teammates should mark their local databases for seeds is not documented (#818 says owner-provisioned); worth asking rmValdez.
- **Last verified:** 2026-12-18

## Objective

The seeded reel packages have a price, so Choose a date can be tested.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-12-18-seed-reel-event-prices/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-12-18-seed-reel-event-prices/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-12-18-seed-reel-event-prices/diagrams.md)
