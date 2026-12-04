---
title: Guest invitations, a secure link, accept or decline (api#569)
status: archived
updated: 2026-12-04
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Guest invitations, a secure link, accept or decline (api#569)

## Status and resume point

- **State:** done
- **Done so far:** (eyyannnn, 2026-12-04)
  - Branch from `origin/staging`, card In progress, deliverables package written.
  - Migration `20261204100000_guest_invitation_link` (additive), applied to the local `_test` database only.
  - `invitation` module: send on lock (held until confirmed; also sent from `PaymentSvc.settleBooking`), resend, `GET /v1/invitations/:token`, `PATCH /v1/invitations/:token/respond`; by-id answer delegates to it; ticket-code answering dropped.
  - Removing an invited guest keeps them `cancelled` (ticket and link cleared); `ON_LIST` / `isOnList` (`booking/attendee.where.ts`) applied to capacity, duplicate emails, guest notices, viewer and door lists, open-spot counts, edit-request count, public-event join check.
  - Token hash globally omitted from the Prisma client; email invitations linked on verification (Better Auth `user.create/update.after`).
  - `tests/booking.invitations.http.spec.ts` (14) and updated `booking.guest-list.http.spec.ts` pass; validate, validate:rbac, lint (0 errors, 6 pre-existing warnings), build pass.
  - `/code-reviewer` done; fixes and the A + B claim flow added (see Implementation notes). PR [api#610](https://github.com/FORHU/fox-passport-republic-api/pull/610) to `staging` opened, card Dev - Done. Screen contract: [guest-invitation-screens.md](../../../../requirements/guest-invitation-screens.md).
  - PR api#610 passed CI and was merged into `staging` by rmValdez; issue closed, card Merged at staging (eyyannnn, 2026-12-04).
- **Next steps:** none for this task. Follow-ons: [invitation emails](invitation-emails.md) (api#570) and the [invitation screens](../../../../tasks/eyyannnn/invitation-screens.md) (app#456, mobile#569).
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace` (pull request: [library#195](https://github.com/FORHU/forhu_development_library/pull/195), merged into `staging` 2026-12-04); `fox-passport-republic-api`: `feat/guest-invitations` (merged into `staging`, kept)
- **PR mode:** `auto` (visibility: `ready`; from the project README)
- **Issues:** `fox-passport-republic-api#569` (https://github.com/FORHU/fox-passport-republic-api/issues/569), closed (merged to staging), board status `Merged at staging`
- **Blockers and open questions:** none. Decided by eyyannnn, 2026-12-04:
  1. Locking a pending booking sends nothing yet; invitations go out when the booking becomes confirmed.
  2. Answering by `ticketCode` is dropped; by link token or by a matching signed-in account only.
  3. Removing an invited guest keeps them as `cancelled`; never-invited guests are deleted as today.
  4. A + B for guests who sign up with another email: the invitation view shows the invited email masked (`inviteEmail`, `hasAccount`), and answering by link while signed in claims the invitation for that account when none holds it (not the booker, not someone already on the booking). Re-answering the same way is how the app claims, and tells the booker nothing new. Accepted risk: a forwarded link can be claimed by whoever holds it.
- **Last verified:** 2026-12-04

## Objective

Make `BookingAttendee` the one invitation record for every channel, with its own secure, expiring, replaceable link token, sent when the booker locks the guest list; guests can read and answer it, and the booker sees the answers.

## Affected repositories

- `fox-passport-republic-api`: schema, invitation module, booking guest-list changes, tests.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/eyyannnn/2026-12-04-guest-invitations/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/eyyannnn/2026-12-04-guest-invitations/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/eyyannnn/2026-12-04-guest-invitations/diagrams.md)

## Requirements

- **In scope:** api#569 acceptance criteria; in-app notification for registered Citizens.
- **Out of scope:** sending emails (api#570), web/mobile screens (app#456, mobile#569), personal QR and removing the ticket code (api#605), Tokens (api#606), stamps (api#571), push (api#572).

## Acceptance criteria

See [api#569](https://github.com/FORHU/fox-passport-republic-api/issues/569); sending happens when the booker locks the guest list (decided 2026-12-03).

## Testing requirements

Tests listed in the issue plus `cancelled` exclusion and email linking; `pnpm validate`, `validate:rbac`, `lint`, `test` (from PowerShell on the `C:\` path), `build`.

## Dependencies and open questions

api#562 and #563 are closed. api#570 builds on the delivery step from this task. Open questions are in the resume point.

## Implementation notes

- Changed in `/code-reviewer` (eyyannnn, 2026-12-04):
  - No stored `invitationExpiresAt`: a link works until the booking's current `startAt`, because edit requests, event reschedules and template bookings move dates and a copied expiry went stale. View or answer after the start → 409 `INVITATION_CLOSED`.
  - Cancelled guests are left out of `BookingRepo.findById` / `update`, so every booking read (the booker's included) only lists guests on the list: mobile's `GuestAnswer.parse` reads an unknown status as pending and would have shown a removed guest again.
- `PATCH /bookings/attendees/:id/respond` without a session now answers 401 (was 404).

## QA outcomes

- 2026-12-04, before review fixes: validate, validate:rbac, lint (0 errors, 6 pre-existing warnings in `venue.controller.ts`), build passed; full `pnpm test` 283 files / 3868 tests passed.
- 2026-12-04, after review fixes: validate, validate:rbac, lint, build passed; 9 related specs (121 tests) passed.
- 2026-12-04, after A + B: tsc, validate, validate:rbac, lint, build passed; invitation + guest-list specs 32/32. Full suite 3870/3872: `better-auth.brute.spec.ts` 30-attempt test timed out at 15 s under load (and the lockout test after it); passes alone 22/22 (12.6 s), passed in the earlier full run with the same hook; failed sign-ins don't write the user, so the new hook doesn't run there. Treated as a pre-existing tight timeout, noted in the PR.

## Known limitations

- Email-only guests are recorded as invited but get nothing until api#570.
- The booker can't see guests they removed after inviting them (kept in the database only).

## Permanent documentation updated
