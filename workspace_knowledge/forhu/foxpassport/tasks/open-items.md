---
title: FoxPassport open items
status: active
updated: 2026-10-29
updated_by: [eyyannnn]
---

# FoxPassport open items

Saved as `workspace_knowledge/forhu/foxpassport/tasks/open-items.md`. Carries forward the
27 Oct 2026 turning point from the pre-library FoxPassport workspace. That workspace was
reviewed on 28 Oct: its turning point and rules are superseded by this library, its
Antigravity reference moved to the library's `knowledge/antigravity/`, its only unsaved work
(`chore/responsive-phase-0`) is backed up on GitHub, and its `.checkpoints/` patches are
snapshots of work since merged. Nothing else in it is needed.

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
  - 28 Oct, app branch `fix/remove-stale-nav-and-routes` (pull request #197): removed the stale
    `"/host"` entry from `proxy.ts`'s `PROTECTED_ROUTES` (`next.config.mjs` redirects
    `/host` and its old pages before the proxy runs) and deleted the unused `NAV_MENU`
    (`shared/lib/constants.ts`, `shared/config/navMenuData.ts`); `docs/NEXT.md` updated.
    All five app checks passed on 28 Oct (validate, lint, type-check, 475 tests, build);
    committed and pushed, pull request into `staging` open.
