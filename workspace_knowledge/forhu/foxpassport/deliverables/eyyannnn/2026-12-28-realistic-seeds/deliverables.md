---
title: Realistic seed data, deliverables
status: in progress
created_by: eyyannnn
updated_by: []
---

# Deliverables

1. [x] Owner asked for seeds that look like real data (2026-12-28); issue [api#892](https://github.com/FORHU/fox-passport-republic-api/issues/892).
2. [x] Realistic bulk venues and events, spread dates (`realistic-data.ts`, 8 unit tests).
3. [x] Public events without "(Public Test)", at evening hours; two feed posts in plain words.
4. [x] `pnpm seed:demo` for one citizen account (3 integration tests, including a second run).
5. [ ] Full API suite, then PR to `staging` (Closes #892).
6. [ ] With the owner's OK: reseed the dev database and remove the "Local test:" rows, so the demo shows it.
