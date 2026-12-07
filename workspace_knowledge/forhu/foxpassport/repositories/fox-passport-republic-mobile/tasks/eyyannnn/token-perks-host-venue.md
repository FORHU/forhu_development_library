---
title: Token perks, host and venue screens (mobile#462)
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Token perks, host and venue screens (mobile#462)

## Status and resume point

- **Closed 2026-11-27 (eyyannnn):** status set to `done`. Every pull request below is merged into `staging` (checked on GitHub 2026-11-27). Phone checks and live-API checks are left to QA. Any follow-up ideas listed below are not part of this task.

- **State:** in review. PR mobile#464 to `staging` (`Closes #462`), stacked on mobile#461. (eyyannnn, 2026-11-18)
- **Done so far:** Your perks (offers, bought and left, Take down with confirmation), Add a perk (live Token price; sends `templateId` for a package, `venueId` for a venue), Perk scan (camera via the ticket scanner passed in by the route, or a typed code; valid with Mark as used, already used with when and where, expired, and the server's reason when refused), Perks for this event on a confirmed upcoming ticket. Entry points: the Check-in screen and the Event space More page. 24 tests. (eyyannnn, 2026-11-18)
- **Why not the Venue More page:** two extra rows broke its fits-on-one-screen test, so the Venue space reaches them through Check-in. (eyyannnn, 2026-11-18)
- **Checks:** `flutter analyze` clean; the spaces, tickets, routes, theme, shared and perks folders pass (857 tests); the full suite was not rerun after the Venue More fix. Not tried on a phone.
- **Next steps:** (1) merge after mobile#461; (2) phone check of scanning at a venue; (3) move #462 to To QA after merge.
- **Working branches:** mobile: `feat/token-perks-host-venue` (PR #464). Library: `docs/eyyannnn-foxpassport-workspace`.
- **PR mode:** `auto`.
- **Issues:** `fox-passport-republic-mobile#462`, board `Dev - Done` (PR linked).
- **Blockers and open questions:** needs api#394 deployed.
- **Last verified:** 2026-11-18.

## Objective

Hosts and Mayors offer perks and staff check and use them at the door, from the Token Perks Design (boards 10 to 14).

## Affected repositories

- `fox-passport-republic-mobile`; the API side is `api#392`.
