---
title: Package invites — Providers accept or decline with a reason
status: done
updated: 2026-11-24
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Package invites: Providers accept or decline with a reason

## Status and resume point

- **State:** done. PRs to `staging`, not merged: api#453 (`Closes #447`), mobile#500 (`Closes #491`), web app#414 (refs api#447). CI passed on api#453 and app#414. Issues api#447 and mobile#491 on Dev - Done (eyyannnn, 2026-11-24).
- **Done so far (eyyannnn, 2026-11-23):**
  - Scope: package invites (template match requests), API + mobile, plus a small web fix so web declines keep working once the reason is required (the developer chose). Issues api#447 (also tracks the web change) and mobile#491 created, assigned, In progress.
  - API: enum `MatchDeclineReason` and nullable `declineReason`/`declineNote`/`respondedAt` on the three template line tables (migration `20261123120000_add_match_decline_reason`, not applied anywhere). `PATCH /event-templates/matches/:matchId/respond` requires a reason to decline (`other` needs a note), answers only a pending invite (409 otherwise, guarded `updateMany`), clears the template cache. Re-inviting (new Provider, or after a decline) resets the line to pending in `matchItem`. `incoming`/`outgoing` also return price and decline details. Tests: `tests/package-invite-respond.spec.ts` (11).
  - Mobile: Requests screen switch "Bookings / Package invites"; `PackageInvitesView`, `PackageInvitePage` (Join / Decline), decline sheet with the reason list (note required for Other). Tests: `test/features/spaces/package_invites_test.dart` (7).
  - Web: `DeclineMatchDialog` on the Passport incoming invites; outgoing invites show the decline reason to the Event Foxer.
  - ~~Decision: reason shown on web only~~ reversed by the developer 2026-11-24: the mobile event studio shows each invited line's answer too (package step, matching the canvas "Package builder" (Supplier Booking Requests, Event Foxer page): an Accepted / Waiting / Declined chip with icon (`_InviteChip`); a declined line gets a red border and a box `Reason: "note"`). Read from `GET /event-templates/:id` lines with `matched: true` (`LineInvite.fromLine`, `EventDetail.invites`). After a save, `keptInvites` drops the answer of any line the studio re-attached (re-priced, re-flagged, removed), since mobile attaches without inviting.
  - Per space (developer, 2026-11-24): the Package invites tab shows only that space's kind: Venue → venue invites, Gear → asset, Services → service (`PackageInvite.isFor(RequestKind)`); the count and empty text follow.
- **Next steps:**
  1. Review and merge (api#453 first). Follow-ups continue in `package-provider-requests`, `open-packages`, `package-go-live`.
  2. Not this task: the web permission list lacks `rewards:manage` (on API `staging` since api#370, 2026-11-16), so `src/__tests__/data/permissions.test.ts` fails locally. Needs its own fix.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace` (mid-task checkpoint, no PR); API, mobile and web: `feat/package-invite-decline-reasons`, committed and pushed.
- **PR mode:** `auto` (visibility: `ready`; inherited from the project README).
- **Issues:** `fox-passport-republic-api#447` (https://github.com/FORHU/fox-passport-republic-api/issues/447, Dev - Done; also tracks the web change) and `fox-passport-republic-mobile#491` (https://github.com/FORHU/fox-passport-republic-mobile/issues/491, Dev - Done).
- **Blockers and open questions:** None.
- **Last verified:** 2026-11-24. `/code-reviewer`: no blockers. API: full suite 2974 passed; its 13 failures were all the local test DB missing 4 migrations (3 from staging plus this one), which were applied with the developer's OK to local `foxpassportrepublic` and `foxpassportrepublic_test`; after that the 5 integration files and the new spec passed (49/49). Mobile: `flutter test`, all 1917 passed before the per-space and studio change; after it, `flutter analyze` is clean and the spaces and routes tests pass (553), then the full suite passed (1922) before the PR; the studio-chip wording change after it passed analyze and the spaces tests. Web: type-check, lint (0 errors) and build passed; new `DeclineMatchDialog.test.tsx` (4) passes; full `pnpm test`: the load timeouts pass in isolation, leaving 1 failure that predates this task (permissions vocabulary, Next steps 2).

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
