---
title: Back-button history loop Feature Architecture
status: active
updated: 2026-11-27
created_by: As3l
updated_by: []
---

# Back-button history loop Feature Architecture

Bug fix in `fox-passport-republic-app` on branch `fix/back-button-history-loop`. No issue is linked (the developer chose not to create one).

## 1. Overview and objective

On your own public passport (`/user/<id>`), going to **Account settings** or **My Passport**, clicking back, then clicking the passport's back arrow returned you to the page you had just left, in an endless loop. The goal is that back always goes back.

## 2. How it works (cause and fix)

- The passport's back arrow is `BackButton fallback="/republic"`, which calls `smartBack()` (`src/shared/lib/navigation.ts`). That runs `router.back()` when there is same-site history.
- The child pages' back controls were **links** to `/user`, which redirects to `/user/<me>`. A link pushes a new history entry, so after settings → "back" the history was `[…, /user/me, /user/settings, /user/me]`. The passport's `router.back()` then returned to settings.
- Fix: the child pages' back controls call `smartBack(router, <parent>)` too. They pop history when there is some, and open the parent page when the page was opened directly.

## 3. How it integrates with the project

| Control | File | Before | After |
| :--- | :--- | :--- | :--- |
| Account settings "Back to profile" | `src/features/user/components/ProfileSettingsClient.tsx` | `BackButton href="/user"` | `BackButton fallback="/user"` |
| My Passport "← Profile" (desktop) | `src/features/gamification/components/PassportClient.tsx` | `<Link href="/user">` | `<button>` → `smartBack(router, "/user")`, same classes |
| My Passport logo (mobile) | `src/features/gamification/components/MobilePassportView.tsx` | `<Link href="/user">` | `<button>` → `smartBack(router, "/user")`, same styles |
| Achievements / Leaderboard / Rewards "Back to Passport" | `src/app/passport/{achievements,leaderboard,rewards}/page.tsx` | `href="/user/passport"` | `fallback="/user/passport"` |
| Connections back | `src/features/follow/components/ConnectionsPageClient.tsx` | ``href={`/user/${id}`}`` | ``fallback={`/user/${id}`}`` |

- The passport sub-pages and Connections had the same loop. Without them, fixing My Passport would only move the loop one level down.
- `BackButton`'s `fallback` path uses `useRouter`, so tests that render these components must mock `next/navigation` (`ProfileSettingsClient.test.tsx` now does).
- No API, caching, data or auth changes.

## 4. Data flow

```mermaid
sequenceDiagram
  participant U as User
  participant P as /user/me (passport)
  participant S as /user/settings
  U->>P: open passport
  P->>S: click "Account settings" (push)
  U->>S: click "Back to profile"
  S-->>P: smartBack → router.back() (pop, no new entry)
  U->>P: click back arrow
  P-->>U: router.back() → page before the passport (or /republic)
```

## 5. Data contracts and interfaces

None changed. The fix uses the existing `smartBack(router, fallback)` and `BackButton` `fallback` prop.

## 6. Security, permissions and access control

No change. All affected pages keep their existing auth guards.

## Known edge case

If settings is opened directly in a fresh tab, back pushes `/user`, and the passport's back then returns to settings once. Fixing that needs `smartBack` to `replace` instead of `push` on fallback. That changes every back button in the app, so it is left as a possible follow-up.
