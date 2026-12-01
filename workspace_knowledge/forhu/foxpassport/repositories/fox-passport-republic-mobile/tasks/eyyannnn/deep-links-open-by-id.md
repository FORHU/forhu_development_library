---
title: Deep links: open a venue, event or booking by id (mobile#110)
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Deep links: open a venue, event or booking by id (mobile#110)

## Status and resume point

- **Closed 2026-11-27 (eyyannnn):** status set to `done`. Every pull request below is merged into `staging` (checked on GitHub 2026-11-27). Phone checks and live-API checks are left to QA. Any follow-up ideas listed below are not part of this task.

- **State:** in review. Id routes built 2026-11-18 as PR #459 (`Closes #110`): `/venue/<id>`, `/event/<id>`, `/foxer/<id>` load the row by id (`CatalogRepository.byId`, `OpenByIdPage`). `flutter analyze` clean, full suite passes (1710), 8 new tests, not tried on a phone. (eyyannnn, 2026-11-18)
- **Done so far:** found that `/venue`, `/event` and `/foxer` need the item passed in memory, so a bare link falls back to Search; an event page only needs an id to load, so id routes (`/venue/<id>`, `/event/<id>`, `/foxer/<id>`) are a small, safe first step. The API sends `/event/<id>` for one notification, and it is unclear whether that is a template id or a booked event's id. (eyyannnn, 2026-11-17)
- **Next steps:** (1) confirm what the API's `/event/<id>` link carries (template id or booked event id), then map it in `notification_route.dart`; (2) find who can set up the web domain's `assetlinks.json` and Apple association file plus the app's link settings (outside this repo); (3) booking and match pages by id, if wanted; (4) after merge to `staging`, move #110 to To QA.
- **Working branches:** mobile: `feat/open-by-id-routes` (PR #459). The empty `feat/open-by-id` branch is unused. Library: `docs/eyyannnn-foxpassport-workspace`.
- **PR mode:** `auto`.
- **Issues:** `fox-passport-republic-mobile#110`, board `Dev - Done` (PR linked).
- **Blockers and open questions:** what the API's `/event/<id>` link carries; app-link setup outside this repo.
- **Last verified:** 2026-11-18.
