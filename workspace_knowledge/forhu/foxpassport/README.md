---
title: FoxPassport
status: active
updated: 2026-11-25
updated_by: [As3l, averie-gaspar, eyyannnn, Luwijiiiiiiii, rmValdez]
---

# FoxPassport

## Overview

Event-booking marketplace (Fox Passport Republic). Citizens book Events, Assets, and Services assembled into packages by EventFoxers from inventory supplied by Venue, Gear, Service, and Performer Foxers. Canonical domain vocabulary: API `CONTEXT.md`. Detailed product features and principles: web app `PRODUCT.md`.

## Repositories

| Repository | URL | Responsibility | Depends on |
|---|---|---|---|
| [`fox-passport-republic-api`](repositories/fox-passport-republic-api/README.md) | https://github.com/FORHU/fox-passport-republic-api | Backend API and Prisma database schema | |
| [`fox-passport-republic-app`](repositories/fox-passport-republic-app/README.md) | https://github.com/FORHU/fox-passport-republic-app | Next.js 16 web application | API |
| [`fox-passport-republic-mobile`](repositories/fox-passport-republic-mobile/README.md) | https://github.com/FORHU/fox-passport-republic-mobile | Flutter mobile application | API |

Single-repository guides, test commands, and quirks live in each repository's `README.md` above.

## Issue tracking

- **Board:** `FORHU` project `29` ("FoxPassport"), https://github.com/orgs/FORHU/projects/29. Linked to all three repositories.
- **Status mapping:** planned → `To-Do`; in progress → `In progress`; done → `Dev - Done`. Other statuses managed manually.
- **Default repository:** repository where code changes belong.

## Team

Everyone who works on this project, added by their agent the first time they start a session
here (`AGENTS.md` step 10). The GitHub login is what `created_by`, `updated_by`, and `owner`
use; the name and role come from the developer, never guessed from the login.

| GitHub login | Name | Role | Since |
|---|---|---|---|
| As3l | Jahz | Developer | 2026-10-29 |
| averie-gaspar | Averie Gaspar | Developer | 2026-11-05 |
| eyyannnn | Ian Julius Visperas | Developer | 2026-10-29 |
| Luwijiiiiiiii | Wejiji | Developer | 2026-11-10 |
| rmValdez | Reign Mark Valdez | Developer | 2026-10-28 |

## Architecture & stack summary

