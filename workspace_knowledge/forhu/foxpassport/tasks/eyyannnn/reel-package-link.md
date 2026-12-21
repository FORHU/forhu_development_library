---
title: Reel I'm in opens the package, so people can choose a date
status: done
updated: 2026-12-21
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Reel I'm in opens the package, so people can choose a date

## Status and resume point

- **State:** done (API PR #827 and mobile PR #710 merged into staging on 2026-12-19)
- **Done so far:** found the cause: the feed sent a reel's event without its package, so I'm in could only open the read-only event page, whose "Plan one like this" lists packages (eyyannnn, 2026-12-18). API: `templateId` on the feed post's event, public and published packages only, PR #827 (eyyannnn, 2026-12-18). Mobile: `Post.packageId`; I'm in opens Package details by id, PR #710 (eyyannnn, 2026-12-18).
- **Next steps:** ask the API owner to approve #827, then merge #710; try it on the iPhone with the seeded reels.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-api`: `feat/reel-package-link` (from `origin/staging` 7c9f7d92), pushed, PR https://github.com/FORHU/fox-passport-republic-api/pull/827; `fox-passport-republic-mobile`: `feat/reel-package-link` (from `origin/staging` 517e0b68), pushed, PR https://github.com/FORHU/fox-passport-republic-mobile/pull/710 (both in worktrees in the session scratchpad)
- **PR mode:** `auto` (visibility: `ready`); the API's rule: ask the owner before merging
- **Issues:** `fox-passport-republic-api#824` (https://github.com/FORHU/fox-passport-republic-api/issues/824), `fox-passport-republic-mobile#708` (https://github.com/FORHU/fox-passport-republic-mobile/issues/708); closed (merged to staging) 2026-12-21; board status not set (token lacks the `project` scope)
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-18

## Objective

A reel's I'm in takes people to the package behind the event, where I'm in leads to choosing a date.

## Affected repositories

`fox-passport-republic-api`, `fox-passport-republic-mobile`

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/eyyannnn/2026-12-18-reel-package-link/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/eyyannnn/2026-12-18-reel-package-link/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/eyyannnn/2026-12-18-reel-package-link/diagrams.md)

## Requirements

- **In scope:** reel → package (feed field, app navigation).
- **Out of scope:** linking posts to packages directly, a reel on Package details (api#816).

## Acceptance criteria

- A reel whose event was made from a public, published package: I'm in opens Package details for it.
- Otherwise: the read-only event page, as before.
- A private package's id is never sent.

## Testing requirements

API unit test on the feed shape; mobile unit and widget tests on parsing and navigation; iPhone check with the seeded reels.
