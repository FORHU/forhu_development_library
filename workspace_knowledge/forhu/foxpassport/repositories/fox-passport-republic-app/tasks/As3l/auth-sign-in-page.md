---
title: Footer "Sign in" (/auth) sign-in page
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Footer "Sign in" (/auth) sign-in page

## Status and resume point

- **State:** done (merged into `staging`: `app#263` (2026-11-09); archived by rmValdez, 2026-12-10)
- **Done so far:** issue created and put on board #29 as In progress / S; branch created from `origin/staging` (As3l, 2026-11-09). Implemented: `/auth` shows the header, a title and the form right away at every width; tests added; all five checks pass; the server-rendered HTML checked (As3l, 2026-11-09)
  Committed `a32ff77b`, pushed, and opened PR #263 to `staging` at the developer's request (As3l, 2026-11-09)
  Staging merged into the branch (`621a36b2`) brought in #259's phone "reset" screen, and CI failed in the build: the branch's exported `MobileAuthView` had no `"reset"`. Fixed in `795f9602`: `MobileAuthView` includes `"reset"`, and `AuthPageClient` maps the store's `reset-password` to it (was `forgot`). type-check, validate, lint (0 errors), 792 tests and build pass locally (As3l, 2026-11-09)
- **Next steps:**
  1. Browser check at desktop and phone width: footer "Sign in" on `/earn/venue`, then login ↔ sign up ↔ forgot ↔ reset on the page, the header's Sign in / Sign up, and the popup elsewhere (e.g. `/`)
  2. PR review and merge by the lead (manual)
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `fix/auth-sign-in-page`, clean
- **Pull request:** https://github.com/FORHU/fox-passport-republic-app/pull/263, Open (Awaiting review), mergeable (clean against `staging` and against open PRs #265 and #267); CI `Lint, Build & Test`: pass (4m8s, on `795f9602` after the staging-merge fix)
- **Issues:** `fox-passport-republic-app#262` (https://github.com/FORHU/fox-passport-republic-app/issues/262), board status `In progress`
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

QA FAIL (Low): on `/earn/venue`, the footer "Sign in" link opens `/auth`. On desktop that page is
blank black with only a "Sign In" button: no header, logo or text, and the form needs an extra
click. Make `/auth` a proper sign-in page.

## Affected repositories

- `fox-passport-republic-app`: the `/auth` route and the auth form components

## Requirements

- **In scope:** header with logo, title and text, the form shown right away at every width;
  login ↔ sign up ↔ forgot ↔ verify switching on the page.
- **Out of scope:** changing the forms' fields or the auth flows; redirecting signed-in visitors
  (the footer already hides the link for them).

## Acceptance criteria

See issue #262.

## Testing requirements

`pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`, `pnpm build`; a test that `/auth`
shows the logo, a heading and the email/password fields without a click; a browser check.

## Dependencies and open questions

None.

## Implementation notes

- The desktop forms use `AuthDialogTitle` (Radix `Dialog.Title`), which throws outside a `<Dialog>`.
- `useLogin` redirects with `router.push(takeReturnTo(...))`, so it doesn't depend on the popup.
- `AuthDialogTitle` reads `AuthInDialogContext`: the Radix title (`<h2>`) inside `AuthModal`, a plain `<h1>` on the page.
- `AuthFormView` is the store-driven form switch shared by `AuthModal` and the page.
- `app/auth/page.tsx` is a server page (metadata title "Sign in") that renders `app/auth/_components/AuthPageClient.tsx`.
- On `/auth`, a popup that opens (the header's Sign in / Sign up, or a pending verification on load) is closed and its view is shown in the page's form instead. The phone layout (`MobileAuthPage`, now with an `initialView` prop) restarts on the matching screen.
- `MobileAuthPage`'s text wordmark is replaced by a spacer for the fixed header.

## QA outcomes

- `pnpm validate`: passed
- `pnpm type-check`: passed
- `pnpm lint`: passed (0 errors; 89 warnings, none in changed files)
- `pnpm test`: passed, 109 files / 770 tests, including the new `__tests__/auth/authPage.test.tsx` (4 tests). In the first full run `middlewareSecrets.test.ts` timed out while a build ran alongside it; it passed alone and in the sequential rerun.
- `pnpm build`: passed; `/auth` is a static route
- `next start` + `curl /auth`: the HTML has `<title>Sign in | FoxPassport</title>`, the header logo, the form headings as `<h1>`, the intro text, and the email and password fields
- Browser visual check: pending

## Known limitations

None yet.

## Permanent documentation updated

None yet.
