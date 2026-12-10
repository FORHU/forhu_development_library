---
title: Deleting an unused Place removes its address and coordinates (api#641) — deliverables
status: active
updated: 2026-12-10
created_by: rmValdez
updated_by: [rmValdez]
---

# Place delete removes unused — deliverables

1. [x] Issue api#641 (sub-issue of api#517), board `In progress`; branch `fix/place-delete-removes-unused` from `origin/staging` `83015a6f`.
2. [x] Repository: `countUses` (six links) and `delete`.
3. [x] Service: delete when unused, archive when used, `P2003` falls back to archive; owner check unchanged.
4. [x] Controller and route comment: response `removed: true | false`.
5. [x] Tests (`tests/places.integration.test.ts`): unused removed (row gone); used archived for each link (template, event, match request, stamp, location change); another user's Place refused; archived unused Place removed on a second delete.
6. [x] Checks: `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`.
7. [x] `/code-reviewer`, then PR to `staging` (`Closes #641`). PR api#642 (2026-12-10).
8. [ ] After release: delete an unused and a used Place on dev and check the rows.
