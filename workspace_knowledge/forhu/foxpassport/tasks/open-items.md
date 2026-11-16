---
title: FoxPassport open items
status: active
updated: 2026-11-16
updated_by: [As3l, eyyannnn, rmValdez]
---

# FoxPassport open items

Saved as `workspace_knowledge/forhu/foxpassport/tasks/open-items.md`. Carries forward open items following the 27 Oct 2026 delivery.

## Status and resume point

- **State:** in progress
- **Current milestone:** Core MVP features delivered and live on dev (sign-in links, back-button fixes, payment expiry status, unattended event flagging, app #197 stale nav cleanup). Historical delivery details in [2026-10-28 report](../report_summary/rmValdez/2026-10-28.md) and [2026-11-03 report](../report_summary/rmValdez/2026-11-03.md).
- **Done 29 Oct:** app PR #197 (stale nav cleanup) was merged into `staging` on 28 Oct, and app PR #198 (land on a dashboard after login, one top bar) on 29 Oct; task record [land-on-dashboard-after-login](../repositories/fox-passport-republic-app/tasks/As3l/land-on-dashboard-after-login.md). Follow-up work is under way as app issue #199, task record [role-based-navigation](../repositories/fox-passport-republic-app/tasks/As3l/role-based-navigation.md). (As3l, 2026-10-29)
- **Done 30 Oct:** username rules enforced on every write path (API PR #217, app PR #205, both merged into `staging`); task record [enforce-username-rules](As3l/enforce-username-rules.md). App PR #202 (venue card, asset pills, `BackButton`) merged into `staging`. App PR #200 (#199) had its merge conflict fixed and CI passes; it awaits review. A delivery schedule to Nov 9 for As3l's board items is a private Artifact: https://claude.ai/artifact/CFAgu5D5DnJXCwP5FgTXF1. (As3l, 2026-10-30)
- **Mobile, 29 Oct:** from the developer's handoff; mobile `staging` HEAD `97f4301` was confirmed with `git fetch`, the rest was not re-checked. All mobile work is merged into `staging`, there are no open pull requests in mobile or the API, and CI on mobile `staging` is green; mobile `main` is 171 commits behind. Merged: author profile with bio and social links, Passport, the Republic feed (post screen, drafts, loading skeleton, tabs, video upload), gear bids, the add/edit service and gear form, and Talent, Performer and Gear role applications. Still only on the web: Venue, Event Foxer, Organizer and Investor applications, and resubmission. Nothing has been run on a phone yet. (eyyannnn, 2026-10-29)
- **Done 3 Nov:** Synced staging to main across all four repositories: app PR #208, API PR #222, mobile PR #289, and library PR #77 merged to main. Deploy Dev workflows on app and API completed with success; latest images running on dev.foxpassport.com (AWS SSM deployment). Today's report summary saved as [2026-11-03 report](../report_summary/rmValdez/2026-11-03.md). (rmValdez, 2026-11-03)
- **Next steps:**
  1. Finish app issue #199 (see its task record).
  2. Apply test database migration in `fox-passport-republic-api` (`DATABASE_URL=.../foxpassportrepublic_test; npx prisma migrate deploy`).
  3. Execute verification and decisions from app `docs/NEXT.md` (§2 manual checks, §3 product decisions, §3 AWS/Facebook access items).
  4. Coordinate decision on app `chore/responsive-phase-0` with team lead.
  5. **Mobile** (more in the [mobile README](../repositories/fox-passport-republic-mobile/README.md)).
     - In progress: [welcome reel](../repositories/fox-passport-republic-mobile/tasks/welcome-reel.md) (mobile issue #282). Paused: [remaining role applications](../repositories/fox-passport-republic-mobile/tasks/role-applications.md) (#281).
     - Waiting on the owner: one phone test pass of everything from the last week; a real S3 bucket for videos (`AWS_S3_VIDEO_BUCKET` plus keys or an AWS profile, public read or a CDN, CORS if tested in Chrome; until then video posts show "not set up"; never invent credentials or use local MinIO. Verified 2026-11-11 (As3l): on dev, uploads work but every video and poster link (`fox-passport-republic-staging.s3.ap-southeast-1.amazonaws.com/users/*/uploads/*.mp4|.jpg`) answers 403 `AccessDenied`, so videos don't play; the bucket needs public read on those keys or a CDN with `VIDEO_CDN_URL` set, see [republic-media-seeder](../repositories/fox-passport-republic-api/tasks/As3l/republic-media-seeder.md)); when mobile `staging` syncs to `main`; the owner's checkouts are on stale local branches (mobile `dev/mobile-combined`, API `dev/api-open-prs`), which the owner deletes (don't switch the API checkout without asking, it affects the dev database).
     - Next mobile features, in order: (1) the role applications still on the web (Venue Foxer, Event Foxer, Organizer, Investor, resubmission), checking the API's `POST /role-requests/apply` fields for each role first; (2) play videos inside a post (`video_player`, after the phone test); (3) photos on a saved service or gear listing (needs an API change: the update call has no `imgIds`); (4) smaller ideas: link previews in posts, promotions for gear and services, push notifications, Stripe onboarding and `/creator-dashboard` (web-only).
     - Loose ends: API `pnpm lint` fails on five older files (asset-booking, booking-edit-request, calendar, event-template, service-booking), not from recent work; the NBI clearance is a phone photo (not a PDF as on the web) and it isn't confirmed that the API's private storage accepts it.
  6. **Waiting on the owner, carried over from the finished [Provider rollout close-out](rmValdez/provider-rollout-closeout.md)** (rmValdez, 2026-11-16):
     - FP-9 decisions 2 to 5 on [api#293](https://github.com/FORHU/fox-passport-republic-api/issues/293#issuecomment-6909092964) (reminder posted 2026-11-16): welcome/profile/social rewards still pay Tokens?; onboarding design with points wording removed?; perks unlocked by level now that levels are gone? (rewards questions go to eyyannnn's [rewards-revision](rmValdez/rewards-revision.md)); must Providers upload an ID and a selfie? (rmValdez).
     - Owner review of the [Outdoor Games draft spec](../deliverables/rmValdez/2026-11-12-provider-rollout-and-outdoor-games/outdoor-games-foxpassport-adventures-spec.md) and its section 14 decisions; rmValdez starts a task with `/start-task` after the review.
     - Test accounts left on dev: `rmvaldez.fp6c.test@example.com` (unverified), `aiforhu+fp6c@gmail.com` / `fp6c_provider` (verified, setup unfinished).
- **Working branches:**
  - Library: `docs/rmValdez-foxpassport-workspace` (targets `staging`; open pull request FORHU/forhu_development_library#85).
  - App: clean on `main` in this copy (was `fix/remove-stale-nav-and-routes`, PR #197 merged).
  - API: clean on `main` in this copy (dependencies installed).
  - Mobile: clean on `main` in this copy.
- **Issues:** Board #29 ("FoxPassport"). App #199 is `In progress` (role-based navigation). Mobile #282 (welcome reel) is `In progress`; mobile #281 (remaining role applications) is `In progress` but paused. Both are on board #29, because the older mobile board (project 28) is closed.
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
- [2026-10-28 summary](../report_summary/rmValdez/2026-10-28.md): daily report summary.
