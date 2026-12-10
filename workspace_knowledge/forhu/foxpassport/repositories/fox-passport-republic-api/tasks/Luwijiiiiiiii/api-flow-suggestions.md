---
title: API Flow Suggestions (api#537) - owner consent, Investor is a Provider, funding requests
status: archived     # active until State is done, then archived
updated: 2026-12-10
created_by: Luwijiiiiiiii
updated_by: [rmValdez]
owner: Luwijiiiiiiii
---

# API Flow Suggestions (api#537): owner consent, Investor is a Provider, funding requests

## Status and resume point

- **State:** done (Phases 1–4 merged into `staging` via `api#564`, `app#454`, `mobile#567` on 2026-12-02; follow-ups handed over to `rmValdez` in `tasks/rmValdez/api-flow-suggestions-followups.md`; archived by rmValdez, 2026-12-10)
- **Done so far:**
  - Proposal studied and checked in code; epic api#537 created (board In progress, Size XL); decisions recorded: option B, Investor needs Provider first, block new Investor + Venue/Event Foxer mixes only, revenue shares pause until the owner accepts, funding requests open to every Investor (Luwijiiiiiiii, 2026-12-01).
  - Phase 1, owner consent: `ownerAcceptedAt`/`ownerAcceptedById`, `resolveInvestorSplit` counts only accepted investments, `GET /v1/investments/incoming`, `PATCH /:id/accept|decline`, proposals carry `revenueSharePercent` (Luwijiiiiiiii, 2026-12-01).
  - Phase 2, Investor is a Provider: `src/utils/partner-role-rules.ts`, checks in apply, approval, admin role edits and becoming a host; migration gives investors `providerFoxer` and adds `users_investor_is_provider`; rule 2 enforced in code only (a CHECK, even NOT VALID, blocks every update of an existing mixed row); ADR 0013 supersedes ADR 0012; `CONTEXT.md` updated (Luwijiiiiiiii, 2026-12-01).
  - Phase 4, funding requests: `funding_requests` table, `/v1/funding-requests` (create, open, mine, one, close); proposals answer a request for its Event and notify the Event Foxer (Luwijiiiiiiii, 2026-12-01).
  - Committed locally as `5553fa2` on `feat/537-api-flow-suggestions` (not pushed) (Luwijiiiiiiii, 2026-12-01).
  - Checks: lint pass (6 pre-existing warnings in `venue.controller.ts`), validate pass, validate:rbac pass, build pass, all no-DB unit tests pass; DB-backed tests blocked locally (Docker Desktop off: Postgres 5433 and Redis 6378 unreachable) (Luwijiiiiiiii, 2026-12-01).
  - Tested against the local API: phases 1, 2 and 4 pass the manual checklist (owner consent, payout split, role rules, funding requests); fixes found while testing were made on the stacked `feat/527-coordinator-provider-specialty` branch and belong with this work too (see [coordinator-provider-specialty](../../../../tasks/Luwijiiiiiiii/coordinator-provider-specialty.md)) (Luwijiiiiiiii, 2026-12-01).
  - Full API suite against `foxpassportrepublic_test` (all migrations applied, incl. the 4 new ones) on `feat/527-coordinator-provider-specialty`: 3,518 of 3,519 tests pass, 256 of 257 files; the one failure (`password-policy.spec.ts`, "refuses sign-up without a special character") timed out at 15 s under full-suite load and passes alone (14/14); the new owner-consent, funding-request, partnership, payout-split and role-rule integration tests pass (Luwijiiiiiiii, 2026-12-02).
  - Shipped together with #527 on `feat/527-coordinator-provider-specialty` (includes `5553fa2`): API PR #564 ("Part of #537"), web app#454, mobile mobile#567; CI green on all three; not merged (Luwijiiiiiiii, 2026-12-02).
- **Next steps:**
  1. Wait for review and merge of api#564, app#454, mobile#567 (owner merges, API first).
  2. Follow-ups on #537: rule 2 CHECK constraint after settling existing Investor + Venue/Event Foxer accounts; decide what an Investor application must include; owner-consent and funding-request screens in the Partners app; product questions (owner can't revoke an accepted share; Coordinator application for existing Providers only).
- **Working branches:** library: `docs/Luwijiiiiiiii-foxpassport-workspace` (pull request: FORHU/forhu_development_library#191 to `staging`, CI green, not merged); `fox-passport-republic-api`: `feat/527-coordinator-provider-specialty` (pushed, PR #564; `feat/537-api-flow-suggestions` local only, its commit is included)
- **PR mode:** `auto` (visibility: `ready`; inherits from the project README)
- **Issues:** `fox-passport-republic-api#537` (https://github.com/FORHU/fox-passport-republic-api/issues/537), board status `Dev - Done` (2026-12-02), open for follow-ups
- **Blockers and open questions:** existing revenue shares stop paying until owners accept, and owners have no screen yet.
- **Last verified:** 2026-12-10

## Objective

Apply the Partners Role Model proposal in the API: owners consent before any investor revenue
share, an Investor is a Provider that can't also be a Venue or Event Foxer, and Event Foxers can
ask every Investor for funds or services. Phase 3 (Event Coordinator as a Provider specialty) is
api#527, tracked in [coordinator-provider-specialty](../../../../tasks/Luwijiiiiiiii/coordinator-provider-specialty.md).

## Affected repositories

- `fox-passport-republic-api`: schema (3 migrations), investment, partnership, payout, role-request, admin, users, funding-request modules; ADR 0013; `CONTEXT.md`.

## Deliverables & Architecture Reference

Phase 1: [architecture.md](../../deliverables/Luwijiiiiiiii/2026-12-01-investment-owner-consent/architecture.md) ·
[deliverables.md](../../deliverables/Luwijiiiiiiii/2026-12-01-investment-owner-consent/deliverables.md) ·
[diagrams.md](../../deliverables/Luwijiiiiiiii/2026-12-01-investment-owner-consent/diagrams.md).
Proposed schema: "Partners Proposed Database" page. Phases 2 and 4 follow ADR 0013 and the epic's checklist.

## Requirements

Partners Role Model proposal (changes 1, 3, 4, 5); epic api#537.

## Acceptance criteria

As on api#537 for phases 1, 2 and 4.

## Testing requirements

`pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`. New: `payout.investor-split.spec.ts`, `partner-role-rules.spec.ts`, `funding-request.service.spec.ts`, `investment-owner-consent.integration.test.ts`, `funding-request.integration.test.ts`; updated partnership, role-assignment and retired-roles tests.

## Dependencies and open questions

Phase 3 (api#527) stacks on this branch.

## Implementation notes

- Migrations: `20261201100000_investment_owner_consent`, `20261201110000_investor_is_provider`, `20261201120000_funding_requests`; each generated by schema diff and reviewed.
- Seeded `investor@example.com` now also holds `providerFoxer`.

## QA outcomes

## Known limitations

- Existing revenue shares pause until accepted (intended).
- Investors who already held Venue/Event Foxer keep both until settled.

## Permanent documentation updated

API ADR 0013 (new), ADR 0012 (superseded), `CONTEXT.md`.
