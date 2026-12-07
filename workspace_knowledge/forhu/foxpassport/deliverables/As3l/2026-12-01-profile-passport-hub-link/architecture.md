---
title: Profile Passport Hub link in the tab row Feature Architecture
status: active
updated: 2026-12-01
created_by: As3l
updated_by: []
---

# Profile Passport Hub link in the tab row Feature Architecture

UI change in `fox-passport-republic-app` on branch `feat/profile-passport-hub-link`. No issue is linked.

## 1. Overview and objective

On your own citizen profile (`src/features/user/components/PublicCitizenProfileView.tsx`), **My Passport** was a header button next to **Account settings**. It now sits in the tab row, right after **Milestone Badges**, renamed **Passport Hub ↗**.

## 2. How it works

- The header keeps only **Account settings** (`isMe`).
- The tab row renders `<Link href="/user/passport">Passport Hub ↗</Link>` after the Milestone Badges tab, only when `isMe`.
- It is styled like an inactive tab but is not a tab: it has no `onClick` and no underline. It opens the separate passport page (stamps, badges, milestones, rewards & wallet, leaderboards, matches), which the ↗ signals.

## 3. Collision analysis

The change touches one component and its test. The user menu's own "My Passport" entry and the passport page are unchanged. The open PR app#451 (`fix/match-view-details`) does not touch these files.
