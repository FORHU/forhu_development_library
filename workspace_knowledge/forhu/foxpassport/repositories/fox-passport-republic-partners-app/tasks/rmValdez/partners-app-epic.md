---
title: Partners app (Republic Events) foundation & portal build (partners-app#1)
status: active
updated: 2026-12-08
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Partners app (Republic Events) foundation & portal build (partners-app#1)

## Status and resume point

- **State:** planned (taken back over from `Luwijiiiiiiii` on 2026-12-08)
- **Done so far:**
  - Template foundation ([partners-app#7](https://github.com/FORHU/fox-passport-republic-partners-app/pull/7), closes `#2`) and role model docs ([api#534](https://github.com/FORHU/fox-passport-republic-api/pull/534), closes `#533`) merged to `staging` 2026-11-27. See [template-foundation.md](template-foundation.md). (rmValdez, 2026-11-27)
  - Ownership of epic `#1` and remaining issues (`#8`, `#9`, `api#532`, `#3`–`#6`) taken over from `Luwijiiiiiiii` by `rmValdez`. (rmValdez, 2026-12-08)
- **Next steps:**
  1. Clone `FORHU/fox-passport-republic-partners-app` into `active_workspace/fox-passport-republic-partners-app/` (once GitHub HTTPS `SEC_E_UNTRUSTED_ROOT` is cleared), run `pnpm install`, and copy `.env.example` to `.env.local`.
  2. Reassign epic `#1`, `#3`–`#6`, `#8`, `#9`, and `api#532` to `rmValdez` on GitHub and check current state of `#8` / `#9`.
  3. Execute in the order defined in epic `#1`: `#8` (Next 16 + Tailwind 4), `#9` (staging deploy & `republicevents.com`), `api#532` (trust `republicevents.com`), `#3` (sign-in through server), `#4` (FoxPassport roles), `#5` (applications), `#6` (workspaces).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-partners-app`: not cloned on this machine yet.
- **PR mode:** `auto` (visibility: `ready`, from project README)
- **Issues:** `fox-passport-republic-partners-app#1` (https://github.com/FORHU/fox-passport-republic-partners-app/issues/1), `#3`–`#6`, `#8`, `#9`, and `fox-passport-republic-api#532`.
- **Blockers and open questions:** GitHub HTTPS currently blocked on this machine by `schannel: SEC_E_UNTRUSTED_ROOT`.
- **Last verified:** 2026-12-08

## Objective

Build the Republic Events (`republicevents.com`) partner portal over the single FoxPassport API and Better Auth instance.

## Affected repositories

- `fox-passport-republic-partners-app`: Next.js portal (`#1`, `#3`–`#6`, `#8`, `#9`).
- `fox-passport-republic-api`: trust `republicevents.com` origin (`api#532`).

## Deliverables & Architecture Reference

- **Execution Plan:** [deliverables.md](../../../../deliverables/rmValdez/2026-11-27-partners-app-foundation/deliverables.md)
- **Requirements:** [partners-role-model.md](../../../../requirements/partners-role-model.md)
- **Prior Task Record:** [template-foundation.md](template-foundation.md)

## Requirements

- **In scope:** Issues `#8`, `#9`, `api#532`, `#3`–`#6` per epic `#1`.
- **Out of scope:** Collecting investment money, revenue-share limits, legal agreements.

## Acceptance criteria

All issues in epic `#1` merged to `staging`, verified against the FoxPassport API, and deployed to staging (`republicevents.com`).

## Testing requirements

`pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`, `pnpm build` in `fox-passport-republic-partners-app`.
