---
title: Find and join free public events (mobile#568)
status: done
updated: 2026-12-03
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Find and join free public events (mobile#568)

## Status and resume point

- **State:** done (merged into `staging` in mobile#573, 2026-12-03)
- **Done so far:**
  - Plan for the 22 unbuilt design screens agreed: A mobile#568 (this), B api#577, C mobile#570, D api#578, E mobile#571 (eyyannnn, 2026-12-02)
  - Built: shared model, repository, providers and widgets; list and event pages (open, joined with ticket QR, full, gone); Home row; routes and copy (eyyannnn, 2026-12-02)
  - Format, analyze (0 issues), isolation passed; new tests 16; full suite 2199 passed (eyyannnn, 2026-12-02)
  - PR [mobile#573](https://github.com/FORHU/fox-passport-republic-mobile/pull/573) → `staging`, `Closes #568`; CI passed (eyyannnn, 2026-12-02)
- **Next steps:**
  1. Review; merge after api#567; try on a phone.
  2. Then B (api#577).
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-mobile`: `feat/public-events-join` (worktree `active_workspace/fox-passport-republic-mobile-public-events`, `4e69e62`, pushed)
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-mobile#568` (https://github.com/FORHU/fox-passport-republic-mobile/issues/568), board status `Merged at staging`, closed (merged to staging)
- **Blockers and open questions:** needs api#567 merged and `PUBLIC_EVENTS=true` on both the API and the app. Search, filters, photo, share, house rules and report are left out (no API data). Not tried on a phone.
- **Last verified:** 2026-12-02

## Objective

Citizens find free public events, open one, join it with a tap and get their ticket, and can give the spot back.

## Affected repositories

- `fox-passport-republic-mobile`: shared public events, a `public_events` feature, Home, routes, copy.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-12-02-public-events-join/architecture.md)
- **Deliverables:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-12-02-public-events-join/deliverables.md)
- **Diagrams:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-12-02-public-events-join/diagrams.md)
