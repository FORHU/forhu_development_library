---
title: FoxPassport open items
status: active
updated: 2026-11-25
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
- **Done 18 Nov:** Integrated all open PRs into `staging` across `fox-passport-republic-api`, `fox-passport-republic-app`, and `fox-passport-republic-mobile` (resolving feed, test, and draft conflicts); cherry-picked RR-8 slice B in [api#404](https://github.com/FORHU/fox-passport-republic-api/pull/404) and the Reels controls fix in [mobile#470](https://github.com/FORHU/fox-passport-republic-mobile/pull/470) so no unmerged branch work was left behind; applied all 144 Prisma migrations, ran the main seed and Token Perks seed (`24` perks), and repaired broken/missing listing images (`21` S3 -> CloudFront URLs, `12` dead Unsplash URLs, `70` venues + `7` services backfilled; `211/211` public `files` URLs returning `200 OK`) in `foxpassport_dev`; opened `staging` -> `main` release PRs [api#405](https://github.com/FORHU/fox-passport-republic-api/pull/405), [app#350](https://github.com/FORHU/fox-passport-republic-app/pull/350), and [mobile#471](https://github.com/FORHU/fox-passport-republic-mobile/pull/471) (all three subsequently merged into `main`). Today's report summary saved as [2026-11-18 report](../report_summary/rmValdez/2026-11-18.md). (rmValdez, 2026-11-18)
- **Done 19 Nov:** Merged 17 open PRs into `staging` across `fox-passport-republic-app` ([#351](https://github.com/FORHU/fox-passport-republic-app/pull/351), [#352](https://github.com/FORHU/fox-passport-republic-app/pull/352), [#353](https://github.com/FORHU/fox-passport-republic-app/pull/353), [#354](https://github.com/FORHU/fox-passport-republic-app/pull/354), [#355](https://github.com/FORHU/fox-passport-republic-app/pull/355)), `fox-passport-republic-mobile` ([#472](https://github.com/FORHU/fox-passport-republic-mobile/pull/472) -> [#473](https://github.com/FORHU/fox-passport-republic-mobile/pull/473) -> [#474](https://github.com/FORHU/fox-passport-republic-mobile/pull/474) -> [#475](https://github.com/FORHU/fox-passport-republic-mobile/pull/475)), and `fox-passport-republic-api` ([#407](https://github.com/FORHU/fox-passport-republic-api/pull/407), [#409](https://github.com/FORHU/fox-passport-republic-api/pull/409), [#412](https://github.com/FORHU/fox-passport-republic-api/pull/412), [#414](https://github.com/FORHU/fox-passport-republic-api/pull/414), and stacked Event Edit chain [#406](https://github.com/FORHU/fox-passport-republic-api/pull/406) -> [#408](https://github.com/FORHU/fox-passport-republic-api/pull/408) -> [#410](https://github.com/FORHU/fox-passport-republic-api/pull/410) -> [#411](https://github.com/FORHU/fox-passport-republic-api/pull/411)); applied 3 new Prisma migrations (`20261118120000_add_event_edit_proposals`, `20261119100000_add_line_attention_since`, `20261119120000_add_proposal_delta_payment`) to `foxpassport_dev` (`147` migrations up to date); bundled 40 missing `static-assets/` brand/destination files into `public/` and added `QueryClientProvider` wrappers in `HostPerformersClient` tests in [app#357](https://github.com/FORHU/fox-passport-republic-app/pull/357); upgraded Next.js from `16.4.2` to `16.4.5` ([app#358](https://github.com/FORHU/fox-passport-republic-app/pull/358)) and `16.4.6` with `experimental.agentUpgrade: "security"` in `next.config.mjs` ([app#359](https://github.com/FORHU/fox-passport-republic-app/pull/359)); configured `STRIPE_WEBHOOK_SECRET` (placeholder awaiting live Stripe Dashboard signing secret) in `FORHU/fox-passport-republic-api` `staging` and deployed `staging` via `Deploy Dev` on API (run `44533187296`) and App (runs `44548438595`, `44555425764`), verifying `https://dev.foxpassport.com/`, `/foxonly.png`, `/destinations/paris.jpg`, `/api/v1/venues?limit=3`, and `/api/v1/event-templates/browse?limit=3` all return HTTP `200`. Today's report summary saved as [2026-11-19 report](../report_summary/rmValdez/2026-11-19.md). (rmValdez, 2026-11-19)
- **Next steps:**
  1. Finish app issue #199 (see its task record).
  2. ~~Apply test database migration~~ **Done 2026-11-16 (rmValdez), on rmValdez's machine:** `docker compose up -d postgres` (port 5433), `foxpassportrepublic_test` created, `pnpm exec prisma migrate deploy` from api `staging` `df3d3c4` applied all 135 migrations (`migrate status`: up to date). `pnpm test` against it: 168 files passed, 2157 tests passed, 5 skipped. Use the project's Prisma (`pnpm exec prisma`, after `pnpm install`), not bare `npx prisma`, which fetches an unpinned version. Each developer's machine needs the same once.
  3. Execute verification and decisions from app `docs/NEXT.md` (§2 manual checks, §3 product decisions, §3 AWS/Facebook access items). Triage 2026-11-16 (rmValdez), from app `staging`: §2 has 8 unchecked browser checks (Google sign-in end to end, `/admin` at phone width, password change/reset revokes sessions, proxy multipart and 401 replay, Central Payment in Stripe test mode on dev, "Ask the Event Foxer" on a full event, Needs review after the 01:00 sweep, public `/user/<id>` signed out); §3 has 2 owner decisions (Organizers and capacity (a) or (b); the 5 legacy event categories' groups, ADR 0001) and 4 access items (duplicate package venues on dev and prod databases, static images on S3/CloudFront, Facebook sign-in `email_not_found`, launching `foxpassport.com`). Run 2026-11-16 (rmValdez, Playwright on `https://dev.foxpassport.com`, which deploys from `main`: app `main` `78c6f5ad`, which contains all of app `staging`; API `main` `3a80c74`):
     - **Public profile signed out: pass.** `/user/49672cac-1368-4423-b745-c6884eb8d37d` (Host Reyes, 6 stamps) loads with no redirect and no API errors; stamps show no dates. Finding: each stamp card reads "Venue stamp / Republic Venue" instead of the API's `eventName` (e.g. "Santos Birthday Bash"). **Corrected 2026-11-25 (rmValdez): not a bug.** API `543ae07` (2026-10-26) withholds `eventName` from everyone but the owner, for privacy; the seeded stamps have no venue, so only the fallback text is left.
     - **`/admin` at phone width (iPhone 13): pass, without submitting.** Drawer opens with all sections, Back to site and Log out; reject shows an inline Reason box with send and cancel. Approve and reject were not submitted (they would change real pending applications on shared dev). Signed out, `/admin` goes to `/` with the sign-in modal.
     - **Venue detail sticky bar at phone width: bug.** `src/features/venue/components/VenueDetailClient.tsx` renders two `lg:hidden fixed` `z-40` booking bars at once (line 160 floating "From ₱X/day Book Now", line 506 full-width footer), overlapping. Seen on `/venues/seed-venue-partner-villa-tagaytay`. Fixed 2026-11-25: app#424, app#426 (rmValdez).
     - Not run: password change/reset revokes sessions (would sign out everyone on a shared seeded dev account), "Ask the Event Foxer" on a full event (a full event must be found first), Google sign-in, proxy edge cases, Stripe test payment, Needs review after the 01:00 sweep.
     - Duplicate package venues: the dev database query is for rmValdez to run by hand (agent access to the shared dev database was blocked).
  4. `chore/responsive-phase-0` (app, 7 commits, last 2026-08-26, rmValdez): checked 2026-11-16. Superseded by app #122 (`fix/responsive-phase-0`, merged 2026-10-20), which took a different approach for the builders; its `/host/stripe-*` and navbar commits target code that no longer exists. Still valid from it: `src/shared/lib/server/supabase.ts` and `business.ts` (0 callers) plus `@supabase/ssr` and `@supabase/supabase-js` are dead code on `staging`; 22 `opacity-0 group-hover:opacity-100` controls remain (not checked one by one for touch). Recommendation: don't merge the branch (keep it, never delete); remove the dead Supabase code in a small new PR. Waiting on rmValdez's decision.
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
  - Library: `docs/rmValdez-foxpassport-workspace` (targets `staging`).
  - App: clean on `staging` (`b46c6fd3`, synced with `origin/staging`).
  - API: clean on `staging` (synced with `origin/staging`).
  - Mobile: clean on `staging` (synced with `origin/staging`).
- **Issues:** Board #29 ("FoxPassport"). App #199 is `In progress` (role-based navigation). Mobile #282 (welcome reel) is `In progress`; mobile #281 (remaining role applications) is `In progress` but paused. Both are on board #29, because the older mobile board (project 28) is closed.
- **Blockers & open questions:** §3 decisions in `docs/NEXT.md` require team lead input; `STRIPE_WEBHOOK_SECRET` on API `staging` uses a placeholder value until replaced with the Stripe Dashboard webhook signing secret for `dev.foxpassport.com`.
- **Last verified:** 2026-11-19 (Next.js `16.4.6` upgrade merged in app PR #359, `Deploy Dev` run #44555425764 succeeded, `https://dev.foxpassport.com/` HTTP 200; all three clones clean on `staging`).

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
