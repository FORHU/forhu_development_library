---
title: Gear & Service Studio draft without price (app#324)
status: active
updated: 2026-12-10
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Gear & Service Studio draft without price (app#324)

## Status and resume point

- **State:** in progress (PRs open to `staging`, CI green on both: [api#648](https://github.com/FORHU/fox-passport-republic-api/pull/648), [app#522](https://github.com/FORHU/fox-passport-republic-app/pull/522); awaiting manual merge)
- **Done so far:**
  - Confirmed [app#324](https://github.com/FORHU/fox-passport-republic-app/issues/324) was still live on `origin/staging` (`useInventoryBuilder.ts:259` and `useServicesBuilder.ts:195` defaulted empty draft price to `1`, and `useServicesBuilder.ts` sent `city: "N/A"`, `country: "PH"`).
  - Created `fix/draft-no-price` from `origin/staging` in `fox-passport-republic-api` (`83015a6`) and `fox-passport-republic-app` (`508cb9ad`); deliverables package written. (rmValdez, 2026-12-10)
  - Implemented API (`3cc7008`, `f39d856`, [PR api#648](https://github.com/FORHU/fox-passport-republic-api/pull/648)) and Web (`3183b89f`, [PR app#522](https://github.com/FORHU/fox-passport-republic-app/pull/522)): drafts save at `price: 0` with no fabricated `city`/`country`, show `"No price yet"`, and publishing enforces `price > 0` while off-market status transitions (`draft`, `paused`, `archived`, `rejected`) remain unblocked. GitHub CI `Lint, Build & Test` passed on both (`api#648` 5m13s + Vercel pass; `app#522` 4m52s). (rmValdez, 2026-12-10)
- **Next steps:**
  1. Owner reviews and merges [api#648](https://github.com/FORHU/fox-passport-republic-api/pull/648) first, then [app#522](https://github.com/FORHU/fox-passport-republic-app/pull/522) into `staging`.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `fix/draft-no-price`; `fox-passport-republic-app`: `fix/draft-no-price`.
- **PR mode:** `auto` (visibility: `ready`, from project README)
- **Issues:** `fox-passport-republic-app#324` (https://github.com/FORHU/fox-passport-republic-app/issues/324)
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

Stop Gear and Service drafts without a price from being saved at `price: 1` (and stop Service drafts from fabricating `city: "N/A"` and `country: "PH"`), display `"No price yet"` for unpriced drafts, and enforce positive price (and location for services) on publish in both API and Web.

## Affected repositories

- `fox-passport-republic-api`
- `fox-passport-republic-app`

## Deliverables & Architecture Reference

- **Architecture:** [architecture.md](../../deliverables/rmValdez/2026-12-10-draft-no-price/architecture.md)
- **Execution Plan:** [deliverables.md](../../deliverables/rmValdez/2026-12-10-draft-no-price/deliverables.md)
- **Visual Diagrams & Guide:** [diagrams.md](../../deliverables/rmValdez/2026-12-10-draft-no-price/diagrams.md)
