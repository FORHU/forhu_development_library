---
title: Public Foxer profiles
status: active
updated: 2026-11-09
created_by: As3l
updated_by: []
owner: As3l
---

# Public Foxer profiles

## Status and resume point

- **State:** in progress (implemented and verified locally; app PR #267 in review, CI "Lint, Build & Test" passed)
- **Done so far:** issue #266 created and set to In progress; branch cut from `origin/staging` (As3l, 2026-11-09). Proxy exception, guards moved onto the pages, profile server-rendered, tests; all five checks and a signed-out check on a local production build pass; commit `068f54e4`, app PR https://github.com/FORHU/fox-passport-republic-app/pull/267 to `staging` (As3l, 2026-11-09)
- **Next steps:** owner review and merge (manual); after deploy, check dev signed out; signed-in browser check
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `fix/public-foxer-profiles` (pushed, clean)
- **Issues:** `fox-passport-republic-app#266` (https://github.com/FORHU/fox-passport-republic-app/issues/266), board status `In progress`
- **Blockers and open questions:** none
- **Last verified:** 2026-11-09

## Objective

QA (Medium fail): a signed-out visitor who opens `/foxer/<id>` is sent to `/?auth=required`, so Google can't index profiles even though `robots.txt` allows `/foxer/`. Make the profile public and put its content in the server HTML. The rest of `/foxer/*` stays signed-in.

## Affected repositories

- `fox-passport-republic-app`: proxy, foxer route guards, FoxerProfile rendering, tests

## Requirements

- **In scope:** proxy exception for `/foxer/<id>` (one segment, not the fixed pages); move the guard from the layout to each page; server-render the profile from data the page already fetches.
- **Out of scope:** the API (`/users/foxers/:id` is already public); `robots.ts` (already correct); signed-out handling of the Match/Book buttons (they lead to protected routes, which already show the sign-in toast).

## Acceptance criteria

- Signed-out `/foxer/<id>` answers 200 with no redirect
- The profile content is in the server-rendered HTML
- `/foxer`, `/foxer/apply`, `/foxer/apply-investor`, the studios, `affiliations`, `marketplace-requests` and `resubmit/<id>` still require sign-in
- validate, lint, type-check, tests and build pass

## Testing requirements

All five repo checks (routing/auth change). `proxyPublicProfiles.test.ts` covers the foxer paths; `middlewareSecrets.test.ts` checks the `/foxer` tree page by page.

## Dependencies and open questions

None.

## Implementation notes

Follows app commit `39cd900f` (public `/user/<id>`).

- `proxy.ts`: `isPublicFoxerProfile` passes `/foxer/<one segment>` unless the segment is a fixed page (`FOXER_PAGES`).
- `app/foxer/layout.tsx` deleted; `apply`, `apply-investor` and `resubmit/[id]` call `requireAuth`. The other pages were already guarded through `requirePermission`, `requireAnyPermission` or `studioAccessDenied`.
- `FoxerProfile` takes `initialFoxer` as react-query `initialData` from the page's `getFoxerById`. API `GET /users/foxers/:id` has no auth middleware, so the data is the same for every viewer.
- The guard test (`middlewareSecrets`) now counts `requirePermission|requireAnyPermission|studioAccessDenied` as guards and lists `foxer/[id]/page.tsx` as public.

## QA outcomes

2026-11-09:
- `pnpm validate`: passed.
- `pnpm lint`: passed (0 errors; no warnings in the changed files).
- `pnpm type-check`: passed. The first run failed only on stale `.next/types` for the deleted layout; it passed once the build regenerated them.
- `pnpm test`: passed (109 files, 782 tests).
- `pnpm build`: passed (Proxy registered).
- Manual, signed out, local `next start` with the local API: `/foxer/42bfc573-…` (Fox Partner) returned 200 with the title, `index, follow`, and the name, venues and gear in the server HTML; `/foxer`, `apply`, `apply-investor`, `create-event`, `create-listing`, `affiliations`, `marketplace-requests` and `resubmit/<id>` returned 307 to `/?auth=required`.
- PR #267 CI "Lint, Build & Test": passed (4m1s).
- Pending: signed-in browser check; dev check after deploy.

## Known limitations

- When signed out, the Book and Match buttons lead to protected routes, so the visitor lands on the homepage with the sign-in toast. Follow-up: open the sign-in popup and return to the profile.

## Permanent documentation updated

- App `docs/NEXT.md`: the "Foxer profiles: public, or out of the sitemap?" question is marked decided (public, #266).
