---
title: FoxPassport open items
status: active
updated: 2026-10-29
updated_by: [As3l]
---

# FoxPassport open items

Saved as `workspace_knowledge/forhu/foxpassport/tasks/open-items.md`. Carries forward open items following the 27 Oct 2026 delivery.

## Status and resume point

- **State:** in progress
- **Current milestone:** Core MVP features delivered and live on dev (sign-in links, back-button fixes, payment expiry status, unattended event flagging, app #197 stale nav cleanup). Historical delivery details in [2026-10-28 report](../report_summary/2026-10-28.md).
- **Done 29 Oct:** app PR #197 (stale nav cleanup) was merged into `staging` on 28 Oct, and app PR #198 (land on a dashboard after login, one top bar) on 29 Oct; task record [land-on-dashboard-after-login](../repositories/fox-passport-republic-app/tasks/land-on-dashboard-after-login.md). Follow-up work is under way as app issue #199, task record [role-based-navigation](../repositories/fox-passport-republic-app/tasks/role-based-navigation.md). (As3l, 2026-10-29)
- **Next steps:**
  1. Finish app issue #199 (see its task record).
  2. Apply test database migration in `fox-passport-republic-api` (`DATABASE_URL=.../foxpassportrepublic_test; npx prisma migrate deploy`).
  3. Execute verification and decisions from app `docs/NEXT.md` (§2 manual checks, §3 product decisions, §3 AWS/Facebook access items).
  4. Coordinate decision on app `chore/responsive-phase-0` with team lead.
- **Working branches:**
  - Library: `docs/foxpassport-workspace` (targets `staging`).
  - App: `fix/role-based-navigation` (from `staging`, uncommitted work for #199); `fix/remove-stale-nav-and-routes` (#197) and `fix/land-on-dashboard-after-login` (#198) are merged.
  - API and Mobile: clean on `main` in this copy.
- **Issues:** Board #29 ("FoxPassport"). App #199 is `In progress` (role-based navigation).
- **Blockers & open questions:** §3 decisions in `docs/NEXT.md` require team lead input.
- **Last verified:** 2026-10-29 (#197 and #198 merge state checked with `gh pr view`).

`done` means acceptance criteria are met and required verification was performed.

## Objective

Close out the items still open after the 27 Oct 2026 delivery: developer verification, product decisions, and infrastructure work requiring access.

## Affected repositories

- `fox-passport-republic-app`: owns `docs/NEXT.md`, most verification items, and the Needs review tab.
- `fox-passport-republic-api`: migration, payments, duplicate venues query.
- `fox-passport-republic-mobile`: open pull requests and release.

## Requirements

The canonical list is the app repository's `docs/NEXT.md`; this record does not duplicate it.

- **In scope:** §2 and §3 items from `docs/NEXT.md`.
- **Out of scope:** New features not listed in `docs/NEXT.md`.

## Acceptance criteria

Every §2 check is executed and recorded, each §3 decision is documented, and access items are addressed or explicitly parked.

## Testing requirements

Each repository's own commands (see its `AGENTS.md` and repository README). Apply API test database migration first.

## Dependencies and open questions

§3 decisions; access to dev/prod databases, AWS, and Facebook developer settings.

## Implementation notes

Pending.

## QA outcomes

Pending.

## Known limitations

Pending.

## Permanent documentation updated

- [FoxPassport README](../README.md): project overview, repository registry, and routing.
- [FoxPassport Architecture](../architecture.md): technology stack and documentation matrix.
- [2026-10-28 summary](../report_summary/2026-10-28.md): daily report summary.
