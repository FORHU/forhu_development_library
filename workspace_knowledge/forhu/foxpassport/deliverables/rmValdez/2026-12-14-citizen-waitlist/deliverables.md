---
title: Citizen waitlist — deliverables
status: active
updated: 2026-12-14
created_by: rmValdez
updated_by: [rmValdez]
---

## Phase 1

[Web #552](https://github.com/FORHU/fox-passport-republic-app/issues/552) can ship independently when per-template join, leave, membership, account isolation, duplicate submission prevention, loading, empty, success and error handling pass. Its issue description now records this approved scope and links the follow-ups. No new endpoints or booking changes. Require local tests, CI and owner review. Keep the full feature partially implemented until cross-platform verification passes.

## Approved follow-ups

All eight are sub-issues of Web #552, assigned to rmValdez on FORHU project 29. The initial status was To-Do. Dependencies describe implementation order, not approval of open policies.

| Phase | Issue | Deliverable | Depends on |
|---|---|---|---|
| All | [API #751](https://github.com/FORHU/fox-passport-republic-api/issues/751) | Ownership, duplicate prevention, retries and capacity races | Start alongside Phase 1 and apply throughout |
| 2 | [API #752](https://github.com/FORHU/fox-passport-republic-api/issues/752) | Authenticated Citizen's active memberships | #751 safeguards |
| 2 | [Web #559](https://github.com/FORHU/fox-passport-republic-app/issues/559) | Dashboard with loading, empty, success and error states | API #752 |
| 2 | [API #753](https://github.com/FORHU/fox-passport-republic-api/issues/753) | Detect openings and deduplicate notices | API #752 and approved channels, ordering and eligibility |
| 3 | [API #754](https://github.com/FORHU/fox-passport-republic-api/issues/754) | Time-limited claims with atomic capacity checks and regular checkout | API #753 and approved duration and reservation policy |
| 3 | [API #755](https://github.com/FORHU/fox-passport-republic-api/issues/755) | Expire offers and release capacity exactly once | API #754 contract. Enable reservations only when both are verified |
| 4 | [Mobile #656](https://github.com/FORHU/fox-passport-republic-mobile/issues/656) | Match verified client behavior | API #752–755 and Web #559. Coordinate with Mobile #225 |
| All | [Cross-platform QA #560](https://github.com/FORHU/fox-passport-republic-app/issues/560) | API, Web and Mobile evidence for account isolation, retries, expiry, capacity and payment integrity | Test each phase as delivered. Final verification needs all seven workstreams |

Record the platform, build, date and result for each check. No automatic payment or confirmation at any phase.
