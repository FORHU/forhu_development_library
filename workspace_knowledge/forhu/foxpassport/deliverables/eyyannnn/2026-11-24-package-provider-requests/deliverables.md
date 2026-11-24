---
title: Every Provider added to a package gets a request (execution plan)
status: active
updated: 2026-11-24
created_by: eyyannnn
updated_by: []
---

# Execution plan

## Steps

- [ ] API: shared partner helper; attach sets `matched` with `pending` or `accepted`; asset/service attach idempotent.
- [ ] API: `PATCH` a line's optional flag for assets, services, venues; cache clearing; tests.
- [ ] API checks: validate, rbac, lint, build, tests.
- [ ] Mobile: studio save uses `PATCH` for changed lines, no remove and re-add; reload answers after save; tests.
- [ ] Mobile checks: analyze, full `flutter test`.
- [ ] Code review, PRs to `staging` (stacked on the decline-reasons branches).

## Acceptance criteria

- [ ] Adding gear or a service sends its owner a request (Waiting); own listings and partners show Accepted.
- [ ] A venue added (own or affiliated) shows Accepted.
- [ ] Changing the optional flag keeps the line and its answer.
- [ ] Provider incoming lists and the Event Foxer's package show these lines.
