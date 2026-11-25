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
  - Completed [`product-and-store-reviews.md`](../repositories/mapanytime-market-app/tasks/rmValdez/product-and-store-reviews.md): wired `/v1/reviews` (`CAT-6` product reviews & `STO-6` store reviews) into `ProductDetailPage` and `StorefrontPage` in `mapanytime-market-app` with unit tests; [PR #85](https://github.com/FORHU/mapanytime-market-app/pull/85) merged into `staging` (rmValdez, 2026-11-09).
  - Completed [`admin-invitations-ui.md`](../../repositories/mapanytime-market-web/tasks/rmValdez/admin-invitations-ui.md): implemented Admin Invitations client, modal, table with revoke action, public onboarding `/accept-invite`, bypass of `AdminAuthGate`; [PR #107](https://github.com/FORHU/mapanytime-market-web/pull/107) merged into `staging` (`MA-1`) (rmValdez, 2026-11-10).
  - Completed Admin Finance Settlement Overview & Endpoints: backend `GET /api/v1/settlements/admin/summary` & `sellers` ([api PR #195](https://github.com/FORHU/mapanytime-api/pull/195) merged) and frontend seller balances overview ([web PR #112](https://github.com/FORHU/mapanytime-market-web/pull/112) merged) (`MA-2`, `MA-3`) (rmValdez, 2026-11-11).
  - Completed Recruiter Agent Commission Review: backend payout review and rejection endpoints ([api PR #196](https://github.com/FORHU/mapanytime-api/pull/196) merged) and frontend review console in `/admin/finance` ([web PR #113](https://github.com/FORHU/mapanytime-market-web/pull/113) merged) (`MA-4`, `MA-5`) (rmValdez, 2026-11-11).
  - Completed Platform Activity & Security Audit Logging: backend query route and coverage ([api PR #197](https://github.com/FORHU/mapanytime-api/pull/197) merged) and frontend viewer console under `/admin/audit-logs` ([web PR #114](https://github.com/FORHU/mapanytime-market-web/pull/114) merged) (`MA-10`, `MA-11`) (rmValdez, 2026-11-12).
  - Completed Production Pre-Deploy & Cloud Infrastructure: environment-scoped runtime policies (`ec2-app-runtime-policy-staging.json`, `ec2-app-runtime-policy-production.json`), S3 bucket isolation (`forhu-marketplace-prod`), event bus topology (`production-mapanytime-*`), worker nodemon fix documentation, and canonical launch checklist [`docs/specs/PRODUCTION_LAUNCH_CHECKLIST.md`](https://github.com/FORHU/mapanytime-api/blob/staging/docs/specs/PRODUCTION_LAUNCH_CHECKLIST.md); [api PR #198](https://github.com/FORHU/mapanytime-api/pull/198) merged into `staging` (`MA-12`–`MA-15`) (rmValdez, 2026-11-13).
  - Completed Physical Device QA & Runtime Hardening: verified on Realme `RMX3231` (Android 11, API 30), validated Mapbox OpenGL rendering (`MA-6`), storefront catalog navigation (`MA-7`), customer reviews widget (`MA-8`), and background GPS lifecycle teardown (`MA-9`, #71); 230/230 Flutter unit/widget tests passing 100% green; issues #71, #86, #87, #88, #89 closed and moved to `Done` on Board #32 (rmValdez, 2026-11-25).
  - Completed Track B - Feature 1: AWS SES Direct SDK Transporter (`feat/aws-ses-mailer`), eliminating static SMTP password dependence in cloud environments via EC2 IAM instance role credential provider chain; 19/19 tests passing; [api PR #200](https://github.com/FORHU/mapanytime-api/pull/200) open to `staging` (`Closes #199`) (rmValdez, 2026-11-25).
  - Completed Track B - Feature 2: Driver Location History & Route Trail API (`feat/driver-location-history`), introducing 24-hour Redis sorted set breadcrumb caching and authenticated `GET /api/v1/mobility/vehicles/:id/trail` with time-range filtering and RBAC; 47/47 mobility tests passing; [api PR #202](https://github.com/FORHU/mapanytime-api/pull/202) open to `staging` (`Closes #201`) (rmValdez, 2026-11-25).
- **Next steps:**
  1. **Track B — Feature 3: Web Admin Realtime God's Eye Vehicle Map Overlay (`mapanytime-market-web`)**:
     - Connect to backend Socket.IO vehicle tracking gateway and render real-time vehicle markers, direction headings, and breadcrumb trails on the Mapbox admin console.
- **Working branches:**
  - Library: `docs/rmValdez-mapanytime-workspace` (clean, synchronized with `staging`)
  - `mapanytime-api`: `feat/driver-location-history` (clean, PR #202 open)
  - `mapanytime-market-web`: `staging` (`f8370f4`, clean)
  - `mapanytime-market-app`: `staging` (`5ffc8cf`, clean)
- **Issues:**
  - Tracked on [FORHU Project #32 ("MapAnytime")](https://github.com/orgs/FORHU/projects/32):
    - `FORHU/mapanytime-api#199` (In progress, PR #200)
    - `FORHU/mapanytime-api#201` (In progress, PR #202)
- **Blockers and open questions:** None.
- **Last verified:** 2026-11-25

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
