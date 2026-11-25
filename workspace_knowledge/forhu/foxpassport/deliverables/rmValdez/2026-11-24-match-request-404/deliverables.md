# Deliverables: Match Request 404 (api#465)

Repository `fox-passport-republic-api`, branch `fix/match-request-404`.

## Phase 1: Reproduce
- [x] `tests/match.create.integration.test.ts` fails with "Event template not found" (no package) and "Event not found" (existing package).

## Phase 2: Fix
- [x] An optional `tx` on `EventRequestRepo.findById` and `EventTemplateRepo.findTemplateById`.
- [x] Pass `tx` in `spawnRequestFromTemplate` and `createTransactionsFromTemplate`.
- [x] `createMatchRequest`: pick the package by name; 404 for an unknown Foxer.

## Phase 3: Checks and PR
- [x] `validate`, `validate:rbac`, `lint`, `test`, `build`.
- [ ] PR to `staging` (`Closes #465`).
