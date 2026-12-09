---
title: Investor can't be a Venue or Event Foxer, in the database (api#628) — deliverables
status: active
updated: 2026-12-09
created_by: rmValdez
updated_by: []
---

# Investor not owner constraint — deliverables

1. [x] Audit mixed accounts on local and dev (read-only on dev): only two seed accounts.
2. [x] Seeders: drop `investor` from `admin@example.com` and `partner@example.com`.
3. [x] Migration: settle mixed accounts, add `users_investor_not_owner`.
4. [x] Code and docs: no exemption for already-mixed accounts; rules comment and ADR 0013 updated.
5. [x] Tests: `tests/investor-not-owner.integration.test.ts` (database refuses on create and update), `tests/role-assignment.spec.ts` (keeping a mix refused, removing Investor allowed).
6. [x] Migration applied to the local and local test databases; `migrate diff` empty.
7. [x] PR [api#629](https://github.com/FORHU/fox-passport-republic-api/pull/629) to `staging` (`Closes #628`). [x] Merged to `staging` 2026-12-09.
8. [ ] After the next release: check the constraint and the two seed accounts on dev.
