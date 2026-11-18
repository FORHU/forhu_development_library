---
title: Remove dead Supabase code Feature Architecture
status: active      # active | completed | deprecated
updated: 2026-11-16
created_by: rmValdez
updated_by: []
---

# Remove dead Supabase code Feature Architecture

## 1. Feature Overview & Objectives

The web app talks to the FoxPassport API (Better Auth sessions, `getServerApi()`), not to Supabase. An early Supabase integration is still on `staging`: a server client, a `business.ts` module with nothing importing it, two npm packages, and two CI placeholder variables. The goal is to delete it with no change in behavior. Issue: [app#317](https://github.com/FORHU/fox-passport-republic-app/issues/317).

## 2. How The New Feature Works

Nothing new runs. Removed:

| Item | Why it is dead |
|---|---|
| `src/shared/lib/server/supabase.ts` | Imported only by `business.ts` |
| `src/shared/lib/server/business.ts` | No importer in `src/` (checked with `git grep` on `staging` `8ec2fbc3`) |
| `@supabase/ssr`, `@supabase/supabase-js` | Imported only by `supabase.ts` |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `.github/workflows/ci.yml` | Read only by `supabase.ts` |

## 3. How It Collides & Integrates With The Project

- The `createVenue` and `cancelBooking` names also exist in `features/venue` and `features/booking`. Those are separate functions on the API and stay.
- Both `pnpm-lock.yaml` and `package-lock.json` are committed; both are updated.
- No routing, caching or auth path changes. Old branch `chore/responsive-phase-0` commit `0bfa85ba` did the same in August and is not merged (the branch is kept).

## 4. Architectural Data Flow & Topology

### 4.1 Structural Component & Boundary Diagram

```mermaid
flowchart LR
  subgraph Before
    B[business.ts] --> S[supabase.ts] --> P["@supabase/*"]
    X[No importer] -.-> B
  end
  subgraph After
    N[Removed]
  end
```

### 4.2 Runtime Sequence Diagram

No runtime path reaches this code today, so there is no sequence to change.
