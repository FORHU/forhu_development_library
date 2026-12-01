---
title: API Flow Suggestions (api#537) - owner consent, Investor is a Provider, funding requests
status: active     # active until State is done, then archived
updated: 2026-12-01
created_by: Luwijiiiiiiii
updated_by: []
owner: Luwijiiiiiiii
---

# API Flow Suggestions (api#537): owner consent, Investor is a Provider, funding requests

## Status and resume point

- **State:** in progress (implemented and committed locally; DB-backed tests not run locally)
- **Done so far:**
  - Proposal studied and checked in code; epic api#537 created (board In progress, Size XL); decisions recorded: option B, Investor needs Provider first, block new Investor + Venue/Event Foxer mixes only, revenue shares pause until the owner accepts, funding requests open to every Investor (Luwijiiiiiiii, 2026-12-01).
  - Phase 1, owner consent: `ownerAcceptedAt`/`ownerAcceptedById`, `resolveInvestorSplit` counts only accepted investments, `GET /v1/investments/incoming`, `PATCH /:id/accept|decline`, proposals carry `revenueSharePercent` (Luwijiiiiiiii, 2026-12-01).
  - Phase 2, Investor is a Provider: `src/utils/partner-role-rules.ts`, checks in apply, approval, admin role edits and becoming a host; migration gives investors `providerFoxer` and adds `users_investor_is_provider`; rule 2 enforced in code only (a CHECK, even NOT VALID, blocks every update of an existing mixed row); ADR 0013 supersedes ADR 0012; `CONTEXT.md` updated (Luwijiiiiiiii, 2026-12-01).
  - Phase 4, funding requests: `funding_requests` table, `/v1/funding-requests` (create, open, mine, one, close); proposals answer a request for its Event and notify the Event Foxer (Luwijiiiiiiii, 2026-12-01).
  - Committed locally as `5553fa2` on `feat/537-api-flow-suggestions` (not pushed) (Luwijiiiiiiii, 2026-12-01).
  - Checks: lint pass (6 pre-existing warnings in `venue.controller.ts`), validate pass, validate:rbac pass, build pass, all no-DB unit tests pass; DB-backed tests blocked locally (Docker Desktop off: Postgres 5433 and Redis 6378 unreachable) (Luwijiiiiiiii, 2026-12-01).
  - Tested against the local API: phases 1, 2 and 4 pass the manual checklist (owner consent, payout split, role rules, funding requests); fixes found while testing were made on the stacked `feat/527-coordinator-provider-specialty` branch and belong with this work too (see [coordinator-provider-specialty](../../../../tasks/Luwijiiiiiiii/coordinator-provider-specialty.md)) (Luwijiiiiiiii, 2026-12-01).
- **Next steps:**
  1. Finish frontend testing with Luwijiiiiiiii (blocked on the `investor@example.com` web sign-in problem); create and migrate the test DB (`foxpassportrepublic_test`) and run the DB tests, or rely on CI.
  2. `/code-reviewer`, push, PR to `staging` ("Part of #537"), CI green, card to Dev - Done; do not merge.
  3. Follow-ups: owner accept screen and funding-request screens in the web and Partners apps; settle existing investor + Venue/Event Foxer accounts, then add rule 2's constraint.
- **Working branches:** library: `docs/Luwijiiiiiiii-foxpassport-workspace` (pull request: none); `fox-passport-republic-api`: `feat/537-api-flow-suggestions` (commit `5553fa2`, clean); phase 3 stacked on it as `feat/527-coordinator-provider-specialty`
- **PR mode:** `auto` (visibility: `ready`; inherits from the project README)
- **Issues:** `fox-passport-republic-api#537` (https://github.com/FORHU/fox-passport-republic-api/issues/537), board status `In progress`
- **Blockers and open questions:** existing revenue shares stop paying until owners accept, and owners have no screen yet.
- **Last verified:** 2026-12-01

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
