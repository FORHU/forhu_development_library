---
title: Deliverables - Names instead of emails in Republic notifications (api#473)
status: active
updated: 2026-11-25
created_by: rmValdez
updated_by: []
---

# Deliverables: Names instead of emails in Republic notifications (api#473)

Branch `fix/notification-actor-name` in `fox-passport-republic-api`.

## Phase 1: API
- [x] Four messages in `feed.service.ts`.
- [x] 4 cases in `feed-notifications.integration.test.ts` (fail on the old code).

## Phase 2: Checks and PR
- [x] `validate`, `validate:rbac`, `lint`, `test`, `build`.
- [x] PR api#475.
- [x] CI passing, merged.
