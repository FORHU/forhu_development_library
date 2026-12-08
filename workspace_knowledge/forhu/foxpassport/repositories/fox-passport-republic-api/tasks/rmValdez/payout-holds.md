---
title: Admin payout hold for fraud or compliance (api#609)
status: active     # active until State is done, then archived
updated: 2026-12-08
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Admin payout hold for fraud or compliance (api#609)

## Status and resume point

- **State:** in progress (PRs api#625 and app#504 open to `staging`; awaiting CI and review)
- **Done so far:**
  - Traced every transfer path on `staging` `7b540a87`: all go through `PayoutSvc.attemptTransfer` (rmValdez, 2026-12-08).
  - Decisions approved by rmValdez (2026-12-08): separate hold table; payout records unchanged; payee sees "On hold"; no notifications; any authorized admin releases; place and release audited. Clarified: at most one active hold per payout and per account; a payout is sent only when neither applies; releasing an already-released hold is refused (409) and changes nothing.
  - Built on `feat/payout-holds`: `payout_holds` table (migration `20261208100000_payout_holds`, additive, CHECKs + partial unique indexes), gate in `attemptTransfer` before any write, idempotent release that re-sends freed payouts via `fireTransfer`, admin retry refused while held, audit entries, `payouts:hold` for `admin` only, payee `onHold`, admin `hold` info, 5 admin routes. Mid-way, `prisma format` reformatted 8 unrelated schema files; reverted, only the intended 37 lines kept.
  - Verified: `tests/payout.holds.spec.ts` 14/14 (3 fail with the gate removed); migration applied to the local test DB, `migrate diff` empty, CHECKs and partial indexes present; full `pnpm test` 4,044 passed, 0 failed, 9 skipped, `auth.session-replace.spec.ts` not run (needs Redis on `localhost:6378`, not running here; branch touches no auth/session/Redis code); validate, rbac, lint (0 errors), build passed. [PR api#625](https://github.com/FORHU/fox-passport-republic-api/pull/625) (`Closes #609`) (rmValdez, 2026-12-08).
  - Web parity companion: `payouts:hold` added to the web `PERMISSIONS`; parity test vs this branch 18/18; `pnpm test` 1,668 passed; validate passed. [PR app#504](https://github.com/FORHU/fox-passport-republic-app/pull/504) (rmValdez, 2026-12-08).
- **Next steps:**
  1. CI checked (2026-12-08): api#625 `Lint, Build & Test` passed (full suite with Redis, which couldn't run locally). app#504 failed only the parity test ("same names, same order": `payouts:hold` not yet on the API's `staging`); 228 other test files passed, as expected.
  2. Merge api#625, then re-run app#504's CI and merge it (manual).
  3. Migration reaches dev with the next release (`prisma migrate deploy`).
  4. Follow-ups: admin web screens to place/release holds; "On hold" label in payee payout lists (web, mobile).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `feat/payout-holds`, pushed, clean; `fox-passport-republic-app`: `chore/payouts-hold-permission`, pushed, clean.
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#609` (https://github.com/FORHU/fox-passport-republic-api/issues/609), board status `In progress`.
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-08

## Affected repositories

- `fox-passport-republic-api` (admin and payee screens: later follow-ups in app and mobile)

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/rmValdez/2026-12-08-payout-holds/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/rmValdez/2026-12-08-payout-holds/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/rmValdez/2026-12-08-payout-holds/diagrams.md)
