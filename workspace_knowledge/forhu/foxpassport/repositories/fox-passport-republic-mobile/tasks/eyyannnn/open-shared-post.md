---
title: Open a shared post from a chat (mobile#482)
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Open a shared post from a chat (mobile#482)

## Status and resume point

- **State:** done (code and automated checks; waiting for review and merge)
- **Done so far:**
  - Checked #482 against `staging`. Send in message, picking chats with search, sending with `sharedPostId`, the toasts and the card in the chat were already built (mobile#212, #213). Missing: opening the post from the card. #482 moved from `QA Backlogs` to `In progress`. Branch `fix/open-shared-post` created from `origin/staging` (`7bfaca1`) in a worktree at `active_workspace/fox-passport-republic-mobile-shared-post`. (eyyannnn, 2026-11-27)
  - `_SharedPostCard` opens `/republic/post/<id>` when tapped, and a long press still reaches the message actions. New test `test/features/messages/presentation/shared_post_open_test.dart`. Format and analyze clean; messages tests pass (25). (eyyannnn, 2026-11-27)
  - Full `flutter test` 2008 passed; analyze clean; code review found no problems. Commit `fa1c892`, pushed; PR [mobile#542](https://github.com/FORHU/fox-passport-republic-mobile/pull/542) to `staging` (`Closes #482`); card moved to `Dev - Done`. (eyyannnn, 2026-11-27)
- **Next steps:**
  1. Review of mobile#542; on merge, close #482 and move it to To QA.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace` (pull request: none); `fox-passport-republic-mobile`: `fix/open-shared-post` (worktree `active_workspace/fox-passport-republic-mobile-shared-post`, clean, pushed; PR #542).
- **PR mode:** `auto` (visibility: `ready`; project default).
- **Issues:** `fox-passport-republic-mobile#482` (https://github.com/FORHU/fox-passport-republic-mobile/issues/482), board status `Dev - Done`.
- **Blockers and open questions:** none.
- **Last verified:** 2026-11-27 (format, analyze, full flutter test 2008 passed; CI `build_and_test` passed; not tried on a phone).

## Objective

Let the person a post was sent to open it from the chat. This is the last missing check on mobile#482.

## Affected repositories

- `fox-passport-republic-mobile`: the shared post card in the chat.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-11-27-open-shared-post/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-11-27-open-shared-post/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-11-27-open-shared-post/diagrams.md)

## Requirements

- **In scope:** opening the shared post from its card in a chat.
- **Out of scope:** the Share menu and the Send sheet, which already exist.
