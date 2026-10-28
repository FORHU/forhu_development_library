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
- **Next steps:**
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
  3. Optional: release the app's staging commits to `main`; review the mobile repository's
     open pull requests and its release.
- **Working branches** (as of 27 Oct 2026, all pushed, working trees clean):
  `fox-passport-republic-api`: `docs/unattended-events-and-navbar-audit`;
  `fox-passport-republic-app`: `docs/record-open-items`;
  `fox-passport-republic-mobile`: `staging`. Library: `docs/foxpassport-resume-point`
  (pull request: none yet). The clones in this copy's `active_workspace/` are on `main`;
  check out the branch a task needs from `staging`.
- **Repository state on 27 Oct 2026:** API `staging` and `main` identical; app `staging`
  5 commits ahead of `main` (tests, CI check, docs; nothing user-facing); mobile `staging`
  65 commits ahead with 12 open pull requests (#226–#248) and no release yet. Pending
  re-check: these numbers will have moved.
- **Blockers and open questions:** the §3 decisions above need the developer or team lead.
- **Last verified:** 2026-10-28 (branches pushed and clean); repository state from the
  27 Oct 2026 turning point.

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
  cross-repository branch conventions, current status.
