---
title: Turning a public event private, and the people who joined (mobile#570)
status: done
updated: 2026-12-03
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Turning a public event private, and the people who joined (mobile#570)

## Status and resume point

- **State:** done (merged into `staging` in mobile#575, 2026-12-03)
- **Done so far:**
  - Stacked on mobile#573's branch by the developer's choice, before mobile#573 and api#581 merged (eyyannnn, 2026-12-02)
  - Built: guest and visibility data, host section (public card, make private, answers), still-going card for people who joined, house rules, notification opens the event (eyyannnn, 2026-12-02)
  - Analyze (0 issues), format and isolation clean; new tests 9; full suite 2208 passed (eyyannnn, 2026-12-02)
  - PR [mobile#575](https://github.com/FORHU/fox-passport-republic-mobile/pull/575) → `staging`, `Closes #570`, stacked on mobile#573; CI passed (eyyannnn, 2026-12-02)
- **Next steps:**
  1. Review; merge after mobile#573 and api#581.
  2. Then E (mobile#571) on api#582.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-mobile`: `feat/public-event-people` (worktree `active_workspace/fox-passport-republic-mobile-people`, from `origin/feat/public-events-join`, `b2c199e`, pushed)
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-mobile#570` (https://github.com/FORHU/fox-passport-republic-mobile/issues/570), board status `Merged at staging`, closed (merged to staging)
- **Blockers and open questions:** merge order mobile#573 then this; API api#581. The design's "Left" count isn't possible (the API removes people who leave). Not tried on a phone.
- **Last verified:** 2026-12-02

## Objective

The host can make a public event private and see how the people who joined answered; each person who joined is asked whether they still go.

## Affected repositories

- `fox-passport-republic-mobile`: shared guests, visibility, public events, notifications.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-12-02-public-event-people/architecture.md)
- **Deliverables:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-12-02-public-event-people/deliverables.md)
- **Diagrams:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-12-02-public-event-people/diagrams.md)
