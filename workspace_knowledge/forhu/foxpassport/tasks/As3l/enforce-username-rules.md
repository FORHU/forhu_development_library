---
title: Enforce username format and length (BUG-11)
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Enforce username format and length (BUG-11)

## Status and resume point

- **State:** done (PRs `fox-passport-republic-api#217` and `fox-passport-republic-app#205` merged into `staging` 2026-10-30; `api#148` closed & QA Verified; archived by rmValdez, 2026-12-10)
- **Done so far:**
  - Found the gaps: `PUT /profile` already enforced the rule, but admin `POST/PUT /users`
    only checked `min(3)` and Better Auth sign-up had no check, so a direct API call could
    save any string. In the web app, `maxLength={30}` on the username input silently cut a
    100-character paste to a valid name that then saved, and errors only showed on blur or
    submit. (As3l, 2026-10-30)
  - API: one shared rule in `src/utils/username.ts` (3–30 characters, `a-z 0-9 . _`, trimmed
    and lowercased) used by `PUT /profile`, admin users create/update, and a Better Auth
    `databaseHooks.user.create/update.before` hook that returns 400. Tests in
    `tests/username.rules.spec.ts`. PR
    [#217](https://github.com/FORHU/fox-passport-republic-api/pull/217) merged into
    `staging`; CI passed. (As3l, 2026-10-30)
  - Web: removed the username `maxLength`, validate on every keystroke, hint states 3–30
    characters; emoji and 100-character cases added to `schema.test.ts`. PR
    [#205](https://github.com/FORHU/fox-passport-republic-app/pull/205) merged into
    `staging`; CI passed. (As3l, 2026-10-30)
  - Applied two pending migrations (`add_user_bio`, `add_user_social_links`) to the local
    dev database; until then every `User` query failed and sign-in returned 500.
    (As3l, 2026-10-30)
  - Mobile was tried and dropped: the validator change was reverted because mobile isn't
    this developer's; branch `fix/enforce-username-rules-mobile` was left empty. (As3l, 2026-10-30)
- **Next steps:**
  1. Try the sign-up hook against a live sign-up request (it was only unit-tested), and the
     web Account Settings inputs (space, emoji, `ab`, 100 characters) in a browser.
  2. Parent issue `fox-passport-republic-api#148` (BUG-11) stays open until QA; its web
     sub-issue is `ilovelawyer-app#831`, in another repository.
  3. Tell the mobile owners that their signup form still pre-checks only 3 characters; the
     API now rejects the rest with a 400.
- **Working branches:** library: `docs/foxpassport-workspace` (pull request:
  https://github.com/FORHU/forhu_development_library/pull/59); `fox-passport-republic-api`:
  `fix/enforce-username-rules-api`, pushed, clean; `fox-passport-republic-app`:
  `fix/enforce-username-rules-web`, pushed, clean (the checkout is on `fix/role-based-navigation`)
- **Issues:** `fox-passport-republic-api#149`
  (https://github.com/FORHU/fox-passport-republic-api/issues/149), closed (merged to staging),
  board status `Dev - Done`. Parent `fox-passport-republic-api#148` is open, `To-Do`.
- **Blockers and open questions:** existing rows with invalid usernames are left as they
  are (the rule applies on write only); a cleanup would be a separate task.
- **Last verified:** 2026-12-10

## Objective

Usernames follow one documented format, enforced by the backend independently of the
frontend, with understandable feedback in Account Settings.

## Affected repositories

- `fox-passport-republic-api`: shared rule and enforcement on every write path
- `fox-passport-republic-app`: Account Settings feedback

## Requirements

- **In scope:** 3–30 characters; letters, numbers, `.` and `_`; stored lowercase; same
  message in both repositories.
- **Out of scope:** the mobile app; cleaning existing rows.

## Acceptance criteria

- Spaces, emoji, unsupported symbols, 2 characters and 100 characters are rejected by
  `PUT /profile`, admin user routes and sign-up.
- Account Settings shows the error while typing and blocks Save.

## Testing requirements

API `tests/username.rules.spec.ts` and `tests/profile.update.spec.ts`; web
`src/shared/lib/__tests__/schema.test.ts`. All passed.

## Dependencies and open questions

None beyond the checks under Next steps.
