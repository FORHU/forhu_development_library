---
title: Back button disappears when opening a service offer from Home
status: done
updated: 2026-11-17
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Back button disappears when opening a service offer from Home

## Status and resume point

- **State:** done (merged to `staging`). PR mobile#442 merged 2026-11-17.
- **Done so far:** the four Home "See all" links (venues, Foxers, gear, services) now use `context.push`, so Search keeps its back button. One file, `lib/features/home/presentation/pages/home_page.dart`. Format, analyze and the home tests passed. (eyyannnn, 2026-11-17)
- **Next steps:** QA on a phone: Home, See all on each row, back returns to Home; Search from the search bar still has its back button. Not reproduced or checked on a device yet.
- **Working branches:** `fox-passport-republic-mobile`: `fix/home-service-offer-back-button` (merged). Library: `docs/eyyannnn-foxpassport-workspace`.
- **PR mode:** `auto`.
- **Issues:** `fox-passport-republic-mobile#385`, board `To QA`.
- **Blockers and open questions:** none; waiting on QA.
- **Last verified:** 2026-11-17.

## Objective

Keep Search's back button visible, and working, when Search is reached from Home, so navigation is the same from every entry point. Acceptance criteria are in mobile#385.

## Affected repositories

- `fox-passport-republic-mobile`: Home "See all" navigation.

## Deliverables & Architecture Reference

Pending: the package is not scaffolded yet (`/deliverables`), planned at `deliverables/eyyannnn/2026-11-17-home-service-offer-back-button/`.

## Requirements

- **In scope:** the four Home "See all" links.
- **Out of scope:** other `go` calls, the Search page itself.
