---
title: Invitation emails, delivered with retries (api#570)
status: active     # active until State is done, then archived
updated: 2026-12-09
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Invitation emails, delivered with retries (api#570)

## Status and resume point

- **State:** in progress
- **Done so far:** (eyyannnn, 2026-12-04)
  - Plan and four decisions; DNS checked (DKIM and SPF for Resend in place, DMARC missing); branch from `feat/guest-invitations`; card In progress.
  - Migration `20261204120000_email_outbox` (new table + enum), applied to the local `_test` database only; schema diff clean apart from api#603 leftovers in that database.
  - `OUTBOX_ENCRYPTION_KEY` (optional; derived from `BETTER_AUTH_SECRET` with HKDF when unset, so a deploy without it keeps working), reusing `utils/token-crypto.ts`.
  - `email-outbox` module (enqueue with dedupe, `takeDue` with `FOR UPDATE SKIP LOCKED` and a 5-minute lease, backoff 1/5/15/60/180/360/720 min, dead after 10), `email-outbox.job.ts` every minute, `deliverEmail` (throws, Resend idempotency key = row id, no body logging, no SMTP fallback when Resend is set).
  - Templates `utils/emails/invitation.ts` (invitation, booker answer, "You're going"); guest cancelled / new date emails split into render + send.
  - Invitation: claim or replace + email in one transaction; resend kills the waiting old email; answers email the booker and (accepted, email guest) "You're going", only when the answer changed.
  - Guest notices (api#585 / #588) enqueue instead of sending.
  - Tests: new `tests/email-outbox.spec.ts` (dedupe, retry then once with the same idempotency key, two runs at once, dead after 10, unrenderable row dead, invitation email with encrypted link and no address, resend stops the old email, accept emails booker and guest once); `booking.cancel-tells-guests.http.spec.ts` asserts outbox rows. 43/43 in the four related specs; validate, validate:rbac, lint (0 errors), build pass.
  - Full suite 3879/3880: the one failure was a timing race in the existing `booking.guest-list.http.spec.ts` (removal notice read before it was written); fixed with `vi.waitFor`, spec 14/14.
  - `/code-reviewer`: fixed the "You're going" sign-up hint shown to a guest who claimed with that answer, and guest notices' emails and in-app notices no longer skip each other on failure. After fixes: 4 related specs 43/43; validate, validate:rbac, lint, build pass.
  - Committed `2b2879e` (outbox) and pushed. Local Gmail SMTP works (app password in local `.env`, 587 + secure false); first real invitation sent end to end to YOPmail from the local database.
  - Email design A2 picked on the design canvas (https://claude.ai/artifact/4rYuv4gZnyLPfpioiedHVb) and built: event photo (package, else venue, public https only) else a category band with its line icon, host photo else initial, fox hole-punch and notches on the tear line, inline logo and icons (CID attachments: `inline-logo.ts`, `category-icons.ts`), Archivo where loaded, Manila times, plain-text versions, masked email not auto-linked, `?answer=` on both buttons. Committed `9cb44d7` and pushed.
  - Part A, guests already on FoxPassport: an invited email with an account (verified or not) is connected and gets the app notice and the email; app-picked guests are emailed at their account address; answering marks the notice read; the invitation view adds event photo, category and host photo; email image sizes fixed. Full suite 3883/3883. Committed `c2fd74b` and pushed (eyyannnn, 2026-12-04).
  - The booker hears of a yes only from a guest with an account (right away, or once they sign up and verify the invited email); a no is told right away. Committed `5a956e3` (eyyannnn, 2026-12-04).
  - 2026-12-07: one invitation link can be answered 10 times an hour (then 429 "You've changed this answer too many times"); a newer answer replaces the booker's unread notice of an earlier one and the booker's email waits 2 minutes so a quick change of mind sends one email with the last answer. Commit `2bea406` on PR #616; the invitation, email-outbox and rate-limit specs 49/49 (eyyannnn, 2026-12-07).
  - 2026-12-07, on branch `feat/invitation-read-by-attendee` (built on #616, pushed, no PR yet): `GET /bookings/attendees/:id/invitation` lets the invited signed-in guest read their invitation by guest id (the app's notice holds no link), `9efaac2`; the booker's "is coming" / "can't make it" notices now open the booking page, `43b57aa`. Specs 70/70 for the link and invitation specs; tsc, eslint, validate:rbac clean; full suite not re-run (eyyannnn, 2026-12-07).
  - 2026-12-09: api#616 merged into `staging`; api#570 is Merged at staging. The PR for `feat/invitation-read-by-attendee` is now due: mobile `staging` already calls its endpoint (eyyannnn, 2026-12-09).
  - 2026-12-09: opened [api#626](https://github.com/FORHU/fox-passport-republic-api/pull/626) to `staging` (part of mobile#569, no closing link). Locally on the merged branch: validate, validate:rbac, build pass, lint 0 errors, vitest 4087/4087; CI and Vercel pass (eyyannnn, 2026-12-09).
- **Next steps:**
  1. api#616 merged on 2026-12-09.
  2. Merge [api#626](https://github.com/FORHU/fox-passport-republic-api/pull/626) when the owner or team lead approves.
  3. Decide whether the booker's guest list labels a yes without an account ("Said yes, not signed up"); it shows "Going" today.
  4. Decide whether ordinary chat messages should create a notification (the apps' Messages tab shows only message requests and mentions today).
  5. Check the guest cancellation and new-date emails arrive from staging.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-api`: `feat/invitation-emails` (PR #616, pushed to `2bea406`, CI green) and `feat/invitation-read-by-attendee` (pushed to `04e7b5a`, PR #626 open, CI green); working tree clean
- **PR mode:** `auto` (visibility: `ready`; from the project README)
- **Issues:** `fox-passport-republic-api#570` (https://github.com/FORHU/fox-passport-republic-api/issues/570), board status `Dev - Done` (PR open)
- **Blockers and open questions:** none blocking. A guest who signs up with a different email isn't connected, so the booker isn't told. DMARC missing for foxpassport.com (team).
- **Last verified:** 2026-12-07

## Objective

Deliver invitation and guest emails reliably: an outbox written with the change that causes it, a job that sends with retries and backoff and never sends twice, reusable by other emails.

## Affected repositories

- `fox-passport-republic-api`: outbox table, job, templates, invitation and guest-notice wiring, tests.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/eyyannnn/2026-12-04-invitation-emails/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/eyyannnn/2026-12-04-invitation-emails/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/eyyannnn/2026-12-04-invitation-emails/diagrams.md)

## Requirements

- **In scope:** api#570 acceptance criteria, with the four decisions of 2026-12-04.
- **Out of scope:** DMARC record (domain owner), app links, admin screen for dead emails, push (api#572).

## Acceptance criteria

See [api#570](https://github.com/FORHU/fox-passport-republic-api/issues/570); the after-accept email is "You're going" with the address and how to get the pass, no QR.

## Testing requirements

Tests listed in deliverables Phase 4; `pnpm validate`, `validate:rbac`, `lint`, `test` (PowerShell, `C:\` path), `build`; guest cancellation and new-date emails checked arriving from staging.

## Dependencies and open questions

api#610 (api#569). DMARC missing for foxpassport.com (team).

## Implementation notes

## QA outcomes

## Known limitations

- Sent and dead outbox rows are kept with no clean-up job yet (payloads are wiped; only addresses, kinds and dates stay).
- Two answers at the same instant could each email the booker.
- On the dev server there is no `RESEND_API_KEY` (`deploy-dev.yml` doesn't pass one), so emails go through the SMTP mailer (Ethereal: never delivered) without the idempotency key.

## Permanent documentation updated
