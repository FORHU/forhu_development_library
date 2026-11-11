---
title: XP & Coins Gamification System: Revised Rollout, Architecture & Board Issues
status: active
updated: 2026-11-05
created_by: rmValdez
updated_by: []
<<<<<<< HEAD
applied_by: [rmValdez, eyyannnn, As3l]
=======
applied_by: [rmValdez, As3l, Luwijiiiiiiii]
>>>>>>> origin/staging
---

# XP & Coins Gamification System: Revised Rollout, Architecture & Board Issues

Saved as `library_updates/2026-11-05-gamification-xp-coins-rollout.md`.

## What changed

The FoxPassport Gamification System proposal underwent formal product and technical evaluation. The canonical specification in `workspace_knowledge/forhu/foxpassport/requirements/xp-and-coins.md` has been updated with:
1. **Strict Append-Only Ledger:** Initial reward grants (`RewardEvent`) are immutable; status transitions (`RELEASE`, `REDEMPTION`, `EXPIRY`, `REVERSAL`) append separate records linked via `reversalOf`.
2. **Provider Role Consolidation:** Integrated unified `providerFoxer` path across progression models.
3. **Fee Basis Safeguard:** Reconciled platform fee calculations in `PricingSvc`, checkout, and payouts to protect the 50% net platform fee retention.
4. **Reward Deduplication:** Onboarding actions pay base rewards once; checklist/achievements track milestones without double paying.
5. **Team Work Breakdown:** Created 7 issues across API, Web, and Mobile on Project Board #29 ("FoxPassport") for all developers to pick up.

## Steps for each developer

1. Run `/sync-library` or `/resume` in your local development library to pull the latest specification from `staging`.
2. Review the updated canonical specification: `workspace_knowledge/forhu/foxpassport/requirements/xp-and-coins.md`.
3. Check [Project Board #29 ("FoxPassport")](https://github.com/orgs/FORHU/projects/29) for the XP & Coins work items:
   - **Backend API:**
     - Issue [#238](https://github.com/FORHU/fox-passport-republic-api/issues/238) (Phase 1 Foundation — `In progress` by rmValdez)
     - Issue [#239](https://github.com/FORHU/fox-passport-republic-api/issues/239) (Phase 2 Reward Redemption & Wallet Endpoints)
     - Issue [#240](https://github.com/FORHU/fox-passport-republic-api/issues/240) (Phase 3 Progression & 9-Rank Ladder)
   - **Web App:**
     - Issue [#220](https://github.com/FORHU/fox-passport-republic-app/issues/220) (Phase 2 Citizen Wallet & Voucher Checkout)
     - Issue [#221](https://github.com/FORHU/fox-passport-republic-app/issues/221) (Phase 3 Ranks & Foxer Reputation)
   - **Mobile App:**
     - Issue [#326](https://github.com/FORHU/fox-passport-republic-mobile/issues/326) (Phase 2 Mobile Wallet & Coins Chip)
     - Issue [#327](https://github.com/FORHU/fox-passport-republic-mobile/issues/327) (Phase 3 Ranks & Space Progression)
4. For frontend developers (Web & Mobile): You can start UI scaffolding, screen layout, mock models, and SVG badge integration (`requirements/img/badges/`) immediately based on the design canvas and spec.
5. When picking up an issue, self-assign yourself on GitHub Board #29, move the item to `In progress`, and start work on a dedicated branch from `origin/staging` using `/start-task`.
6. Add your GitHub login to `applied_by` at the top of this file.

## Done when

You have reviewed the updated specification, know your repository's work items on Board #29, and your login is in `applied_by`.
