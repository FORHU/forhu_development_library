---
title: Keep dev.foxpassport.com out of search engines
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Keep dev.foxpassport.com out of search engines

## Status and resume point

- **State:** done (merged into `staging`: `app#232` (2026-11-06); archived by rmValdez, 2026-12-10)
- **Done so far:** (As3l, 2026-11-06)
  - Investigated the live dev and production sites and the code. Dev already sent `X-Robots-Tag: noindex, nofollow` from the proxy, but the root layout's HTML meta said `index, follow`.
  - Created the issue and the branch.
  - Implemented the fix:
    - `src/shared/lib/seo.ts` holds the `indexingDisabled` flag, `robotsMetadata()`, and `isNonProductionHost()` (moved from the proxy).
    - `layout.tsx` takes its robots metadata from the flag.
    - `robots.ts` drops the Sitemap line when the flag is set.
    - The proxy sends the header when the flag is set or the host is non-production, and its matcher now includes `_next/image`.
    - `deploy-dev.yml` sets the flag; `.env.example` documents it.
    - Tests added.
  - All five checks pass. A local build with the flag on and with it off was checked with curl. `/code-reviewer` passed.
  - Committed `fd709c0f`, pushed, and opened PR #232 to `staging`. CI passed. (As3l, 2026-11-06)
  - QA's case "Dev site is hidden from search engines" expects `Disallow: /` on dev. Added it in `8553a3c1`: a hidden build's robots.txt is now only `User-Agent: *` / `Disallow: /`, and production's is unchanged. Updated the PR body and the issue's acceptance criteria to match. CI passed. (As3l, 2026-11-06)
- **Next steps:**
  1. Wait for review of PR #232. Ask the team lead to confirm production is never deployed from a `dev-*` image.
  2. After staging is synced into `main` and dev redeploys, curl dev.foxpassport.com: `/`, `/categories`, an event page, a `/_next/image` URL, and `/robots.txt`.
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `fix/dev-noindex-meta` (pushed, working tree clean). PR https://github.com/FORHU/fox-passport-republic-app/pull/232 is open and awaiting review. CI: `Lint, Build & Test` passed.
- **Issues:** `fox-passport-republic-app#231` (https://github.com/FORHU/fox-passport-republic-app/issues/231), board status `In progress`
- **Blockers and open questions:** The production site (foxpassport.com) returned Cloudflare 522/523 on 2026-11-06. That is a separate problem, but it meant production behavior couldn't be checked live.
- **Last verified:** 2026-12-10

## Objective

dev.foxpassport.com must say `noindex, nofollow` in both its HTTP header and its HTML, so HTML-only crawlers and SEO tools also treat it as non-indexable. Production's indexing must not change.

## Affected repositories

- `fox-passport-republic-app`: robots metadata, robots.txt, the proxy header and the dev deploy env

## Requirements

- **In scope:** a build-time opt-out flag (`NEXT_PUBLIC_DISABLE_INDEXING`); the meta robots tag; the robots.txt sitemap line; the `X-Robots-Tag` header for `_next/image`; the dev deploy workflow env; tests.
- **Out of scope:** Search Console removals; password-protecting dev; the production outage.
- **Decision (2026-11-06):** dev also gets `Disallow: /`, to match the QA case. Tradeoff: crawlers stop fetching dev pages, so they never read the noindex. That's acceptable because dev appears not to be indexed.

## Acceptance criteria

See issue #231: dev's meta and googlebot tags are noindex, nofollow; dev's robots.txt keeps `Allow: /` and has no Sitemap line; dev's `_next/image` responses carry the header; a production build (flag unset) is unchanged; tests cover the helper and the proxy.

## Testing requirements

All five repo checks (the proxy and routing change): `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`, `pnpm build`. Also a local build with the flag on and off, checked with curl. After the dev deploy, repeat the curl checks against dev.foxpassport.com.

## Dependencies and open questions

- The dev deploy (`deploy-dev.yml`) runs on push to `main`, so the fix reaches dev only after staging is synced to main.
- Production deploys from somewhere outside this repo and must not set the flag.

## Implementation notes

The flag is used instead of reading the Host header in the layout. Calling `headers()` in root layout metadata would make all 86 pages dynamic, and only 40 are `force-dynamic` today. The proxy's host deny-list stays as a second layer, covering Vercel previews and localhost.

## QA outcomes

Run on 2026-11-06 on `fix/dev-noindex-meta`, uncommitted:
- `pnpm validate`: passed
- `pnpm lint`: passed
- `pnpm type-check`: passed
- `pnpm test`: passed, 686 tests in 94 files, including 14 new ones in `src/__tests__/seo/indexing.test.ts`
- `pnpm build`: passed, once with the flag on and once with it off
- **Local build with the flag on** (`Host: foxpassport.com`, so only the flag can hide it): passed
  - The page header is `noindex, nofollow`, and so are the meta robots and googlebot tags.
  - `/_next/image` also sends `noindex, nofollow`.
  - robots.txt keeps `Allow: /` and has no Sitemap line.
- **Local build with the flag off:** passed
  - Production is unchanged: meta `index, follow` with the googlebot preview settings, a Sitemap line, and no header.
  - Requests with `Host: dev.foxpassport.com` still get the header, and now `/_next/image` does too.
- `/code-reviewer`: pass, no blockers.
- **After the `Disallow: /` commit:**
  - validate, lint, type-check, and the 686 tests: passed
  - build with the flag on: passed
  - local `robots.txt` is exactly `User-Agent: *` / `Disallow: /`, and the meta tags still say `noindex, nofollow`
  - PR #232 CI: passed
- Checking dev.foxpassport.com after deploy: pending. It needs staging synced into `main`, which triggers `deploy-dev.yml`.

## Known limitations

## Permanent documentation updated
