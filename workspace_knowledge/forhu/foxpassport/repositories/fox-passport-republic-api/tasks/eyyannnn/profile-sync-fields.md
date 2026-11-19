---
title: Sync Account keeps the account's verification and location (api#158)
status: done
updated: 2026-11-19
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Sync Account keeps the account's verification and location (api#158)

## Status and resume point

- **State:** done (CI on #414 passed; waiting for review and merge)
- **Done so far:**
  - Live test on local `staging`, signed in as the seeded Foxer `host@example.com`. `GET /api/v1/profile` answers 200 every time, both with the cookie and with the Bearer token the web app's proxy sends. The reported "always fails" doesn't reproduce. The response left out `isEmailVerified`, `identityVerifiedAt`, `state`, `country` and `district`, so the web app's Sync Account wiped them from its stored user. (eyyannnn, 2026-11-19)
  - Fix on `fix/profile-sync-fields`: `ProfileRepo.findProfileById` returns those five fields, preferring the profile's location over the legacy columns. `authenticate` adds `code: "REAUTH_REQUIRED"` to its 401s. Added the new test file `tests/profile.sync.spec.ts`. Checked live: the fields come back, and a request without a session gets `REAUTH_REQUIRED`. (eyyannnn, 2026-11-19)
  - Full suite passed: 202 files, 2746 tests. Reviewed the diff. Committed 94f4cbf, pushed, and opened [PR #414](https://github.com/FORHU/fox-passport-republic-api/pull/414) to `staging`. Moved the issue and the PR to `Dev - Done`. (eyyannnn, 2026-11-19)
- **Next steps:**
  1. CI on #414 passed (Lint, Build & Test; Vercel). The web-app message fix is already covered by app#133 (As3l, closed 6 Nov without the fix). app#356 was opened as a duplicate, then closed as not planned and removed from the board (eyyannnn has no delete permission). Leaving app#133 to its owner.
  2. Get a reviewer to merge #414.
  3. Web-app message fix: As3l's app#133, not this task.
  4. Ask EddaCelis why the card went from To QA back to In progress.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace` (pull request: [#166](https://github.com/FORHU/forhu_development_library/pull/166), merged into `staging` 2026-11-19). `fox-passport-republic-api`: `fix/profile-sync-fields` (pushed, clean), PR #414.
- **PR mode:** `auto` (inherited)
- **Issues:** `fox-passport-republic-api#158` (https://github.com/FORHU/fox-passport-republic-api/issues/158), board status `Dev - Done` (PR #414 linked). Parent BUG-16 (#157) is closed.
- **Blockers and open questions:** none. The web-app half is a separate issue, not yet created.
- **Last verified:** 2026-11-19

## Objective

Sync Account refreshes the account without losing data. When it fails, the client can tell "sign in again" apart from any other failure.

## Affected repositories

- `fox-passport-republic-api`: `GET /profile` response, and the `authenticate` 401 body.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-11-19-profile-sync-fields/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-11-19-profile-sync-fields/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-11-19-profile-sync-fields/diagrams.md)

## Requirements

- **In scope:** return every field `findProfileById` reads, and add a reauth code on the 401.
- **Out of scope:** the web app's sync message, which goes in a separate issue in `fox-passport-republic-app`.

## Acceptance criteria

- `GET /profile` includes `isEmailVerified`, `identityVerifiedAt`, `state`, `country` and `district`.
- A missing or invalid session answers 401 with `code: "REAUTH_REQUIRED"`. The existing `message` is unchanged.

## Testing requirements

`tsc`, eslint, prettier, the architecture and RBAC validators, `tests/profile.sync.spec.ts`, and the full vitest suite (run from PowerShell on a `C:\` path).

## Dependencies and open questions

As3l's earlier investigation: [sync-account-error](../../../fox-passport-republic-app/tasks/As3l/sync-account-error.md).

## Implementation notes

The web app's `setUser` replaces `fox_user` with the `/profile` response, so any field missing from the response is lost on sync.

## QA outcomes

- `tests/profile.sync.spec.ts`: passed, 5 of 5. The related profile and RBAC specs also pass, 48 tests in total.
- `tsc --noEmit`: passed. eslint on the changed files: passed. prettier: passed. Architecture validator: passed. RBAC validator: passed.
- Live check on the local API: passed.
- Full suite: passed, 202 files and 2746 tests.
- CI on #414: passed.

## Known limitations

The web app still shows "log out and back in" for every failure until its own issue is fixed.

## Permanent documentation updated

None yet.