- **Authority:** API owns data, Better Auth sessions, permissions, Stripe Connect payouts, SQS queues, and uploads.
- **Web:** Server components call API directly; browser calls `/api/proxy/*` to forward Better Auth cookies.
- **Mobile:** Flutter calls API directly with Better Auth bearer token.
- **Full details:** See [architecture.md](architecture.md), [technology stack](architecture.md#technology-stack), and the [documentation matrix](architecture.md#where-the-docs-live).

## Constraints and conventions

- **Branching:** `main` is production; `staging` is integration. Task branches branch from and PR into `staging`.
- **Deployments:** Dev environment deploys automatically on pushes to `main` (`deploy-dev.yml`). Merging to `main` is a release decision.
- **Authentication:** Better Auth across stack; no custom JWT logic.
- **Cross-repository:** Coordinated features use identical branch names across repositories.
- **PR mode:** auto (visibility: ready)

## Current status and references

- **Status:** active (live on dev environment).
- **Current priorities:** Rewards revision (Tokens, Paws, milestones, specialties; XP, levels and ranks retired), approved 2026-11-11. Stage 1 done except mobile E2: RR-1 to RR-4 closed and released to `main` 2026-11-12; RR-5 (mobile) E2 partly merged (#408, #409), the rest on eyyannnn's plan. From 2026-11-12 **eyyannnn owns all remaining revision work** (RR-5 to RR-8), handed over by rmValdez. See the [deliverables](deliverables/2026-11-11-rewards-revision/deliverables.md); developer verification; test migrations.
- **Active tasks:** [Event Foxer package status](repositories/fox-passport-republic-mobile/tasks/eyyannnn/package-status.md) (eyyannnn, mobile#509: done 2026-11-25, PR mobile#510 in review, CI passing). [Venue declines a booking with a reason and can block the day](repositories/fox-passport-republic-mobile/tasks/eyyannnn/venue-decline-reasons.md) (eyyannnn, mobile#511: done 2026-11-25, PR mobile#512 in review, CI passing). [Store a Supplier's decline reason and note](repositories/fox-passport-republic-api/tasks/eyyannnn/supplier-decline-reason.md) (eyyannnn, api#476: done 2026-11-25, PR api#488 in review, CI passing). [Send and show the decline reason and note](repositories/fox-passport-republic-mobile/tasks/eyyannnn/supplier-decline-note.md) (eyyannnn, mobile#513: done 2026-11-25, PR mobile#515 in review, CI passing, stacked on #512; merge after api#488 is deployed). Package team building, epic api#458 (eyyannnn, all merged to `staging` by 2026-11-25, cards in To QA): [decline with a reason](tasks/eyyannnn/package-invite-decline-reasons.md) (api#453, mobile#500, app#414), [every Supplier added gets a request](tasks/eyyannnn/package-provider-requests.md) (api#466, mobile#504), [open packages and applications](tasks/eyyannnn/open-packages.md) (api#467, mobile#505), [go-live, expiry, leaving, builder](tasks/eyyannnn/package-go-live.md) (api#469, mobile#507). [Retire legacy supply roles](tasks/rmValdez/retire-legacy-supply-roles.md) (done; released 2026-11-10); [Provider rollout close-out](tasks/rmValdez/provider-rollout-closeout.md) (done 2026-11-16: FP-4c to FP-9 closed; FP-7 Events fix [events-catalog-browse](repositories/fox-passport-republic-mobile/tasks/rmValdez/events-catalog-browse.md) merged to mobile `staging`; owner follow-ups in open-items); [open items](tasks/open-items.md); [role-based navigation and dashboard access](repositories/fox-passport-republic-app/tasks/As3l/role-based-navigation.md) (app issue #199, in progress); [role applications in the app](repositories/fox-passport-republic-mobile/tasks/role-applications.md) (mobile issue #281, in progress: Venue and Event merged, Organizer next); [Videos and Reels](tasks/eyyannnn/videos-reel.md) (delivered to `staging`, phone check left); [Rewards wallet and citizen and Foxer progress on mobile](repositories/fox-passport-republic-mobile/tasks/eyyannnn/rewards-wallet.md) (merged; phone check and a funded redemption left); [Google and Facebook login](tasks/eyyannnn/google-facebook-login.md) (blocked on the test phone); [Seed sample reels](repositories/fox-passport-republic-api/tasks/eyyannnn/seed-reels.md) (merged; phone check left); [Onboarding endpoint](repositories/fox-passport-republic-api/tasks/eyyannnn/onboarding-endpoint.md) (merged; mobile calls and server-detected steps next); [Level curve](repositories/fox-passport-republic-api/tasks/eyyannnn/level-curve.md) (merged; recompute of existing levels not run); [Foxer Passport](repositories/fox-passport-republic-mobile/tasks/eyyannnn/foxer-passport.md) (merged); [Rank display and leaderboards](tasks/eyyannnn/foxer-leaderboard-and-ranks.md) (mobile #348 merged; phone check left). [Multi-module small defects, BUG-27](tasks/As3l/multi-module-small-defects.md) (done; API #248 and app #229 in review). [Republic feed count sync, BUG-25](tasks/As3l/republic-feed-count-sync.md) (app #139, in progress: app #230 and API #249 in review, browser check left). [Dev noindex meta](repositories/fox-passport-republic-app/tasks/As3l/dev-noindex-meta.md) (app #231; PR #232 merged to staging, post-deploy check left). [Public event builder placeholders](repositories/fox-passport-republic-app/tasks/As3l/public-event-builder-placeholders.md) (app #233; PR #234 merged to staging, visual check left). [Image alt text](repositories/fox-passport-republic-app/tasks/As3l/image-alt-text.md) (done; app #235, PR #236 in review). [Forms and buttons with screen readers](repositories/fox-passport-republic-app/tasks/As3l/form-button-a11y.md) (app #237, in progress: implemented and checked, NVDA pass left). [Homepage venue count, venue Share and Save](repositories/fox-passport-republic-app/tasks/As3l/venue-count-share-save.md) (app #249, in progress: PR #250 in review, browser check left). [Sign-in page from the footer](repositories/fox-passport-republic-app/tasks/As3l/auth-sign-in-page.md) (app #262, in progress: PR #263 in review, browser check left). [Filter dropdowns with keyboard and mobile](repositories/fox-passport-republic-app/tasks/As3l/dropdown-keyboard-select.md) (app #264, in progress: PR #265 in review, real-phone check left). [Public Foxer profiles](repositories/fox-passport-republic-app/tasks/As3l/public-foxer-profiles.md) (app #266, in progress: PR #267 in review, signed-in and dev checks left). [Republic feed layout](repositories/fox-passport-republic-app/tasks/As3l/republic-feed-layout.md) (app #280, done: PR #281 in review). [Foxer search query limit](tasks/As3l/search-query-limit.md) (app #300, done: app #320 and API #374 in review, CI passing). [Search Max Price limit](tasks/As3l/search-max-price-limit.md) (app #286, done: app #329 and API #377 in review, CI passing). [Date picker today marker and opaque popover](tasks/As3l/date-picker-today-marker.md) (app #314, in progress: PR #342 in review, visual check left). [Years of Experience keeps what was typed](repositories/fox-passport-republic-app/tasks/As3l/years-of-experience-decimal.md) (app #327, in progress: PR #353 in review, CI passing, browser check left). [Listing status from the badge is saved](repositories/fox-passport-republic-app/tasks/As3l/listing-status-badge-save.md) (app #328, in progress: PR #354 in review, CI passing, browser check left). [Remove the Calendar page](repositories/fox-passport-republic-app/tasks/As3l/remove-calendar-page.md) (api #418, app-only: PR #368 in review, CI passing, browser check left). [Show/hide toggle on the Reset Password fields](repositories/fox-passport-republic-app/tasks/As3l/reset-password-visibility-toggle.md) (app #361, in progress: PR #372 in review, CI passing, browser check left). [Maps page venue list keeps its scroll position](repositories/fox-passport-republic-app/tasks/As3l/maps-venue-list-scroll-reset.md) (app #363, in progress: PR #374 in review, CI passing, browser check left). [Journey card step indicator off the photo](repositories/fox-passport-republic-app/tasks/As3l/journey-step-indicator-placement.md) (app #377, in progress: PR #381 in review, CI passing). [End date no longer overwrites the start date](repositories/fox-passport-republic-app/tasks/As3l/date-range-end-overwrites-start.md) (app #365, in progress: PR #386 in review, CI passing, browser check left). [Remove Contact Owner button](repositories/fox-passport-republic-app/tasks/As3l/remove-contact-owner-button.md) (app #364, in progress: PR #388 in review, CI passing, visual check left). [Listing card contrast](repositories/fox-passport-republic-app/tasks/As3l/listing-card-contrast.md) (app #376, in progress: PR #387 in review, CI passing, signed-in `/wishlists` check left). [Standardize the Take a Tour option](repositories/fox-passport-republic-app/tasks/As3l/standardize-take-the-tour.md) (app #366, in progress: PR #390 in review, CI passing). [Sign In button text in Light Theme](repositories/fox-passport-republic-app/tasks/As3l/login-button-light-theme.md) (app #367, in progress: PR #391 in review, CI passing).
- **Requirements:** [Rewards: Tokens, Paws, milestones, challenges and Provider specialties](requirements/xp-and-coins.md) (rewritten and approved 2026-11-11; the [PDF copy](requirements/xp-and-coins.pdf) is the older 2026-11-05 XP design); [Rewards revision draft](requirements/rewards-revision-2026-11.md) (deprecated, merged into the spec); [Video upload analysis](requirements/video-upload-analysis.md) (draft, awaiting management decisions).
- **Pending library updates:** [2026-11-12 Rewards revision handed to Ian](../../../library_updates/2026-11-12-rewards-revision-handed-to-ian.md); [2026-11-11 Rewards revision approved](../../../library_updates/2026-11-11-rewards-revision-approved.md); [2026-11-05 Gamification rollout](../../../library_updates/2026-11-05-gamification-xp-coins-rollout.md) (both notify developers on `/resume`).
- **Recent reports:** [2026-11-25, eyyannnn](report_summary/eyyannnn/2026-11-25.md); [2026-11-24, eyyannnn](report_summary/eyyannnn/2026-11-24.md); [2026-11-20, As3l](report_summary/As3l/2026-11-20.md); [2026-11-16, As3l](report_summary/As3l/2026-11-16.md); [2026-11-16, eyyannnn](report_summary/eyyannnn/2026-11-16.md); [2026-11-12, rmValdez](report_summary/rmValdez/2026-11-12.md); [2026-11-11, rmValdez](report_summary/rmValdez/2026-11-11.md); [2026-11-11, As3l](report_summary/As3l/2026-11-11.md); [2026-11-10, As3l](report_summary/As3l/2026-11-10.md); [2026-11-09, As3l](report_summary/As3l/2026-11-09.md); [2026-11-06, As3l](report_summary/As3l/2026-11-06.md); [2026-11-05, As3l](report_summary/As3l/2026-11-05.md); [2026-11-05, rmValdez](report_summary/rmValdez/2026-11-05.md); [2026-11-04, rmValdez](report_summary/rmValdez/2026-11-04.md); [2026-11-04, eyyannnn](report_summary/eyyannnn/2026-11-04.md); [2026-11-03, As3l](report_summary/As3l/2026-11-03.md); [2026-11-03, eyyannnn](report_summary/eyyannnn/2026-11-03.md); [2026-10-30, eyyannnn](report_summary/2026-10-30-eyyannnn.md).
