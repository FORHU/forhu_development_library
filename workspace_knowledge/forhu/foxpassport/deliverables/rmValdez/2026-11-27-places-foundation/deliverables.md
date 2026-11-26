---
title: Deliverables - Place foundation (api#518, api#519)
status: active
updated: 2026-11-26
created_by: rmValdez
updated_by: []
---

# Deliverables: Place foundation (api#518, api#519)

Branch `feat/places-foundation` in `fox-passport-republic-api`, from `staging` `42ce259`.

- [x] Prisma model and hand-written migration (new table only).
- [x] Create, list mine, get, edit, archive; creator-only ownership.
- [x] Philippine address check against the PSGC list.
- [x] `canSeePlaceAddress` / `placeForViewer` with every viewer type.
- [x] RBAC allow-list entries.
- [x] Tests: 19 in `tests/places.integration.test.ts`.
- [x] PR #528 to `staging` (`Closes #518`, `Closes #519`); migration applied locally and on the shared staging database.
