---
title: Cookie policy page (/cookies) and footer links
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Cookie policy page (/cookies) and footer links

## Status and resume point

- **State:** done (merged into `staging`: `app#246` (2026-11-09); archived by rmValdez, 2026-12-10)
- **Done so far:**
  - issue app#244 created; branch created from `origin/staging` (As3l, 2026-11-06)
  - static `/cookies` page added; five footer "Cookies" links repointed; Cookies link added to `JourneyFooter` and `LandingFooter`; sitemap and Privacy section 5 updated (As3l, 2026-11-06)
  - all checks pass; browser QA passed; commit `216c601b`; [PR #246](https://github.com/FORHU/fox-passport-republic-app/pull/246) to `staging`, CI passed (As3l, 2026-11-06)
- **Next steps:**
  1. Review and merge PR #246 (manual); merging closes #244.
  2. Legal review of the policy text, then remove the draft badge.
- **Working branches:** library: `docs/As3l-foxpassport-workspace`; `fox-passport-republic-app`: `fix/cookie-policy-page`, pushed, clean
- **Issues:** `fox-passport-republic-app#244` (https://github.com/FORHU/fox-passport-republic-app/issues/244), board status `Dev - Done` (open until PR #246 merges to `staging`)
- **Blockers and open questions:** none. Constraint from the developer: no cookie or data handling in the frontend or middleware; a static page only.
- **Last verified:** 2026-12-10

## Objective

QA (Low): the footer "Cookies" link opens `/privacy`, and `/cookies` returns 404. Add a static cookie policy page and point every footer at it.

## Affected repositories

- `fox-passport-republic-app`: the new page, the footer links, the sitemap, and the Privacy link

## Requirements

- **In scope:** a static `/cookies` page (draft for legal review) listing only cookies the site sets; footer links; sitemap; the Privacy section 5 link; metadata.
- **Out of scope:** a consent banner, cookie controls, and any change to `proxy.ts`.

## Acceptance criteria

See app#244.

## Testing requirements

`pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`, `pnpm build`; footer clicks on the homepage and an event page; `/cookies` returns 200 and works at 390px.

## Dependencies and open questions

The policy text is a draft and needs legal review.

## Implementation notes

The cookies listed come from the code:
- the Better Auth session cookie (`shared/auth/session-cookies.ts`; lifetime 7 days, refreshed daily, per the API's `better-auth.ts`)
- Stripe.js on the checkout and payout pages

There are no analytics libraries. The Supabase server helper is never imported.

## QA outcomes

- `pnpm validate`: passed.
- `pnpm lint`: passed. 0 errors; the 89 warnings were already there, none in a touched file.
- `pnpm type-check`: passed.
- `pnpm test`: passed (104 files, 737 tests).
- `pnpm build`: passed; `○ /cookies` is static.
- PR #246 CI: passed.
- Browser (Chrome, signed out):
  - `/cookies` returns 200, with the title "Cookie Policy | FoxPassport"
  - the "Cookies" footer link on the homepage and on `/event/seed-template-bulk-birthday-cebu-4` both land on `/cookies`
  - Privacy links to it, and `sitemap.xml` includes it
  - at 390px there's no page overflow, and the table scrolls in its own box
  - Stripe.js was confirmed to set `__stripe_mid` (365 days) and `__stripe_sid` (about 30 minutes) on the site's domain

## Known limitations

- The policy text is a draft and needs legal review.
- The cookie list is maintained by hand; it must be updated if a new cookie or analytics tool is added.

## Permanent documentation updated

None yet.
