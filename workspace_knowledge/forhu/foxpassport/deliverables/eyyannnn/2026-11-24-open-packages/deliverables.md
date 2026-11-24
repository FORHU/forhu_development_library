---
title: Open packages and applications (execution plan)
status: active
updated: 2026-11-24
created_by: eyyannnn
updated_by: []
---

# Execution plan

## Steps

- [ ] API: `PackageApplication` model and migration.
- [ ] API: spot keys and the taken-spot rule (shared helper).
- [ ] API: list and read open packages (role-gated).
- [ ] API: apply, withdraw; owner lists, accepts (attach as accepted line, close the others) and declines with a reason; notifications.
- [ ] API tests and checks (validate, rbac, lint, build, full suite).
- [ ] Mobile: Open packages list, package spots, apply sheet, application state.
- [ ] Mobile: Applications in the event studio, accept and decline.
- [ ] Mobile tests and checks (analyze, full `flutter test`).
- [ ] Code review, PRs (stacked on api#466 and mobile#504).

## Acceptance criteria

- [ ] Open packages are listed only to Event, Venue and Provider users, never to citizens or public browse.
- [ ] A taken spot can't be applied for (one venue; one per category for gear and services); a declined or removed line frees it.
- [ ] One waiting application per listing and package.
- [ ] Accepting adds the line as accepted and closes the other waiting applications for that spot; declining needs a reason.
- [ ] Applicants see where their application stands.
