---
title: MapAnytime open items and operational readiness
status: active
updated: 2026-11-09
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# MapAnytime open items and operational readiness

Saved as `workspace_knowledge/forhu/mapanytime/tasks/rmValdez/open-items.md`. Consolidates the open tasks, verification items, and Phase 4 (P4) roadmap carried over from the legacy `marketPlace/` workspace (`mapanytime-api/docs/specs/NEXT-SESSION.md`, `MASTER_EXECUTION_PLAN.md`, `OPEN-FLAGS.md`) and FORHU Project Board #32 ("MapAnytime").

## Status and resume point

- **State:** in progress
- **Done so far:**
  - Completed Phases 1–4 (P0–P3) across `mapanytime-api`, `mapanytime-market-web`, and `mapanytime-market-app` on `staging`: Pricing Engine single source of truth, Stripe + Xendit + PayMongo multi-gateway payments with failover & reconciliation sweeper (PRs #165–#167, #177), Better Auth migration (#123), SNS+SQS event bus (#127), Redis distributed rate limiting & client 429 cooldown, buyer loyalty rewards, seller incentive campaigns (#171), agent recruiter commissions (#173), in-app notification feed (#175), admin invitation flow (#179), analytics session deduplication & daily rollups (#158, #181), cron hygiene (#183), staging/prod container isolation (#185), web pricing-engine admin screens (#99), and mobile Map Pin → Storefront flow (#83) (rmValdez, 2026-10-27).
  - Onboarded `mapanytime` into `mapanytime_library`, cloned `mapanytime-api`, `mapanytime-market-web`, and `mapanytime-market-app` into `active_workspace/`, evaluated legacy `C:\Users\devrm\Documents\GitHub\marketPlace`, and documented repository guides and current state (rmValdez, 2026-11-09).
  - Completed [`board-32-and-spec-alignment.md`](board-32-and-spec-alignment.md): moved 14 already-merged issues on Project Board #32 to `Done`, updated `CLAUDE.md` in all 3 repositories to reference FORHU Project #32, synced `MASTER_EXECUTION_PLAN.md` and `REQUIREMENTS.md` with code-verified statuses, and opened CI-passing PRs [`FORHU/mapanytime-api#187`](https://github.com/FORHU/mapanytime-api/pull/187) and [`FORHU/mapanytime-market-web#105`](https://github.com/FORHU/mapanytime-market-web/pull/105) targeting `staging` (rmValdez, 2026-11-09).
  - Completed [`product-and-store-reviews.md`](../repositories/mapanytime-market-app/tasks/rmValdez/product-and-store-reviews.md): wired `/v1/reviews` (`CAT-6` product reviews & `STO-6` store reviews) into `ProductDetailPage` and `StorefrontPage` in `mapanytime-market-app` with unit tests, and opened CI-passing PR [`FORHU/mapanytime-market-app#85`](https://github.com/FORHU/mapanytime-market-app/pull/85) targeting `staging` (rmValdez, 2026-11-09).
  - Completed [`admin-invitations-ui.md`](../../repositories/mapanytime-market-web/tasks/rmValdez/admin-invitations-ui.md): implemented Admin Invitations client, modal, table with revoke action, public onboarding `/accept-invite`, bypass of `AdminAuthGate`, 374 unit tests passing, and opened CI-passing PR [`FORHU/mapanytime-market-web#107`](https://github.com/FORHU/mapanytime-market-web/pull/107) targeting `staging` (`Closes #106`) (rmValdez, 2026-11-10).
- **Next steps:**
  1. **Financial Settlements & Agent Payouts Oversight (`FIN-1`–`FIN-3`, `AGT-4` in `mapanytime-market-web` / `mapanytime-api`)**:
     - Expose admin settlement/payout/agent-payout management and audit log inspection in `mapanytime-market-web`.
  2. **Physical Phone Verification (`FORHU/mapanytime-market-app#71`)**:
     - Connect physical device (`RMX3231`), log in with `dual@example.com` / `Password123!`, verify runtime hardening (#70) and Map Pin → Storefront flow (`StoreFloatingCard` distance badge + tap to open storefront), and close Issue #71 on Board #32.
  3. **Production Pre-Deploy & Infrastructure Verification (`FORHU/mapanytime-api#115`, `#116`, `#134`)**:
     - Configure production AWS SNS + SQS event bus (`api#134`) and SSM role / `/mapanytime/production/env` Parameter Store (`api#115`), verify S3 bucket isolation, and run production deploy (`api#116`).
- **Working branches:**
  - Library: `docs/rmValdez-mapanytime-workspace` (auto-merged to `staging`)
  - `mapanytime-api`: `docs/board-32-and-spec-alignment` (`3735aa3`, clean; [PR #187](https://github.com/FORHU/mapanytime-api/pull/187) open to `staging`, CI passed)
  - `mapanytime-market-web`: `feat/admin-invitations-ui` (`cf80918`, clean; [PR #107](https://github.com/FORHU/mapanytime-market-web/pull/107) open to `staging`, CI passed)
  - `mapanytime-market-app`: `feat/product-and-store-reviews` (`8bc2d7d`, clean; [PR #85](https://github.com/FORHU/mapanytime-market-app/pull/85) open to `staging`, CI passed)
- **Issues:**
  - Tracked on [FORHU Project #32 ("MapAnytime")](https://github.com/orgs/FORHU/projects/32):
    - `FORHU/mapanytime-market-web#106` (`Done`, PR `#107` open to `staging`): Wire admin invitations flow into `/admin/users` and `/accept-invite` (`ID-5`)
    - `FORHU/mapanytime-api#186` (`Done`, PR `#187` open to `staging`): Align `CLAUDE.md` to FORHU Project #32 and sync completed statuses in `MASTER_EXECUTION_PLAN` & `REQUIREMENTS`
    - `FORHU/mapanytime-market-web#104` (`Done`, PR `#105` open to `staging`): Align `CLAUDE.md` to FORHU Project #32 ("MapAnytime")
    - `FORHU/mapanytime-market-app#84` (`Done`, PR `#85` open to `staging`): Wire product and store reviews into mobile app (`CAT-6`, `STO-6`)
    - `FORHU/mapanytime-market-app#71` (`To-Do`): Device check: runtime hardening (#70)
    - `FORHU/mapanytime-api#115` (`To-Do`): F113: pre-deploy checks before the first deploy with a working worker
    - `FORHU/mapanytime-api#116` (`To-Do`): Deploy staging to production (F107–F113)
    - `FORHU/mapanytime-api#134` (`To-Do`): AWS: create the SNS + SQS event bus for staging and production
    - `FORHU/mapanytime-api#135` (`To-Do` / blocked on decision): Choose a mail provider and configure it for staging and production
- **Blockers and open questions:**
  - Mail provider selection (`FORHU/mapanytime-api#135`) awaits owner decision.
  - Production S3 bucket name and AWS IAM/SSM configuration on the production host required before running `deploy-production.yml`.
- **Last verified:** 2026-11-09

## Objective

Track and execute the remaining verification, infrastructure pre-deploy, documentation alignment, and Phase 4 (P4) post-launch tasks for MapAnytime across `mapanytime-api`, `mapanytime-market-web`, and `mapanytime-market-app`.

## Affected repositories

- `mapanytime-api`: Production pre-deploy checks (#115, #116, #134), P4 backend endpoints/consumers, and canonical specs (`docs/specs/`).
- `mapanytime-market-web`: Seller/admin/agent web portal and P4 admin financial/audit dashboards.
- `mapanytime-market-app`: Physical device verification (#71) and P4 mobile buyer features (reviews, wishlist, push notifications).

## Requirements

Canonical specifications live in `mapanytime-api/docs/specs/`:
- [`MASTER_EXECUTION_PLAN.md`](../../../../active_workspace/mapanytime-api/docs/specs/MASTER_EXECUTION_PLAN.md)
- [`NEXT-SESSION.md`](../../../../active_workspace/mapanytime-api/docs/specs/NEXT-SESSION.md)
- [`OPEN-FLAGS.md`](../../../../active_workspace/mapanytime-api/docs/specs/OPEN-FLAGS.md)
- [`ECONOMIC_AND_PAYMENT_SYSTEM_IMPLEMENTATION_SPEC.md`](../../../../active_workspace/mapanytime-api/docs/specs/ECONOMIC_AND_PAYMENT_SYSTEM_IMPLEMENTATION_SPEC.md)
- [`STRIPE_PAYMENT_IMPLEMENTATION_PLAN.md`](../../../../active_workspace/mapanytime-api/docs/specs/STRIPE_PAYMENT_IMPLEMENTATION_PLAN.md)

- **In scope:** Device verification (#71), production pre-deploy & event-bus setup (#115, #116, #134), project board & spec checklist alignment, and Phase 4 (P4) features.
- **Out of scope:** Legacy `mapanytime-market-admin` repository (retired in web #87; pricing screens ported to `mapanytime-market-web` in PR #99).

## Acceptance criteria

- Physical device verification (#71) signed off and closed on Board #32.
- Pre-deploy checks (#115, #134) verified and production deployment (#116) executed when approved.
- Each P4 feature implemented on a dedicated task branch from `staging` with full CI validation passing before PR.

## Testing requirements

- `mapanytime-api`: `npm run format:check`, `npm run lint`, `npm run build`, `npm test`
- `mapanytime-market-web`: `pnpm lint`, `pnpm type-check`, `pnpm validate`, `pnpm test`, `pnpm build`
- `mapanytime-market-app`: `dart format --output=none --set-exit-if-changed .`, `flutter analyze`, `flutter test`

## Dependencies and open questions

- Mail provider choice (`mapanytime-api#135`).
- Production S3 bucket separation and SSM/OIDC setup (`infra/README.md`).

## Implementation notes

- All three repositories use `staging` as the default and integration branch; pushing to `mapanytime-api` `staging` automatically triggers `deploy-dev.yml`.
- Follow the strict **No Over-Engineering** rule: deliver minimal, direct solutions consistent with existing patterns and `PricingEngineService` as the single financial source of truth.

## QA outcomes

- **2026-11-09 (`docs/board-32-and-spec-alignment` & `feat/product-and-store-reviews`):**
  - `mapanytime-api` ([PR #187](https://github.com/FORHU/mapanytime-api/pull/187)): 107 unit suites / 1,169 tests passing, `tsc`, ESLint, Prettier, and GitHub Actions CI green.
  - `mapanytime-market-web` ([PR #105](https://github.com/FORHU/mapanytime-market-web/pull/105)): 38 test suites / 369 tests passing, `tsc`, ESLint, architecture validator, Next.js build, and GitHub Actions CI (`Build and Validate` + `Playwright E2E`) green.
  - `mapanytime-market-app` ([PR #85](https://github.com/FORHU/mapanytime-market-app/pull/85)): `dart format`, `flutter analyze` (0 issues), 230 unit/widget tests, and GitHub Actions CI green.

## Known limitations

- Cash-on-pickup orders that a seller never accepts have their stock reservation released at `pickupAt + 2h` by the reservation TTL sweeper, but the order row itself remains `PENDING` (F108 note).
- Staging email queue consumer is wired to SQS, but no mail provider is configured on staging yet (#135).

## Permanent documentation updated

- [`workspace_knowledge/forhu/mapanytime/README.md`](../../README.md)
- [`repositories/mapanytime-api/README.md`](../../repositories/mapanytime-api/README.md)
- [`repositories/mapanytime-market-web/README.md`](../../repositories/mapanytime-market-web/README.md)
- [`repositories/mapanytime-market-app/README.md`](../../repositories/mapanytime-market-app/README.md)
