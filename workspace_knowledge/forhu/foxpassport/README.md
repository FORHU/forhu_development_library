---
title: FoxPassport
status: active
updated: 2026-11-05
updated_by: [As3l, eyyannnn, rmValdez]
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
| eyyannnn | Ian Julius Visperas | Developer | 2026-10-29 |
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

## Current status and references

- **Status:** active (live on dev environment).
- **Current priorities:** XP & Coins Gamification rollout across API, Web, and Mobile (Phase 1 API in progress; client issues on Board #29); developer verification; test migrations.
<<<<<<< HEAD
- **Active tasks:** [XP & Coins Phase 1 foundation](repositories/fox-passport-republic-api/tasks/rmValdez/xp-coins-foundation.md) (API issue #238, in progress); [open items](tasks/open-items.md); [role-based navigation and dashboard access](repositories/fox-passport-republic-app/tasks/role-based-navigation.md) (app issue #199, in progress); [role applications in the app](repositories/fox-passport-republic-mobile/tasks/role-applications.md) (mobile issue #281, in progress: Venue and Event merged, Organizer next); [Videos and Reels](tasks/eyyannnn/videos-reel.md) (delivered to `staging`, phone check left); [Rewards wallet and citizen and Foxer progress on mobile](repositories/fox-passport-republic-mobile/tasks/eyyannnn/rewards-wallet.md) (mobile #326 merged; #330 to #335 in progress); [Google and Facebook login](tasks/eyyannnn/google-facebook-login.md) (blocked on the test phone); [Seed sample reels](repositories/fox-passport-republic-api/tasks/eyyannnn/seed-reels.md) (API #242, in progress).
- **Requirements:** [XP, Coins, ranks, achievements and leaderboards](requirements/xp-and-coins.md) (approved 2026-11-05; [PDF copy](requirements/xp-and-coins.pdf)).
- **Pending library updates:** [2026-11-05 Gamification rollout](../../../library_updates/2026-11-05-gamification-xp-coins-rollout.md) (notifies developers on `/resume`).
- **Recent reports:** [2026-11-05, eyyannnn](report_summary/eyyannnn/2026-11-05.md); [2026-11-05, rmValdez](report_summary/rmValdez/2026-11-05.md); [2026-11-04, rmValdez](report_summary/rmValdez/2026-11-04.md); [2026-11-04, eyyannnn](report_summary/eyyannnn/2026-11-04.md); [2026-11-03, As3l](report_summary/As3l/2026-11-03.md); [2026-11-03, eyyannnn](report_summary/eyyannnn/2026-11-03.md); [2026-10-30, eyyannnn](report_summary/2026-10-30-eyyannnn.md).
=======
- **Active tasks:** [XP & Coins Phase 1 foundation](repositories/fox-passport-republic-api/tasks/rmValdez/xp-coins-foundation.md) (API issue #238, in progress); [open items](tasks/open-items.md); [role-based navigation and dashboard access](repositories/fox-passport-republic-app/tasks/role-based-navigation.md) (app issue #199, in progress); [role applications in the app](repositories/fox-passport-republic-mobile/tasks/role-applications.md) (mobile issue #281, in progress: Venue and Event merged, Organizer next); [Videos, 30 seconds and a TikTok-style page](tasks/eyyannnn/videos-reel.md) (API #233 and mobile #322 in review). [Multi-module small defects, BUG-27](tasks/As3l/multi-module-small-defects.md) (done; API #248 and app #229 in review).
- **Requirements:** [XP, Coins, ranks, achievements and leaderboards](requirements/xp-and-coins.md) (approved 2026-11-05; [PDF copy](requirements/xp-and-coins.pdf)).
- **Pending library updates:** [2026-11-05 Gamification rollout](../../../library_updates/2026-11-05-gamification-xp-coins-rollout.md) (notifies developers on `/resume`).
- **Recent reports:** [2026-11-05, As3l](report_summary/As3l/2026-11-05.md); [2026-11-05, rmValdez](report_summary/rmValdez/2026-11-05.md); [2026-11-04, rmValdez](report_summary/rmValdez/2026-11-04.md); [2026-11-04, eyyannnn](report_summary/eyyannnn/2026-11-04.md); [2026-11-03, As3l](report_summary/As3l/2026-11-03.md); [2026-11-03, eyyannnn](report_summary/eyyannnn/2026-11-03.md); [2026-10-30, eyyannnn](report_summary/2026-10-30-eyyannnn.md).
>>>>>>> origin/staging
