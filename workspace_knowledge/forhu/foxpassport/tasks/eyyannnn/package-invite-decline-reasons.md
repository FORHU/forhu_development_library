---
title: Package invites — Providers accept or decline with a reason
status: active
updated: 2026-11-23
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Package invites: Providers accept or decline with a reason

## Status and resume point

- **State:** in progress (code written in all three repos; not committed).
- **Done so far (eyyannnn, 2026-11-23):**
  - Scope: package invites (template match requests), API + mobile, plus a small web fix so web declines keep working once the reason is required (the developer chose). Issues api#447 (also tracks the web change) and mobile#491 created, assigned, In progress.
  - API: enum `MatchDeclineReason` and nullable `declineReason`/`declineNote`/`respondedAt` on the three template line tables (migration `20261123120000_add_match_decline_reason`, not applied anywhere). `PATCH /event-templates/matches/:matchId/respond` requires a reason to decline (`other` needs a note), answers only a pending invite (409 otherwise, guarded `updateMany`), clears the template cache. Re-inviting (new Provider, or after a decline) resets the line to pending in `matchItem`. `incoming`/`outgoing` also return price and decline details. Tests: `tests/package-invite-respond.spec.ts` (11).
  - Mobile: Requests screen switch "Bookings / Package invites"; `PackageInvitesView`, `PackageInvitePage` (Join / Decline), decline sheet with the reason list (note required for Other). Tests: `test/features/spaces/package_invites_test.dart` (7).
  - Web: `DeclineMatchDialog` on the Passport incoming invites; outgoing invites show the decline reason to the Event Foxer.
  - Decision: the Event Foxer sees the reason on the web Passport (mobile never sends invites); a reason display in the mobile event studio is left out. Note this on mobile#491 when opening its PR.
- **Next steps:**
  1. Web: `.next/dev` (stale generated route types from an old `next dev` run, gitignored) was moved to the session scratchpad `app-next-dev-backup` by an interrupted command; it regenerates on the next `next dev`. Re-run `pnpm type-check` (it failed only on those stale types and on missing modules, fixed by `pnpm install`), then `pnpm test` and `pnpm build`; add a test for `DeclineMatchDialog`.
  2. Full suites: API `pnpm test`, mobile `flutter test`.
  3. `/code-reviewer`, then PRs to `staging`: API first (closes #447), mobile (closes #491), web (refs api#447).
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace` (mid-task checkpoint, no PR); API, mobile and web: `feat/package-invite-decline-reasons` in each main clone, level with staging, uncommitted (API 5 files, mobile 10, web 5).
- **PR mode:** `auto` (visibility: `ready`; inherited from the project README).
- **Issues:** `fox-passport-republic-api#447` (https://github.com/FORHU/fox-passport-republic-api/issues/447, In progress; also tracks the web change) and `fox-passport-republic-mobile#491` (https://github.com/FORHU/fox-passport-republic-mobile/issues/491, In progress).
- **Blockers and open questions:** None.
- **Last verified:** 2026-11-23. API: `validate`, `validate:rbac`, `lint` (no warnings in the touched module), `build` passed; 11 new tests and 19 nearby passed; full suite not run. Mobile: `flutter analyze` clean, 7 new tests and 548 spaces/routes tests passed; full suite not run. Web: `pnpm validate` and gamification lint passed; type-check unconfirmed; tests and build not run.

## Objective

An Event Foxer invites a Provider into a package. The Provider joins or declines, and a
decline needs a valid reason (such as "Not available on that day") that the Event Foxer
sees.

## Affected repositories

- `fox-passport-republic-api`: reason rules on `PATCH /event-templates/matches/:matchId/respond`, stored and returned in the invite lists.
- `fox-passport-republic-mobile`: Provider Package invites list, invite screen, decline sheet; reason shown to the Event Foxer.
- `fox-passport-republic-app`: the Passport decline asks for the reason.

## Deliverables & Architecture Reference

- **Architecture:** [architecture.md](../../deliverables/eyyannnn/2026-11-23-package-invite-decline-reasons/architecture.md)
- **Execution Plan:** [deliverables.md](../../deliverables/eyyannnn/2026-11-23-package-invite-decline-reasons/deliverables.md)
- **Visual Diagrams & Guide:** [diagrams.md](../../deliverables/eyyannnn/2026-11-23-package-invite-decline-reasons/diagrams.md)
- **Designs:** "Supplier Booking Requests" canvas, Provider page: Package requests inbox, Request to join a package, Decline: reasons.

## Requirements

- **In scope:** see architecture.md.
- **Out of scope:** 3-day expiry, new-price re-invites, leaving a package, publish gating.

## Acceptance criteria

See [deliverables.md](../../deliverables/eyyannnn/2026-11-23-package-invite-decline-reasons/deliverables.md).
