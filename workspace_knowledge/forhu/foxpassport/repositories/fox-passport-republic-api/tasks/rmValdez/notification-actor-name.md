---
title: Names instead of emails in Republic notifications (api#473)
status: done
completed_at: 2026-11-25
updated: 2026-11-25
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Names instead of emails in Republic notifications (api#473)

## Status and resume point

- **State:** done (checks and CI pass; merged to `staging`)
- **Done so far:**
  - Implemented and checked; `e4d63dd`, [PR #475](https://github.com/FORHU/fox-passport-republic-api/pull/475) (rmValdez, 2026-11-25).
  - CI passed; merged into `staging` 03:08 UTC; #473 closed (rmValdez, 2026-11-25).
- **Next steps:**
  1. Check by hand on dev after `staging` is delivered to `main` (not run): repost, like a comment and tag someone; read the notification.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `fix/notification-actor-name` from `staging` `2e5107a` (merged, kept).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#473` (https://github.com/FORHU/fox-passport-republic-api/issues/473), closed, board status `Merged at staging`.
- **Blockers and open questions:** none. There is no `.env.test.local` on this machine and `.env` points at the shared dev server, so pass `DATABASE_URL` for the local test database when running tests.
- **Last verified:** 2026-11-25

## Objective

Some notifications showed the other person's email address. They now show the person's name.

## Affected repositories

- `fox-passport-republic-api`

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/rmValdez/2026-11-25-notification-actor-name/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/rmValdez/2026-11-25-notification-actor-name/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/rmValdez/2026-11-25-notification-actor-name/diagrams.md)

## Acceptance criteria

- Repost, comment-like and photo-tag notifications show the name, then the username, then "Someone".
- No Republic notification contains an email address.

## QA outcomes

Run 2026-11-25:

- `validate`, `validate:rbac`, `build`: passed. `lint`: 0 errors.
- `test`: 227 files, 3149 passed, against the local `foxpassportrepublic_test` (3 pending migrations applied to it).
- Manual check: not run.

## Known limitations

- Notifications already saved keep their email text.
