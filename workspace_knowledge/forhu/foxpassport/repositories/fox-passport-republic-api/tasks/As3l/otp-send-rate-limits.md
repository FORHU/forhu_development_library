---
title: OTP send rate limits too tight on dev
status: archived     # active until State is done, then archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# OTP send rate limits too tight on dev

## Status and resume point

- **State:** done (merged into `staging`: `api#346` (2026-11-12); archived by rmValdez, 2026-12-10)
- **Done so far:**
  - Found why dev answers 429 on send-verification-otp and request-password-reset: one shared bucket of 5/hour per email and 10/hour per IP, counting successful sends; the 429 said "a few minutes" for an hour-long window. Better Auth's own 3-per-minute limit is a short burst guard, left as is. (As3l, 2026-11-12)
  - Opened api#344, board `In progress`. (As3l, 2026-11-12)
  - Split the limit into verify and reset buckets, 10/hour per email and 50/hour per IP each; 429 now says "try again in N minutes". Tests updated. `validate`, `validate:rbac`, `test` (2054 passed), `build` pass; changed files lint clean. (As3l, 2026-11-12)
  - Committed only the 4 task files, pushed `fix/otp-send-rate-limits`, opened PR #346 to `staging` (https://github.com/FORHU/fox-passport-republic-api/pull/346). (As3l, 2026-11-12)
  - PR #346 merged into `staging` (08:59 UTC); #344 closed, board `Dev - Done`. (As3l, 2026-11-12)
- **Next steps:**
  1. Owner: deliver `staging` → `main` so dev deploys (manual).
  2. On dev: 11 resends for one email → 429 "try again in N minutes"; a reset for that email still sends. Then mark done.
- **Working branches:** library: `docs/As3l-foxpassport-workspace`; `fox-passport-republic-api`: `fix/otp-send-rate-limits` from `origin/staging` (PR #346 merged into `staging`). The uncommitted `seed:republic-media` script and `prisma/seeder/republic-media.seeder.ts` rode along and are not part of this task (see [republic-media-seeder](republic-media-seeder.md)).
- **PR mode:** `auto` (default)
- **Issues:** `fox-passport-republic-api#344` (https://github.com/FORHU/fox-passport-republic-api/issues/344), closed (merged to staging), board status `Dev - Done`
- **Blockers and open questions:** reaching dev needs a staging → main delivery, which is the owner's call.
- **Last verified:** 2026-12-10

## Objective

Testers on dev were locked out of verification and reset codes after a few tries. Keep the mail-abuse protection while giving normal use room, and tell people how long to wait.

## Affected repositories

- `fox-passport-republic-api`: rate limiters in front of Better Auth's email OTP endpoints.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/As3l/2026-11-12-otp-send-rate-limits/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/As3l/2026-11-12-otp-send-rate-limits/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/As3l/2026-11-12-otp-send-rate-limits/diagrams.md)

## Requirements

- **In scope:** separate verify and reset budgets; 10/hour per email, 50/hour per IP (set by As3l); 429 wording with minutes.
- **Out of scope:** Better Auth's built-in limiter; login, register and OTP-verify limits (only their 429 wording changes).

## Acceptance criteria

- The 11th verification resend for one email within an hour answers 429 with "try again in N minutes".
- A password reset for that email still sends.

## Testing requirements

`pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`; then the dev check above.
