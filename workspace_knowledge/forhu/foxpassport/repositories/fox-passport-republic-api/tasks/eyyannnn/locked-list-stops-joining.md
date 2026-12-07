---
title: A closed guest list takes no new public joins (api#594)
status: done
updated: 2026-12-03
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# A closed guest list takes no new public joins (api#594)

## Status and resume point

- **State:** done (merged into `staging` in api#595, 2026-12-03)
- **Done so far:**
  - Found in a loophole review: closing (locking) the guest list didn't stop strangers joining the public event, so the door's list kept changing (eyyannnn, 2026-12-03)
  - Issue api#594 created and on board 29, with the developer's approval of the draft (eyyannnn, 2026-12-03)
  - Built: `isGuestListLocked` read with the listing; `listedWhere` and `isListed` leave closed lists out; `assertOpen` refuses a join with 409 `GUEST_LIST_CLOSED` (eyyannnn, 2026-12-03)
  - tsc, eslint, validate, validate:rbac clean; 2 new tests in `tests/public-events.http.spec.ts` (the test reset now reopens the list); 24 public event and booking test files passed (248) (eyyannnn, 2026-12-03)
  - PR [api#595](https://github.com/FORHU/fox-passport-republic-api/pull/595) → `staging`, `Closes #594`; board card Dev - Done (eyyannnn, 2026-12-03)
- **Next steps:**
  1. CI on api#595; review and merge (manual). api#593 changes other parts of the same files.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-api`: `fix/locked-list-stops-joining` from `origin/staging` (worktree `active_workspace/fox-passport-republic-api-public-events`, which held api#591's and api#593's branches before; all pushed)
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-api#594` (https://github.com/FORHU/fox-passport-republic-api/issues/594), board status `Merged at staging`, closed (merged to staging)
- **Blockers and open questions:** the apps may still show a closed event to someone who had it open; joining then shows the message. Not tried in the apps.
- **Last verified:** 2026-12-03

## Objective

Once the citizen closes their guest list, nobody new gets on it through the public event.

## Acceptance criteria

- An event with a closed guest list isn't listed, and someone who hasn't joined can't open it.
- Joining is refused with "The host closed this event's guest list."
- Someone who joined before can still open it and leave.
- Reopening the list makes it joinable again.
