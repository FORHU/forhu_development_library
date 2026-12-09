---
title: Admin payout hold for fraud or compliance (api#609)
status: archived     # active until State is done, then archived
updated: 2026-12-09
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Admin payout hold for fraud or compliance (api#609)

## Status and resume point

- **State:** done (api#625 and app#504 merged into `staging` 2026-12-09; app#504's parity check passed after api#625; api#609 closed)
- **Done so far:**
  - Traced every transfer path on `staging` `7b540a87`: all go through `PayoutSvc.attemptTransfer` (rmValdez, 2026-12-08).
  - Decisions approved by rmValdez (2026-12-08): separate hold table; payout records unchanged; payee sees "On hold"; no notifications; any authorized admin releases; place and release audited. Clarified: at most one active hold per payout and per account; a payout is sent only when neither applies; releasing an already-released hold is refused (409) and changes nothing.
  - Built on `feat/payout-holds`: `payout_holds` table (migration `20261208100000_payout_holds`, additive, CHECKs + partial unique indexes), gate in `attemptTransfer` before any write, idempotent release that re-sends freed payouts via `fireTransfer`, admin retry refused while held, audit entries, `payouts:hold` for `admin` only, payee `onHold`, admin `hold` info, 5 admin routes. Mid-way, `prisma format` reformatted 8 unrelated schema files; reverted, only the intended 37 lines kept.
  - Verified: `tests/payout.holds.spec.ts` 14/14 (3 fail with the gate removed); migration applied to the local test DB, `migrate diff` empty, CHECKs and partial indexes present; full `pnpm test` 4,044 passed, 0 failed, 9 skipped, `auth.session-replace.spec.ts` not run (needs Redis on `localhost:6378`, not running here; branch touches no auth/session/Redis code); validate, rbac, lint (0 errors), build passed. [PR api#625](https://github.com/FORHU/fox-passport-republic-api/pull/625) (`Closes #609`) (rmValdez, 2026-12-08).
  - Web parity companion: `payouts:hold` added to the web `PERMISSIONS`; parity test vs this branch 18/18; `pnpm test` 1,668 passed; validate passed. [PR app#504](https://github.com/FORHU/fox-passport-republic-app/pull/504) (rmValdez, 2026-12-08).
- **Next steps:**
  1. Migration reaches dev with the next `staging` → `main` release (`prisma migrate deploy`).
  2. Follow-ups (not in this task): admin web screens to place/release holds; "On hold" label in payee payout lists (web, mobile).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `feat/payout-holds`, pushed, clean; `fox-passport-republic-app`: `chore/payouts-hold-permission`, pushed, clean.
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#609` (https://github.com/FORHU/fox-passport-republic-api/issues/609), closed (merged to staging).
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-09

## Affected repositories

- `fox-passport-republic-api` (admin and payee screens: later follow-ups in app and mobile)

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/rmValdez/2026-12-08-payout-holds/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/rmValdez/2026-12-08-payout-holds/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/rmValdez/2026-12-08-payout-holds/diagrams.md)
