---
title: Fix "Missing or null Origin" on OTP verify and password reset (native)
status: done
updated: 2026-11-11
created_by: Luwijiiiiiiii
updated_by: []
owner: Luwijiiiiiiii
---

# Fix "Missing or null Origin" on OTP verify and password reset (native)

## Status and resume point

- **State:** done
- **Done so far:**
  - Root cause found: native Dio `CookieManager` replays Better Auth's session cookie (set on sign-up/sign-in); Better Auth's origin check rejects a POST with a `Cookie` header and no `Origin`/`Referer` → 403 `MISSING_OR_NULL_ORIGIN`. Root cause posted on mobile#284 (Luwijiiiiiiii, 2026-11-11)
  - mobile#284 linked, assigned, moved to `In progress`; branch created from `origin/staging` (Luwijiiiiiiii, 2026-11-11)
  - `ApiService` no longer attaches `CookieManager` on native; regression test in `test/core/services/cookie_service_test.dart` (server sets a session cookie on sign-up, verify-email must send none). Test fails on the old code (`cookie: better-auth.session_token=abc` sent), passes with the fix (Luwijiiiiiiii, 2026-11-11)
  - Code review passed; stale cookie docs fixed (`AGENTS.md`, `README.md`, adapter stub). Device check confirmed by developer. Commit `9d10a97`, [PR #383](https://github.com/FORHU/fox-passport-republic-mobile/pull/383) to `staging`, CI `build_and_test` passed (Luwijiiiiiiii, 2026-11-11)
- **Next steps:**
  1. Review and merge of PR #383 by the repository owner; close #284 on merge.
- **Working branches:** library: `docs/Luwijiiiiiiii-foxpassport-workspace` (pull request: [#138](https://github.com/FORHU/forhu_development_library/pull/138), merged to `staging` 2026-11-11); `fox-passport-republic-mobile`: `fix/otp-missing-origin`, pushed, clean
- **PR mode:** `auto` (visibility: `ready`; default, none recorded)
- **Issues:** `fox-passport-republic-mobile#284` (https://github.com/FORHU/fox-passport-republic-mobile/issues/284), board status `Dev - Done`
- **Blockers and open questions:** #284 was assigned to eyyannnn; Luwijiiiiiiii added as assignee and should tell eyyannnn.
- **Last verified:** 2026-11-11

## Objective

Email OTP verification, resend, forgot password and reset password fail on the mobile app with
"Missing or null Origin". Make them work on Android/iOS without weakening the API's CSRF check.

## Affected repositories

- `fox-passport-republic-mobile`: API client cookie handling on native.

## Requirements

- **In scope:** native requests stop carrying Better Auth cookies; auth stays on `Authorization: Bearer`.
- **Out of scope:** API changes (no `disableCSRFCheck`, no trusted-origin hacks); web build behaviour (browser sends `Origin`).

## Acceptance criteria

- Sign-up → enter emailed code → verified, no 403.
- Forgot password → code sent; reset with code succeeds.
- Resend code and sign-out return no 403.

## Testing requirements

`dart format`, `flutter analyze`, `flutter test`; manual device check of the flows above.

## Dependencies and open questions

None.

## Implementation notes

Better Auth check: `better-auth/dist/api/middlewares/origin-check.mjs` `validateOrigin` (v1.7.7) —
only validates when a `cookie` header is present.

## QA outcomes

- `dart format` on changed files: passed (2026-11-11)
- `flutter analyze`: passed, no issues (2026-11-11)
- `flutter test test/core/services/cookie_service_test.dart`: passed; the new test fails against the old `api_service.dart` (2026-11-11)
- Full `flutter test`: passed, 1613 tests (2026-11-11)
- `flutter gen-l10n`: skipped, no `.arb` or copy changes
- Feature isolation: no `lib/features` imports changed
- Device check: passed on Android (developer, 2026-11-11)
- `/code-reviewer`: pass, no blockers
- CI `build_and_test` on PR #383: passed

## Known limitations

- `CookieService` stays (used by `clearCookies` on sign-out and 401); on native its jar is now never filled. Could be removed in a later cleanup.

## Permanent documentation updated

- Mobile `AGENTS.md` §5 and `README.md`: native sends no cookies (in PR #383).
