---
title: Back-button history loop Deliverables & Execution Plan
status: active
updated: 2026-11-27
created_by: As3l
updated_by: []
---

# Back-button history loop Deliverables & Implementation Plan

## 1. Deliverables

- Back controls on Account settings, My Passport (desktop and mobile), Achievements, Leaderboard, Rewards and Connections go back in history instead of pushing a link.
- Regression tests in `src/features/user/components/__tests__/ProfileSettingsClient.test.tsx`.

## 2. Steps

1. **Contracts and schema:** none.
2. **Server logic and API:** none.
3. **Frontend:** swap `href` → `fallback` on the five `BackButton`s. Replace the two passport `<Link>`s with buttons that call `smartBack(router, "/user")`. Done.
4. **Verification:** targeted tests, type-check, lint, `pnpm validate`, full `pnpm test`. Done; see the task record. Manual browser check of each flow is pending.
5. **Staging and delivery:** commit, push and open a PR to `staging` (PR mode `auto`) once the manual check passes.

## 3. Acceptance criteria

- [ ] Passport → Account settings → back → back leaves the passport, with no return to settings.
- [ ] Same for My Passport (desktop "← Profile", mobile logo), passport → Rewards/Achievements/Leaderboard, and passport → Connections.
- [ ] Opened directly in a new tab, each back control opens its parent page (`/user`, `/user/passport`, `/user/<id>`).
- [x] Unit tests cover settings' back button: rendered as a button, `router.back()` with history, `push("/user")` without.
