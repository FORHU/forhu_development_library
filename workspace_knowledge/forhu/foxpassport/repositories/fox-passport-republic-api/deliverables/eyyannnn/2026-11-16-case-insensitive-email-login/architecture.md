---
title: Case-insensitive email login Architecture
status: active
updated: 2026-11-16
created_by: eyyannnn
updated_by: []
---

# Case-insensitive email login: architecture

Issue: [api#167](https://github.com/FORHU/fox-passport-republic-api/issues/167) (BUG-22). Branch `fix/case-insensitive-email-login`, from `staging`.

## How it works

Sign-in goes through Better Auth (`src/infrastructure/auth/better-auth.ts`, `emailAndPassword`), behind `loginRateLimit` in `src/app.ts`, which already trims and lowercases the email for its own key. The bug: `INVESTOR@EXAMPLE.COM` with the right password is refused.

**Root cause: not yet confirmed.** Two hypotheses to test first, before changing anything:
1. Accounts whose stored `User.email` is mixed-case (created before normalization, or by a seed/import path), so a lowercased lookup misses them.
2. A sign-in or sign-up path that does not normalize the way the others do.

## How it integrates

- Layers: auth config and, if needed, one data migration lowercasing stored emails. No controller or route change expected.
- Password verification stays `bcrypt.compare`, so it stays case-sensitive.
- Risk: lowercasing stored emails can collide when two accounts differ only by case. Check for duplicates before any migration; never merge accounts. Normalizing must never let someone sign in as another user.
- Migration rules (repo `AGENTS.md` section 5): inspect generated SQL, safe on a populated table.

```mermaid
flowchart LR
  A[Login form, any casing] --> B[loginRateLimit: trims and lowercases for its key]
  B --> C[Better Auth sign-in/email]
  C --> D[Look up User by normalized email]
  D --> E[bcrypt.compare, case-sensitive]
```
