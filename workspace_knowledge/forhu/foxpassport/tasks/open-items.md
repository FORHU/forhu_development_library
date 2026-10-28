---
title: FoxPassport open items
status: active
updated: 2026-10-28
---

# FoxPassport open items

Saved as `workspace_knowledge/forhu/foxpassport/tasks/open-items.md`. Carries forward the
27 Oct 2026 turning point from the pre-library FoxPassport workspace.

## Status and resume point

- **State:** in progress
- **Done so far:** shipped by 27 Oct 2026 and live on dev:
  - Broken links fixed: sign-in prompts, "Propose partnership", "Community" (app #176, #179).
  - Back buttons on event, venue, asset, and profile pages stay on the site after a shared
    link (app #177).
  - Event status follows bookings cancelled by payment expiry (API #200).
  - "Paid ₱X" shown for payments in a package's History (API #202, app #181).
  - Events nobody checked in to are flagged daily at 01:00; admins settle each booking in the
    **Needs review** tab. Attended pays out as check-in does; No-show cancels with no refund
    (API #205, app #184, ADR 0006).
  - Architecture check back to 0 violations and running in app CI (app #187, #191).
  - 28 Oct, app branch `fix/remove-stale-nav-and-routes` (uncommitted): removed the stale
    `"/host"` entry from `proxy.ts`'s `PROTECTED_ROUTES` (`next.config.mjs` redirects
    `/host` and its old pages before the proxy runs) and deleted the unused `NAV_MENU`
    (`shared/lib/constants.ts`, `shared/config/navMenuData.ts`); `docs/NEXT.md` updated.
    All five app checks passed on 28 Oct (validate, lint, type-check, 475 tests, build);
    not yet committed.
- **Next steps:**
  0. Commit the app branch `fix/remove-stale-nav-and-routes`, push it with its own upstream,
     and open a PR into `staging` (checks already passed; waiting for the user to say
     "commit project app and open a PR"). The team lead decides whether it merges.
  1. Before running the API's full test suite, apply the new migration to the local test
     database (`foxpassportrepublic_test`); `fox-passport-republic-api/tests/setup.ts`
     explains why tests use it. In PowerShell, from `fox-passport-republic-api`:

     ```powershell
     $u = (Select-String -Path .env -Pattern '^DATABASE_URL="?([^"]+)"?').Matches[0].Groups[1].Value -replace '/foxpassportrepublic$', '/foxpassportrepublic_test'
     $env:DATABASE_URL = $u; npx prisma migrate deploy; Remove-Item Env:DATABASE_URL
     ```

  2. Work from the app repository's `docs/NEXT.md`, the canonical list of everything open:
     - §2 Verification (browser or phone checks only the developer can do): Google sign-in,
       `/admin` at phone width, password reset signing out everywhere, upload and refresh
       edge cases, a Stripe test-mode payment, "Ask the Event Foxer", the Needs review tab,
       and a public profile while signed out.
     - §3 Decisions: whether Foxer profiles become public or leave the sitemap; organizers
       and capacity, option (a) or (b); names for the 5 old event category groups (ADR 0001).
     - §3 Needs access: the duplicate package venues query on the dev and prod databases;
       static images to S3/CloudFront; Facebook sign-in (parked); the foxpassport.com launch.
  3. Optional: release the app's staging commits to `main` (a push to `main` deploys dev
     through `deploy-dev.yml`, so the team decides when); review the mobile repository's
     open pull requests and its release.
- **Working branches** (28 Oct 2026): app `fix/remove-stale-nav-and-routes` (from
  `staging`, no upstream set, uncommitted); API and mobile clones on `main`. Library:
  `docs/foxpassport-workspace`, this copy's one long-lived library branch (earlier branches
  `docs/foxpassport-resume-point` and `docs/foxpassport-open-items-28-oct` are merged), open
  pull request FORHU/forhu_development_library#11 (per-repository folders and README;
  #10 merged). A branch created with
  `git switch -c <name> origin/staging` tracks
  `origin/staging`, so a bare `git push` would target `staging`; run
  `git branch --unset-upstream` and push with `git push -u origin <name>`.
- **Repository state on 28 Oct 2026:** `staging` ahead of `main` by 3 commits in the API
  (incl. #208 auth fix), 13 in the app (incl. #195 auth fix, tests, CI, docs), and 121 in
  mobile (mobile `main` also has 2 commits not in `staging`). Open pull requests: app
  #196, API #209, mobile #256, #260, #261, #262. No mobile release yet.
- **Blockers and open questions:** the §3 decisions above need the developer or team lead.
- **Last verified:** 2026-10-28 (repository state and open pull requests re-checked with
  `git fetch` and `gh pr list`).

`done` means the acceptance criteria are met and the required verification was performed. If
implementation is finished but checks remain, the task stays `in progress` or `blocked`.

## Objective

Close out the items still open after the 27 Oct 2026 delivery: developer verification,
product decisions, and infrastructure work that needs access.

## Affected repositories

- `fox-passport-republic-app`: owns `docs/NEXT.md`, most verification items, and the
  Needs review tab.
- `fox-passport-republic-api`: migration, payments, the duplicate venues query.
- `fox-passport-republic-mobile`: open pull requests and release.

## Requirements

The canonical list is the app repository's `docs/NEXT.md`; this record doesn't copy it.

- **In scope:** the §2 and §3 items above.
- **Out of scope:** new features not listed in `docs/NEXT.md`.

## Acceptance criteria

Every §2 check is done and recorded, each §3 decision is made and written down (in
`docs/NEXT.md` or an ADR), and the access items are done or explicitly parked.

## Testing requirements

Each repository's own commands (see its `AGENTS.md`). For the API, apply the test database
migration first (next step 1).

## Dependencies and open questions

The §3 decisions; access to the dev and prod databases, AWS, and Facebook developer settings.

## Implementation notes

Pending.

## QA outcomes

Pending.

## Known limitations

Pending.

## Permanent documentation updated

- [FoxPassport README](../README.md): authentication and payments in the stack, commit and
  cross-repository branch conventions, current status, and "Where the docs live" (links to
  each repository's own docs; the team's docs stay in the repositories). 28 Oct: main
  features, goals and constraints, full stack, architecture summary, the outdated auth
  docs in the repositories, and the corrected deploy trigger (dev deploys on pushes to
  `main`).
