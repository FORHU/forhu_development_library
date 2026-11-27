---
title: Cache the last Home view for offline (mobile#108)
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Cache the last Home view for offline (mobile#108)

## Status and resume point

- **Closed 2026-11-27 (eyyannnn):** status set to `done`. Every pull request below is merged into `staging` (checked on GitHub 2026-11-27). Phone checks and live-API checks are left to QA. Any follow-up ideas listed below are not part of this task.

- **State:** in review. Built 2026-11-18 as PR #458 (`Closes #108`): `ResponseCache` for plain catalog browses, categories and packages; Home note with the saved time; 3-day expiry; wiped on sign-out. `flutter analyze` clean, full suite passes (1714), 12 new tests. Phone check in airplane mode not done. (eyyannnn, 2026-11-18)
- **Done so far:** read Home's data sources (categories, events row and the anywhere row, venues, Foxers, gear and services rows, packages; notifications count and onboarding steps) and the tickets cache (`TicketsCache`: JSON in StorageService, read when the server cannot be reached, offline note). Tickets already work offline; the rest of Home does not. (eyyannnn, 2026-11-17)
- **Plan:** a `CatalogCache` keyed by query (kind, city, limit), saved after a successful short Home read and read when unreachable; categories and packages likewise; not notifications or onboarding. A saved-at note on Home when any row came from the copy; entries older than a few days dropped; sign-out clears it. One PR, about six files plus tests. Unknown to confirm: whether `CatalogItem` already converts to and from JSON.
- **Next steps:** phone check offline; after merge to `staging`, move #108 to To QA.
- **Working branches:** mobile: `feat/home-offline-cache` (PR #458). Library: `docs/eyyannnn-foxpassport-workspace`.
- **PR mode:** `auto`.
- **Issues:** `fox-passport-republic-mobile#108`, board `Dev - Done` (PR linked).
- **Blockers and open questions:** none.
- **Last verified:** 2026-11-18.
