---
title: Foxer search query limit Feature Architecture
status: active
updated: 2026-11-16
created_by: As3l
updated_by: []
---

# Foxer search query limit Feature Architecture

Saved in `workspace_knowledge/forhu/foxpassport/deliverables/As3l/2026-11-16-search-query-limit/architecture.md`.
Fix for [app#300](https://github.com/FORHU/fox-passport-republic-app/issues/300).

---

## 1. Feature Overview & Objectives

- **Purpose:** The `/search` box takes any amount of text and writes it to `?q=`. The query chip shows the whole query, so a long query makes the page scroll sideways. The API doesn't cap `q` either.
- **Scope:** `fox-passport-republic-app` (search page) and `fox-passport-republic-api` (three Foxer search endpoints).

---

## 2. How It Works

- **One limit:** `SEARCH_QUERY_MAX = 200`. It lives in both "agreed field limits" files, which are kept in step: app `src/shared/lib/limits.ts` and API `src/utils/limits.ts`.
- **App (`src/app/search/_components/SearchClient.tsx`):**
  - `q` is read from the URL and cut to 200 characters. That one value feeds the box, the chip and every fetch.
  - The `<input>` gets `maxLength`, so typing or pasting stops at 200.
  - Chip labels truncate with an ellipsis. Each chip shows its full text in `title`, and the remove button's `aria-label` keeps the full query for screen readers.
  - The chip list items get `min-w-0 max-w-full`, so the chip row can never widen the page.
- **API:**
  - A new helper, `searchQuery(q: unknown)` in `src/utils/search-terms.ts`, returns the trimmed string cut to 200 characters. It returns `undefined` for a blank value or a non-string (an array from `?q=a&q=b`, for example).
  - These endpoints use it: `GET /users/foxers` (`UsersCtrl.getFoxers`), `GET /asset/browse` (`AssetCtrl.browseAssets`) and `GET /service/browse` (`ServiceCtrl.browseServices`).
  - **Decision:** the API trims an over-long `q` rather than rejecting it, the same as the UI does. Old long links keep working.

---

## 3. How It Collides & Integrates With The Project

- **Affected layers:**
  - App: one client component.
  - API: three controllers and a util. No service, repository or schema change.
- **Cache:** the `userCache` key for `getFoxers` includes `search`. With the cap, the key length is bounded.
- **Collisions:**
  - The unused `src/features/search/hooks/useSearch.ts` also reads `q`. It is left unchanged.
  - The other `q` endpoints (feed, conversations, locations, appointments) are out of scope.
- **Boundaries:** utils import nothing from the business layers, so this fits the `pnpm validate` rules.

---

## 4. Data Flow

```mermaid
sequenceDiagram
  autonumber
  actor User
  participant Box as Search box (maxLength 200)
  participant URL as ?q=
  participant Client as SearchClient (q.slice 0..200)
  participant API as /users/foxers, /asset/browse, /service/browse
  User->>Box: types / pastes
  Box->>URL: debounced write (≤200)
  URL->>Client: q read and cut to 200 (covers hand-edited links)
  Client->>API: params.q (≤200)
  API->>API: searchQuery(q): trim, cut to 200, drop non-strings
```

---

## 5. Contracts

```typescript
// API src/utils/search-terms.ts
export function searchQuery(q: unknown): string | undefined;
// Both repos
export const SEARCH_QUERY_MAX = 200;
```

---

## 6. Security

The endpoints are public reads, and permissions don't change. The cap bounds how much input reaches Prisma `contains` filters and the cache keys.
