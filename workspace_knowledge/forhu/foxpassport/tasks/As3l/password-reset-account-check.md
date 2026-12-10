---
title: Password reset checks the account first; toast and screen messages match
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Password reset checks the account first; toast and screen messages match

## Status and resume point

- **State:** done (merged into `staging`: `api#274` (2026-11-09), `app#259` (2026-11-09); archived by rmValdez, 2026-12-10)
- **Done so far:**
  - Plan approved, issue created and put on the board, branches created from `origin/staging` (As3l, 2026-11-09)
  - API: account check in `hooks.before` (404 `NO_ACCOUNT_MESSAGE`), spec, and doc row. PR #274 opened (As3l, 2026-11-09)
  - App: matching toast and screen messages, inline error on both forgot forms, and a new ResetView on the mobile-web page, plus a test. PR #259 opened (As3l, 2026-11-09)
  - `/code-reviewer` found no blockers (As3l, 2026-11-09)
- **Next steps:**
  1. Run the manual browser check against the local API (unknown and known email, at desktop and phone widths)
  2. Mark done, then `/checkpoint` (library PR). The code PRs are merged by the owner.
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-api`: `fix/password-reset-account-check` (PR https://github.com/FORHU/fox-passport-republic-api/pull/274); `fox-passport-republic-app`: `fix/password-reset-account-check` (PR https://github.com/FORHU/fox-passport-republic-app/pull/259); both pushed and clean
- **Issues:** `fox-passport-republic-app#257` (https://github.com/FORHU/fox-passport-republic-app/issues/257), board status `In progress`
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

QA fail (Low), "Password reset messages are consistent". For an unregistered email, the toast
said "If an account exists, a reset code has been sent." while the screen said "We sent a 6-digit
code to <email>". Better Auth's `/email-otp/request-password-reset` returns 200 for unknown
emails and sends nothing, so the app can't tell the two cases apart.

## Affected repositories

- `fox-passport-republic-api`: check that the account exists before the reset code is sent; return 404 with a message when it doesn't
- `fox-passport-republic-app`: matching toast and screen messages; the mobile-web auth page gets a code screen

## Requirements

- **In scope:**
  - Unknown email: no code is sent and the form stays, with the same "not found" message in the toast and on screen
  - Known email: the code is sent and the code screen opens, with the same "We sent a 6-digit code to <email>." in the toast and on screen
  - A code-entry screen in `MobileAuthPage` (the developer chose this)
- **Out of scope:**
  - Flutter mobile. It already toasts the server's error and stays on the page.
  - A new rate limiter. `otpSendRateLimit` already covers the endpoint.

## Acceptance criteria

See issue #257.

## Testing requirements

- API: `pnpm validate`, `validate:rbac`, `lint`, `test`, `build`, plus a new spec for the 404 and 200 cases
- App: `pnpm validate`, `lint`, `type-check`, `test`, `build`
- Manual run against the local API, at desktop and phone widths

## Dependencies and open questions

Enumeration trade-off, accepted by the developer: the endpoint now reveals whether an email is
registered. It is capped by the existing per-IP limit (10/hour) and per-account limit (5/hour).

## Implementation notes

The plan is in the session plan file. Key points: the check goes in the existing Better Auth
`hooks.before` middleware, via `ctx.context.internalAdapter.findUserByEmail`, with the email
lowercased the same way the handler does it.

## QA outcomes

2026-11-09, local:
- **API:** `validate` passed; `validate:rbac` passed; `lint` is a pre-existing failure (2298 CRLF `prettier/prettier` errors in six untouched controllers committed with CRLF on staging; the changed file lints clean); `test` passed (133 files; 1756 passed, 5 skipped; new spec 7/7); `build` passed.
- **App:** `validate`, `lint`, `type-check`, `test` (107 files, 753 tests) and `build` all passed.
- **Manual browser run:** pending.
- **CI:** passed on api#274 (Lint, Build & Test; Vercel) and app#259 (Lint, Build & Test), 2026-11-09.

## Known limitations

Pending.

## Permanent documentation updated

- API `docs/BETTER-AUTH-CONSOLIDATION.md`: the forgot/reset row notes the 404 for an unknown email.
