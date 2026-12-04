---
title: Organizer migration (api#614) Deliverables
status: active      # active | completed | deprecated
updated: 2026-12-04
created_by: rmValdez
updated_by: []
---

# Organizer migration (api#614) Deliverables

## Steps

1. Approval stops granting `organizer`; the application's event kinds keep the `organizer` tag. Test.
2. `whyCannotApply` refuses a second Event Coordinator application only for an approved Coordinator. Test.
3. Migration `20261204120000_organizer_to_provider` (data only, idempotent). Integration test on the test database: holders with and without Provider, with and without the specialty, with `organizer`-tagged event kinds and an application, and a control Provider; then run it twice.
4. Checks: `validate`, `validate:rbac`, `lint`, tests, `build`; `/code-reviewer`; PR to `staging` (`Closes #614`).
5. Before release: count `organizer` holders, `organizer`-tagged specialties and Organizer applications on the shared staging database.

## Acceptance

As in [api#614](https://github.com/FORHU/fox-passport-republic-api/issues/614).
