---
title: Public events list and joining, deliverables
status: active
updated: 2026-12-02
created_by: eyyannnn
updated_by: []
---

# Public events list and joining: deliverables

1. [x] Migration: `joinedAt`, open spots may be 0; Prisma client regenerated.
2. [x] `public-event` module: list, detail, join, leave, behind `PUBLIC_EVENTS`.
3. [x] Routes mounted before `/v1/bookings`; RBAC allow-list entries.
4. [x] HTTP spec: list contents and hiding, address only after joining, each refusal, leave, setting off, last-spot race.
5. [x] validate, validate:rbac, lint, build; related specs locally; PR api#567 (`Closes #566`); full suite passed in CI.
6. [x] Merged (api#567); mobile#568 builds on it.