- **Next steps:**
  - **Library rules (shared, not FoxPassport code):** template PR
    rmValdez/development_library_template#9 (staging-first flow, consistency fixes,
    `/start-task`, `.agents/skills.json`, `knowledge/antigravity/`) is merged into the
    template's `staging`, waiting for the user to deliver it to the template's `main`
    ("deliver to main"). Then merge `template/main` into this library branch and into
    rmValdez/development_library, each with a pull request to its `staging`. Proposed next
    (not started): a small template PR adding `.gemini/settings.json` (Gemini CLI reads
    `AGENTS.md`) and a tool table for Cursor, Copilot, Codex, Gemini CLI, and Windsurf in
    `architecture.md` section 12, plus checking whether GitHub branch protection on `staging`
    and `main` is available for the FORHU organization (the safety hook covers only Claude
    Code). The pre-library FoxPassport workspace folder on the developer's PC can be archived or
    deleted.
  0. App pull request FORHU/fox-passport-republic-app#197
     (`fix/remove-stale-nav-and-routes` → `staging`, commit `ea44c466`, all five checks
     passed) is waiting for the team lead's review; they decide whether it merges.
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
  3. Ask the team whether to rebuild the app's `chore/responsive-phase-0` (7 unmerged commits
     from 26 Aug, pushed as a backup on 28 Oct) as a pull request into `staging`; see the
     [app notes](../repositories/fox-passport-republic-app/README.md#quirks-and-gotchas).
  4. Optional: release the app's staging commits to `main` (a push to `main` deploys dev
     through `deploy-dev.yml`, so the team decides when). Mobile has no open pull requests
     as of 29 Oct (see item 5).
  5. **Mobile, as of 29 Oct 2026** (developer's handoff; nothing in progress, no open pull
     requests, working tree clean). Waiting on the owner:
     - One phone test pass of everything from the last week (profile, Passport, bio and
       social links, post screen, drafts, video upload, add/edit service and gear, role
       applications, gear bids). Nothing has run on a device yet.
     - A real S3 bucket for videos: `AWS_S3_VIDEO_BUCKET` plus keys or an AWS profile,
       public read or a CDN, and CORS if tested in Chrome. Until then every video post
       shows "not set up". Never invent credentials.
     - When mobile `staging` (171 commits ahead) syncs to `main`.
     - The owner's checkout is on stale local branches (mobile `dev/mobile-combined`, API
       `dev/api-open-prs`); the owner switches back to `staging` and deletes them. Don't
       switch the API checkout without asking: it affects the dev database.

     Next mobile features, in order (each: branch from latest `staging`, tests, `dart
     format` + `analyze` + isolation check, trial-merge against other open pull requests,
     pull request into `staging`, issue card on FORHU project 28, no merging):
     1. Role applications still on the web: Venue Foxer, Event Foxer, Organizer, Investor,
        and resubmitting an application an admin sent back. Same pattern as
        `lib/features/roles/`; check the API's `POST /role-requests/apply` required fields
        for each role first (source: web `FoxerApplicationClient` / `HostApplicationClient`).
     2. Play videos inside a post (today the phone's player opens). Needs `video_player`
        and native setup; after the phone test.
     3. Photos on a saved service or gear listing: needs an API change first (the update
        call has no `imgIds`).
     4. Smaller ideas: link previews in posts (the API must fetch title and image),
        promotions for gear and services, push notifications, Stripe onboarding and
        `/creator-dashboard` (web-only).

     Loose ends: API `pnpm lint` fails on five older dev-branch files (asset-booking,
     booking-edit-request, calendar, event-template, service-booking), not from recent
     work; the NBI clearance is a phone photo, not a PDF as on the web, and it isn't
     confirmed that the API's private storage accepts it (test with a real application).
- **Working branches** (28 Oct 2026): app `fix/remove-stale-nav-and-routes` (from
  `staging`, pushed, clean, pull request #197); API and mobile clones on `main`. Library:
  `docs/foxpassport-workspace`, this copy's one long-lived library branch (earlier branches
  `docs/foxpassport-resume-point` and `docs/foxpassport-open-items-28-oct` are merged);
  library pull requests now target `staging`: open pull request FORHU/forhu_development_library#16 (template sync; #14 and #15 merged into `staging`/`main`). A branch created with `git switch -c <name> origin/staging` tracks
  `origin/staging`, so a bare `git push` would target `staging`; create task branches with
  `git switch --no-track -c <name> origin/staging` (or run `git branch --unset-upstream`)
  and push with `git push -u origin <name>`.
- **Repository state on 28 Oct 2026** (superseded for mobile and the API by the 29 Oct entry
  below): `staging` ahead of `main` by 3 commits in the API (incl. #208 auth fix), 13 in the
  app (incl. #195 auth fix, tests, CI, docs), and 121 in mobile (mobile `main` also has 2
  commits not in `staging`). Open pull requests: app #196, API #209, mobile #256, #260,
  #261, #262. No mobile release yet.
- **Mobile and API state on 29 Oct 2026** (developer's handoff; mobile `staging` HEAD
  `97f4301` confirmed with `git fetch`, the rest not re-checked by the agent):
  - All mobile work is merged into `staging`; no open pull requests in mobile or the API;
    CI on mobile `staging` is green. Mobile `main` is 171 commits behind `origin/staging`.
  - Merged: author profile with bio and social links, Passport, the Republic feed (post
    screen, notifications opening posts, compose drafts, loading skeleton, tabs, video
    upload), gear bids, the add/edit service and gear form, and Talent, Performer and Gear
    role applications.
  - Not verified on a phone yet. Video posts need a real AWS S3 bucket
    (`AWS_S3_VIDEO_BUCKET` plus keys) that the developer supplies; never point videos at
    local MinIO or invent credentials.
  - Still only on the web: Venue, Event Foxer, Organizer and Investor applications, and
    resubmitting an application.
  - The local-only branches `dev/mobile-combined` (mobile) and `dev/api-open-prs` (API) run
    the developer's live app and are now stale. Don't touch them; the developer deletes them.
  - Mobile rules: branch from the latest `staging`, pull request into `staging`, ask the
    owner before merging; mobile work gets an issue card on FORHU project 28 (In Progress
    while the pull request is open, Done once merged); feature code must not import other
    features (except auth; use `lib/shared/`); run `dart format`, `dart analyze` and the
    isolation check before pushing; no hard-coded PHP currency, en-PH locale or +63 phone.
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
  `main`). Added the daily report summary for 28 Oct ([project](../report_summary/2026-10-28.md); the app's report was folded into it).
