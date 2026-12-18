---
title: FoxPassport Navigation Principles
status: active
updated: 2026-12-18
created_by: rmValdez
updated_by: [rmValdez]
---

# Navigation Principles

> **Phase:** Day 3 — Phase 3 (`Planned`)

User-centered navigation standards across Web (header, sidebar, breadcrumbs, tabs) and Mobile (bottom bar, Space Switcher, sheets), ensuring predictable spatial orientation and low tap depth.

## Web principles (proposal)

This design proposal keeps the current Web routes, page structure, and navigation. These are source-review hypotheses, not runtime-verified findings. Mobile remains outside the visual redesign scope.

1. **Preserve route familiarity.** Keep existing destinations and hierarchy; improve clarity through labels, grouping, active states, and page-level orientation.
2. **Make the current location legible.** Distinguish the active destination and provide clear page context on deep links.
3. **Keep role-specific destinations understandable.** Citizen discovery and Foxer/provider work areas should remain distinct; explain role context when it changes available destinations.
4. **Use consistent interaction states.** Links, buttons, selected filters, tabs, and disabled actions need distinguishable hover, focus, selected, and unavailable states.
5. **Adapt to narrow screens without changing the information architecture.** Verify keyboard focus and touch-target usability alongside responsive layout.

## Validation needed

- Confirm the live Web header and account menu across anonymous, Citizen, and Foxer roles.
- Verify active navigation on nested routes at desktop and narrow viewport sizes.
- Reproduce the reported Foxers navigation highlight inconsistency before proposing a code fix.
- Truffle-derived patterns remain pending until the specific reference URLs/screens are confirmed.
