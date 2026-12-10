---
title: Supplier decline on web (reason, note, block the day)
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Supplier decline on web (reason, note, block the day)

## Status and resume point

- **State:** done (merged into `staging`: `app#474` (2026-12-04); archived by rmValdez, 2026-12-10)
- **Done so far:** confirmed the web has no decline reason, note or day block, and the API supports all of it without changes (architecture §2). Branched from the latest `origin/staging` (`40f09cb7`). Implemented the decline dialog (reason, note, venue day block) on the marketplace requests page for both reject and decline, and the reason and note on the host's booked-event page and needs-attention alert; tests added; `/code-reviewer` passed with no blockers. Fixed `canDeclineBooked` to allow a booked line with no booking attached (parity with the API and mobile; the decline seed's Anniversary Dinner needs it); added the manual test guide as deliverables §4 (As3l, 2026-12-04).
- **Done so far (cont.):** committed `77c921b7`, pushed, opened [app#474](https://github.com/FORHU/fox-passport-republic-app/pull/474) to `staging` on request, before the browser check (As3l, 2026-12-04).
- **Next steps:** 1. Manual browser check: follow [deliverables §4](../../../../deliverables/As3l/2026-12-04-supplier-decline-reason-web/deliverables.md#4-manual-browser-test). 2. Lead review and merge of app#474 (manual). 3. Mark done once merged into `staging`.
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `feat/supplier-decline-reason` (pushed), clean
- **Pull request:** [app#474](https://github.com/FORHU/fox-passport-republic-app/pull/474), Open (awaiting review), CI "Lint, Build & Test" passed
- **PR mode:** `auto` (visibility: `ready`), inherited from the project README
- **Issues:** none (the developer chose not to create one); API side api#476, mobile side mobile#511 and mobile#513
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

When a venue or Provider declines a request or leaves a booked event on the web, ask why (four reasons, optional note, required for "Something else"), let a venue block the day in the same step, and show the reason and note to the Event Foxer on the booked-event page.

## Affected repositories

- `fox-passport-republic-app`: `src/features/event/`, `src/shared/lib/eventEdit.ts`, `src/shared/types/eventEdit.ts`, `src/app/foxer/marketplace-requests/`

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/As3l/2026-12-04-supplier-decline-reason-web/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/As3l/2026-12-04-supplier-decline-reason-web/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/As3l/2026-12-04-supplier-decline-reason-web/diagrams.md)

## Requirements

- **In scope:** decline dialog on the marketplace requests page (reject and decline); venue day block; reason and note on the host's booked-event page.
- **Out of scope:** API changes; mobile.

## Acceptance criteria

See [deliverables.md §3](../../../../deliverables/As3l/2026-12-04-supplier-decline-reason-web/deliverables.md#3-acceptance-criteria).

## Testing requirements

New feature with a shared API helper change: all five checks (`pnpm validate`, `pnpm lint`/ESLint, `pnpm type-check`, `pnpm test`, `pnpm build`).

## QA outcomes

- New tests: `reviewLineItem.test.ts` 4, `SupplierDeclineDialog.test.tsx` 7, `NeedsAttentionSection.test.tsx` 2; `ProviderMarketplaceRequestsClient.test.tsx` rewritten (7, including Decline with no booking attached), `BookedSuppliersPanel.test.tsx` +1 (8 total): **passed**.
- `pnpm validate`: **passed**. `pnpm type-check`: **passed**. `pnpm build`: **passed**.
- ESLint on the changed folders: **passed**, 0 errors; 7 `label-has-associated-control` warnings in `event-builder/` are **pre-existing** (files not touched).
- `pnpm test`: 1515/1516. The one failure, `src/__tests__/data/permissions.test.ts`, is **pre-existing (environment)**: it compares against the local API clone, which is on `chore/jz-testing` (has `rewards:manage`), not `staging`; this change doesn't touch permissions.
- `/code-reviewer`: pass, no blockers. Not fixed: the dialog unmounts on close (no exit animation); a missing reason shows "Pick a reason." instead of a disabled button.
- Manual browser check: **pending**.

## Permanent documentation updated

- none yet
