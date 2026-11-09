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
- **Next steps:**
  1. **Physical Phone Verification (`FORHU/mapanytime-market-app#71`)**:
     - Test on physical device (`RMX3231`) using `dual@example.com` / `Password123!`.
     - Verify runtime hardening (#70) and Map Pin → Storefront discovery flow (`StoreFloatingCard` distance badge `X.X km away`, tap to open storefront, select product, add to cart), then close Issue #71 on Board #32.
  2. **Board #32 & Documentation Hygiene**:
     - Update closed/merged issues on Project Board #32 (`api#124`, `#128`, `#130`, `#170`, `#172`, `#174`, `#176`, `#178`, `#180`, `#182`, `#184`, `app#72`, `#76`, `#82`) to `Done` and close empty test issue `api#113`.
     - Update `CLAUDE.md` in all 3 repositories to reference FORHU Project #32 (instead of closed boards #23/#24/#25) and check off completed P0–P3 items in `mapanytime-api/docs/specs/MASTER_EXECUTION_PLAN.md` (§50–§54).
  3. **Production Pre-Deploy & Infrastructure Verification (`FORHU/mapanytime-api#115`, `#116`, `#134`)**:
     - Configure production AWS SNS + SQS event bus (`api#134`) and SSM role / `/mapanytime/production/env` Parameter Store (`api#115`).
     - Confirm production S3 bucket isolation (verify `forhu-marketplace-dev` is not shared with production) and delete stale `/home/ec2-user/mapanytime-api*.env` files on the host.
     - Run pre-deploy checks per `infra/README.md` (`F113` worker health check verification) and execute production rollout (`api#116`).
  4. **Phase 4 (P4) Post-Launch Product & Admin Features (`MASTER_EXECUTION_PLAN.md` §51, §54)**:
     - **Reviews (`CAT-6`)**: Product reviews and store reviews end-to-end.
     - **Wishlist (`CAT-7`)**: Buyer product/store wishlist completion.
     - **Push Notifications (`NTF-4`)**: Mobile push notification dispatcher wiring.
     - **Admin & Financial Observability**: Privileged action audit logging consumer (`ID-6`), payment reconciliation dashboard, settlement dashboard, and payout dashboard (`FIN-1`–`FIN-3`).
- **Working branches:**
  - Library: `docs/rmValdez-mapanytime-workspace`
  - `mapanytime-api`: `staging` @ `44d2e4f` (clean)
  - `mapanytime-market-web`: `staging` @ `93d02e9` (clean)
  - `mapanytime-market-app`: `staging` @ `99e94bd` (clean)
- **Issues:**
  - Tracked on [FORHU Project #32 ("MapAnytime")](https://github.com/orgs/FORHU/projects/32):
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

- **2026-10-27 baseline (`staging`):**
  - `mapanytime-api` (`44d2e4f`): 85+ suites passing, `tsc`, ESLint, and Prettier clean.
  - `mapanytime-market-web` (`93d02e9`): `tsc`, ESLint, and Next.js build clean.
  - `mapanytime-market-app` (`99e94bd`): `flutter analyze` 0 errors, 227 tests passing.

## Known limitations

- Cash-on-pickup orders that a seller never accepts have their stock reservation released at `pickupAt + 2h` by the reservation TTL sweeper, but the order row itself remains `PENDING` (F108 note).
- Staging email queue consumer is wired to SQS, but no mail provider is configured on staging yet (#135).

## Permanent documentation updated

- [`workspace_knowledge/forhu/mapanytime/README.md`](../../README.md)
- [`repositories/mapanytime-api/README.md`](../../repositories/mapanytime-api/README.md)
- [`repositories/mapanytime-market-web/README.md`](../../repositories/mapanytime-market-web/README.md)
- [`repositories/mapanytime-market-app/README.md`](../../repositories/mapanytime-market-app/README.md)
