---
title: Back button loops between public passport and Account settings / My Passport
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Back button loops between public passport and Account settings / My Passport

## Status and resume point

- **State:** done (merged into `staging`: `app#447` (2026-12-01); archived by rmValdez, 2026-12-10)
- **Done so far:** found the cause; changed 7 back controls to `smartBack`; added 3 regression tests; ran the targeted tests, type-check, lint, validate and the full test suite (As3l, 2026-11-27). Committed `b54d6d43`, pushed, opened app#447 to `staging`; CI "Lint, Build & Test" passed. `/code-reviewer` skipped at the developer's request (As3l, 2026-11-27)
- **Next steps:** 1. Manual browser check of each flow (see Acceptance criteria). 2. Lead review and merge of app#447 (manual). 3. Mark done once merged into `staging`.
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `fix/back-button-history-loop` (pushed), clean
- **Pull request:** [app#447](https://github.com/FORHU/fox-passport-republic-app/pull/447), Open (awaiting review), CI passed
- **PR mode:** `auto` (visibility: `ready`), inherited from the project README
- **Issues:** none (the developer chose not to create one)
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

On your own public passport (`/user/<id>`), Account settings → back → passport back arrow returned to Account settings, in an endless loop. Same with My Passport. Back must go back.

## Affected repositories

- `fox-passport-republic-app`: back controls on settings, passport, passport sub-pages and connections

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/As3l/2026-11-27-back-button-history-loop/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/As3l/2026-11-27-back-button-history-loop/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/As3l/2026-11-27-back-button-history-loop/diagrams.md)

## Requirements

- **In scope:** Account settings, My Passport (desktop and mobile), `/passport/{achievements,leaderboard,rewards}`, Connections.
- **Out of scope:** `href="/"` home and legal links (no history-based back on the home page, so no loop). The `fox-passport-republic-app-next-16-4-6` clone. Changing `smartBack`'s fallback to `replace`.

## Acceptance criteria

See [deliverables.md §3](../../../../deliverables/As3l/2026-11-27-back-button-history-loop/deliverables.md#3-acceptance-criteria).

## Testing requirements

Localized change: `pnpm type-check`, `pnpm lint`, the relevant tests, and `pnpm validate`. The full `pnpm test` was also run. `pnpm build` was skipped (no routing, caching or config change).

## Implementation notes

See [architecture.md §3](../../../../deliverables/As3l/2026-11-27-back-button-history-loop/architecture.md#3-how-it-integrates-with-the-project). `BackButton`'s `fallback` path calls `useRouter`, so tests rendering these components must mock `next/navigation`.

## QA outcomes

- Targeted tests (`ProfileSettingsClient`, `BackButton`, `previewBackButton`): **passed**, 19/19.
- `pnpm type-check`: **passed**.
- ESLint on the changed files: **passed**, 0 errors. One warning (`ProfileSettingsClient.tsx:93`, `jsx-a11y/control-has-associated-label`) was already there.
- `pnpm validate`: **passed**.
- `pnpm test`: 1422 passed, 1 failed. `src/__tests__/data/permissions.test.ts > same names, same order` is a **pre-existing / environment failure**: it compares against the sibling API clone, which is on `fix/contact-number-ph-prefix`, and this change touches no permissions code.
- `pnpm build`: **skipped** (localized change).
- Manual browser check: **pending**.

## Known limitations

When settings is opened directly in a fresh tab, back opens the profile, and the profile's back then returns to settings once. This needs `smartBack` to `replace` on fallback, which would be a global change.

## Permanent documentation updated

- Project `architecture.md` deliverables index.
