---
title: Seed reels linked to events, with the events on the map
status: archived
updated: 2026-12-18
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Seed reels linked to events, with the events on the map

## Status and resume point

- **State:** done (PR #823 merged into `staging` 2026-12-18, CI pass)
- **Done so far:** `pnpm seed:reel-events` (`prisma/seeder/reel-events.seeder.ts`): six cities, each a published public package with coordinates and a photo, an upcoming event from it, and a linked 9:16 reel. Ran twice on the local database (6 of each after both); map browse per city and the feed checked; video loads through `ian.local`. Installed ffmpeg (Homebrew, no `drawtext`: clips have no title) (eyyannnn, 2026-12-17).
- **Next steps:** none for this task. Follow-up: look at the reels and map on the iPhone (`pnpm seed:reel-events`). Reels pointing at packages wait on api#816.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-api`: `feat/seed-reel-events` (from `origin/staging` 082ace3), pushed, PR https://github.com/FORHU/fox-passport-republic-api/pull/823 (worktree in the session scratchpad)
- **PR mode:** `auto` (visibility: `ready`); the API's rule: ask the owner before merging
- **Issues:** `fox-passport-republic-api#822`; board status not set (token lacks the `project` scope) Closed (merged to staging): api#822 (eyyannnn, 2026-12-18).
- **Blockers and open questions:** a reel's I'm in opens the read-only event page; reels pointing at packages wait on api#816.
- **Last verified:** 2026-12-18

## Objective

Reels with events, and those events on the Home map, to test on a phone without posting by hand.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-12-17-seed-reel-events/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-12-17-seed-reel-events/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-12-17-seed-reel-events/diagrams.md)
